import { create } from "zustand";

type ReportType = "blog" | "user";

interface ReportDialogState {
  isOpen: boolean;
  type: ReportType;
  onReport: (reason: string) => void;
  onClose: () => void;
}

interface ReportDialogActions {
  openReportDialog: (
    type: ReportType,
    onReport: (reason: string) => void,
  ) => void;
}

export const useReportDialog = create<ReportDialogState & ReportDialogActions>(
  (set) => ({
    isOpen: false,
    type: "blog",
    onReport: () => {},
    onClose: () => set({ isOpen: false, onReport: () => {} }),
    openReportDialog: (type, onReport) => set({ isOpen: true, type, onReport }),
  }),
);
