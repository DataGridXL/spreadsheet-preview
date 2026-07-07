import type { DefineComponent } from "vue";
import type SpreadsheetPreviewInstance from "./spreadsheetpreview.d.ts";
import type {
  SpreadsheetpreviewOptions,
  SpreadsheetpreviewSource,
} from "./spreadsheetpreview.d.ts";

export type SpreadsheetPreviewVueProps =
  & Omit<
    SpreadsheetpreviewOptions,
    "source" | "file" | "url"
  >
  & {
    file?: SpreadsheetpreviewSource;
    src?: string;
  };

export declare const SpreadsheetPreviewVue: DefineComponent<
  SpreadsheetPreviewVueProps,
  Record<string, never>,
  unknown
>;

export declare const SpreadsheetPreview: typeof SpreadsheetPreviewInstance;
export default SpreadsheetPreviewVue;
