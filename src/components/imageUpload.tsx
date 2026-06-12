"use client";

import Cropper from "react-easy-crop";
import type { Area } from "react-easy-crop";
import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Camera, ImageIcon, Loader2 } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import {
  uploadImageService,
  UploadType,
  UploadResult,
} from "@/services/upload.service";
import { cn } from "@/lib/utils";
import { ApiError } from "@/lib/error";
import { toast } from "sonner";

async function getCroppedImg(imageSrc: string, pixelCrop: Area): Promise<File> {
  const image = new Image();
  image.src = imageSrc;
  await new Promise<void>((res) => {
    image.onload = () => res();
  });

  const canvas = document.createElement("canvas");
  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height,
  );

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) =>
        resolve(new File([blob!], "upload.jpg", { type: "image/jpeg" })),
      "image/jpeg",
      0.92,
    );
  });
}

const TYPE_CONFIG: Record<
  UploadType,
  { aspect: number; cropShape: "round" | "rect"; label: string }
> = {
  avatar: { aspect: 1, cropShape: "round", label: "avatar" },
  blog: { aspect: 16 / 9, cropShape: "rect", label: "cover image" },
};

interface ImageUploadProps {
  type: UploadType;
  value?: string;
  onChange: (result: UploadResult) => void;
  name?: string;
  className?: string;
  disabled?: boolean;
  DialogContentClassName?: string;
}

export function ImageUpload({
  type,
  value,
  onChange,
  name,
  className,
  disabled,
  DialogContentClassName,
}: ImageUploadProps) {
  const config = TYPE_CONFIG[type];
  const inputRef = useRef<HTMLInputElement>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [objectFit, setObjectFit] = useState<
    "horizontal-cover" | "vertical-cover" | undefined
  >("horizontal-cover");

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    console.log("file", file);

    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result as string);
      setCrop({ x: 0, y: 0 });
      setZoom(1);
      setObjectFit("horizontal-cover");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const onMediaLoaded = useCallback(
    ({
      naturalWidth,
      naturalHeight,
    }: {
      naturalWidth: number;
      naturalHeight: number;
    }) => {
      // wider than crop → vertical-cover fills height, width overflows → image covers crop area
      // taller than crop → horizontal-cover fills width, height overflows → image covers crop area
      setObjectFit(
        naturalWidth / naturalHeight > config.aspect
          ? "vertical-cover"
          : "horizontal-cover",
      );

      setTimeout(() => {
        setObjectFit(undefined);
      }, 500);
    },
    [config.aspect],
  );

  const onCropComplete = useCallback((_: Area, pixels: Area) => {
    setCroppedAreaPixels(pixels);
  }, []);

  const handleConfirm = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    setIsUploading(true);
    try {
      const file = await getCroppedImg(imageSrc, croppedAreaPixels);
      const result = await uploadImageService(file, type);
      onChange(result);
      setImageSrc(null);
    } catch (error) {
      if (error instanceof ApiError) toast.error(error?.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <>
      {type === "avatar" ? (
        <button
          type="button"
          className={cn(
            "relative  rounded-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            disabled && "pointer-events-none opacity-50",
            className,
          )}
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
          aria-label="Change avatar"
        >
          <Avatar size="lg" className="w-28! h-28! pointer-events-none">
            <AvatarImage src={value} />
            <AvatarFallback className="text-2xl">
              {name?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera className="size-5 text-white" />
          </span>
        </button>
      ) : (
        <button
          type="button"
          className={cn(
            "relative w-full aspect-video rounded-lg overflow-hidden border-2 border-dashed border-border group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring hover:border-muted-foreground/50 transition-colors",
            disabled && "pointer-events-none opacity-50",
            className,
          )}
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
          aria-label="Add cover image"
        >
          {value ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={value}
                alt="Cover"
                className="w-full h-full object-cover"
              />
              <span className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="size-6 text-white" />
              </span>
            </>
          ) : (
            <span className="flex flex-col items-center justify-center gap-2 py-8 text-muted-foreground">
              <ImageIcon className="size-8" />
              <span className="text-sm">Add cover image</span>
            </span>
          )}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onFileChange}
      />

      <Dialog
        open={!!imageSrc}
        onOpenChange={(open) => !open && !isUploading && setImageSrc(null)}
      >
        <DialogPortal>
          <DialogOverlay className="fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <DialogContent
            className={cn(
              "fixed z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-background rounded-xl shadow-xl p-5 flex flex-col gap-4 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
              DialogContentClassName,
            )}
          >
            <DialogTitle className="text-base font-semibold capitalize">
              Crop {config.label}
            </DialogTitle>

            <div
              className={cn(
                "relative w-full overflow-hidden rounded-lg bg-muted",
                type === "avatar" ? "aspect-square" : "aspect-video",
              )}
            >
              {imageSrc && (
                <Cropper
                  image={imageSrc}
                  crop={crop}
                  zoom={zoom}
                  aspect={config.aspect}
                  cropShape={config.cropShape}
                  showGrid={true}
                  objectFit={objectFit}
                  onCropChange={setCrop}
                  onZoomChange={setZoom}
                  onCropComplete={onCropComplete}
                  onMediaLoaded={onMediaLoaded}
                />
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-muted-foreground">Zoom</label>
              <input
                type="range"
                min={1}
                max={3}
                step={0.01}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                type="button"
                onClick={() => setImageSrc(null)}
                disabled={isUploading}
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleConfirm}
                disabled={isUploading}
              >
                {isUploading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Uploading…
                  </>
                ) : (
                  "Apply"
                )}
              </Button>
            </div>
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </>
  );
}
