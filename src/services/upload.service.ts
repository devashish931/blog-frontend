import { axiosClient } from "@/lib/axios";
import { TImage } from "@/types/common.types";

export type UploadType = "avatar" | "blog";

export type UploadResult = TImage;

export const uploadImageService = async (
  file: File,
  type: UploadType,
): Promise<UploadResult> => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("type", type);

  const response = await axiosClient.post("upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response?.data?.data;
};
