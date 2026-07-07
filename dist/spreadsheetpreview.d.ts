export type SpreadsheetPreviewThemeName = "light" | "dark" | string;

export type SpreadsheetPreviewTheme = SpreadsheetPreviewThemeName | {
  [token: string]: string | number | undefined;
};

export type OpenGridFormat = Record<string, unknown>;

export type SpreadsheetpreviewSource =
  | File
  | Blob
  | ArrayBuffer
  | Uint8Array
  | OpenGridFormat
  | string;

export type SpreadsheetpreviewOptions = {
  source?: SpreadsheetpreviewSource;
  file?: SpreadsheetpreviewSource;
  url?: string;
  buffer?: ArrayBuffer | Uint8Array;
  workbook?: OpenGridFormat;
  title?: string;
  theme?: SpreadsheetPreviewTheme;
  themeSwitcher?: boolean;
  download?: boolean;
  onDownload?: (
    event: { title: string; preview: Spreadsheetpreview },
  ) => boolean | void | Promise<boolean | void>;
  mode?: "worksheet" | "table";
  sheet?: string | number | "all";
  renderer?: unknown;
  rendererOptions?: Record<string, unknown>;
  floatingObjectImages?: "render" | "placeholder";
  floatingObjectCharts?: "render" | "placeholder";
  height?: string | number;
  zoom?: number;
  commercialLicense?: boolean;
};

export declare class Spreadsheetpreview {
  readonly container: HTMLElement;
  readonly options: SpreadsheetpreviewOptions;
  readonly ready: Promise<this>;
  workbook: OpenGridFormat | null;

  constructor(container: HTMLElement, options?: SpreadsheetpreviewOptions);

  init(): Promise<this>;
  load(source: SpreadsheetpreviewSource): Promise<this>;
  loadUrl(url: string): Promise<this>;
  loadFile(file: File | Blob): Promise<this>;
  loadBuffer(buffer: ArrayBuffer | Uint8Array): Promise<this>;
  loadWorkbook(workbook: OpenGridFormat): Promise<this>;
  setTheme(theme: SpreadsheetPreviewTheme): void;
  setZoom(zoom: number): void;
  destroy(): void;
}

export declare class SpreadsheetPreviewElement extends HTMLElement {
  static observedAttributes: string[];
  preview: Spreadsheetpreview | null;

  get file(): File | Blob | string | null;
  set file(file: File | Blob | string | null);

  get commercialLicense(): boolean;
  set commercialLicense(value: boolean);

  load(source: SpreadsheetpreviewSource): Promise<Spreadsheetpreview>;
}

export declare function defineSpreadsheetPreviewElement(
  tagName?: string,
): typeof SpreadsheetPreviewElement;

export { Spreadsheetpreview as SpreadsheetPreview };
export default Spreadsheetpreview;
