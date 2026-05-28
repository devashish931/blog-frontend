import { create } from "zustand";

interface ConfirmDialogState {
  isOpen: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

interface ConfirmDialogActions {
  openConfirmDialog: (onConfirm: () => void) => void;
}

export const useConfirmDialog = create<
  ConfirmDialogState & ConfirmDialogActions
>((set) => ({
  isOpen: false,
  onClose: () =>
    set((store) => ({ ...store, isOpen: false, onConfirm: () => {} })),
  onConfirm: () => {},
  openConfirmDialog: (onConfirm) => set({ isOpen: true, onConfirm }),
}));
