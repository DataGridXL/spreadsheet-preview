import type { SpreadsheetPreviewElement } from "./spreadsheetpreview.d.ts";

type SpreadsheetPreviewElementAttributes = Partial<{
  file: string;
  src: string;
  url: string;
  title: string;
  height: string | number;
  theme: "light" | "dark" | string;
  zoom: string | number;
  sheet: string | number;
  "commercial-license": boolean | "true" | "false" | "";
  commercialLicense: boolean;
}>;

declare global {
  interface HTMLElementTagNameMap {
    "spreadsheet-preview": SpreadsheetPreviewElement;
  }

  namespace JSX {
    interface IntrinsicElements {
      "spreadsheet-preview": SpreadsheetPreviewElementAttributes & {
        ref?: unknown;
        class?: string;
        className?: string;
        style?: string | Record<string, string | number>;
      };
    }
  }
}

export {};
