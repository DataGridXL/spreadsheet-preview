import type { CSSProperties } from "react";
import type SpreadsheetPreviewInstance from "./spreadsheetpreview.d.ts";
import type {
  SpreadsheetpreviewOptions,
  SpreadsheetpreviewSource,
} from "./spreadsheetpreview.d.ts";

export type SpreadsheetPreviewReactProps =
  & Omit<
    SpreadsheetpreviewOptions,
    "source" | "file" | "url"
  >
  & {
    file?: SpreadsheetpreviewSource;
    src?: string;
    className?: string;
    style?: CSSProperties;
    onReady?: (preview: SpreadsheetPreviewInstance) => void;
  };

export declare function SpreadsheetPreviewComponent(
  props: SpreadsheetPreviewReactProps,
): import("react").ReactElement;

export declare const SpreadsheetPreview: typeof SpreadsheetPreviewInstance;
export default SpreadsheetPreviewComponent;
