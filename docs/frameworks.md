# Framework Integration

SpreadsheetPreview ships two runtime integration surfaces:

- Constructor API: `new SpreadsheetPreview(container, options)`
- Web Component: `<spreadsheet-preview file="..."></spreadsheet-preview>`

Use the constructor API as the default integration when you control the page or
app JavaScript. Use the Web Component for declarative templates, CMS pages, and
framework islands.

Community embeds show a small "Powered by SpreadsheetPreview" badge. After
buying a commercial license, pass `commercialLicense: true` in JavaScript or
`commercial-license` on the Web Component to remove it. This setting is a
technical declaration; it does not grant commercial rights by itself.

TypeScript projects that render `<spreadsheet-preview>` directly can include the
custom element declarations once:

```ts
import type "@datagridxl/spreadsheet-preview/custom-elements";
```

## Constructor API

```html
<div id="preview"></div>

<script type="module">
  import SpreadsheetPreview from "@datagridxl/spreadsheet-preview";

  const preview = new SpreadsheetPreview(
    document.getElementById("preview"),
    {
      file: "/files/quarterly-report.xlsx",
      title: "Quarterly report.xlsx",
      theme: "light",
      height: "640px",
      commercialLicense: true,
    },
  );

  await preview.ready;
</script>
```

For local uploads:

```html
<input id="file-input" type="file" accept=".xlsx,.xls,.xlsm,.xlsb,.ods">
<div id="preview"></div>

<script type="module">
  import SpreadsheetPreview from "@datagridxl/spreadsheet-preview";

  const input = document.getElementById("file-input");
  const preview = new SpreadsheetPreview(
    document.getElementById("preview"),
    {
      height: "640px",
    },
  );

  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (file) preview.load(file);
  });
</script>
```

## Global Script

```html
<script src="/dist/spreadsheetpreview.script.js"></script>
<div id="preview"></div>

<script>
  new SpreadsheetPreview(document.getElementById("preview"), {
    file: "/files/quarterly-report.xlsx",
    height: "640px",
  });
</script>
```

## Web Component

```html
<script type="module" src="/dist/spreadsheetpreview.esm.js"></script>

<spreadsheet-preview
  file="/files/quarterly-report.xlsx"
  title="Quarterly report.xlsx"
  theme="light"
  height="640px"
  commercial-license
></spreadsheet-preview>
```

For local uploads:

```html
<input id="file-input" type="file" accept=".xlsx,.xls,.xlsm,.xlsb,.ods">
<spreadsheet-preview id="preview" height="640px"></spreadsheet-preview>

<script type="module">
  import "/dist/spreadsheetpreview.esm.js";

  const input = document.getElementById("file-input");
  const preview = document.getElementById("preview");

  input.addEventListener("change", () => {
    preview.file = input.files?.[0] ?? null;
  });
</script>
```

## React

Use the React adapter when you want SpreadsheetPreview to behave like a normal
React component:

```tsx
import SpreadsheetPreview from "@datagridxl/spreadsheet-preview/react";

export function ReportPreview() {
  return (
    <SpreadsheetPreview
      file="/files/quarterly-report.xlsx"
      title="Quarterly report.xlsx"
      theme="light"
      height="640px"
      onReady={(preview) => {
        console.log("SpreadsheetPreview ready", preview);
      }}
    />
  );
}
```

For local uploads, keep the file in React state and pass it to the adapter:

```tsx
import { useState } from "react";
import SpreadsheetPreview from "@datagridxl/spreadsheet-preview/react";

export function UploadPreview() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <>
      <input
        type="file"
        accept=".xlsx,.xls,.xlsm,.xlsb,.ods"
        onChange={(event) => {
          setFile(event.currentTarget.files?.[0] ?? null);
        }}
      />
      <SpreadsheetPreview file={file ?? undefined} height="640px" />
    </>
  );
}
```

## Vue

Use the Vue 3 adapter in single-file components:

```vue
<script setup lang="ts">
import SpreadsheetPreview from "@datagridxl/spreadsheet-preview/vue";

function onReady(preview: unknown) {
  console.log("SpreadsheetPreview ready", preview);
}
</script>

<template>
  <SpreadsheetPreview
    file="/files/quarterly-report.xlsx"
    title="Quarterly report.xlsx"
    theme="light"
    height="640px"
    @ready="onReady"
  />
</template>
```

For local uploads:

```vue
<script setup lang="ts">
import { ref } from "vue";
import SpreadsheetPreview from "@datagridxl/spreadsheet-preview/vue";

const file = ref<File | null>(null);

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  file.value = input.files?.[0] ?? null;
}
</script>

<template>
  <input
    type="file"
    accept=".xlsx,.xls,.xlsm,.xlsb,.ods"
    @change="onFileChange"
  >
  <SpreadsheetPreview :file="file ?? undefined" height="640px" />
</template>
```

## Angular

Use the constructor API when you want an explicit lifecycle hook:

```ts
import { AfterViewInit, Component, ElementRef, ViewChild } from "@angular/core";
import SpreadsheetPreview from "@datagridxl/spreadsheet-preview";

@Component({
  selector: "app-report-preview",
  standalone: true,
  template: `<div #preview style="height: 640px"></div>`,
})
export class ReportPreviewComponent implements AfterViewInit {
  @ViewChild("preview", { static: true })
  preview!: ElementRef<HTMLElement>;

  async ngAfterViewInit() {
    const instance = new SpreadsheetPreview(this.preview.nativeElement, {
      file: "/files/quarterly-report.xlsx",
      title: "Quarterly report.xlsx",
      theme: "light",
      height: "640px",
      commercialLicense: true,
    });

    await instance.ready;
  }
}
```

Or use the Web Component and allow custom elements in the component schema.

```ts
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@datagridxl/spreadsheet-preview";

@Component({
  selector: "app-report-preview",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <spreadsheet-preview
      file="/files/quarterly-report.xlsx"
      title="Quarterly report.xlsx"
      theme="light"
      height="640px"
    ></spreadsheet-preview>
  `,
})
export class ReportPreviewComponent {}
```

For local uploads, set the `file` property on the element:

```ts
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  ViewChild,
} from "@angular/core";
import "@datagridxl/spreadsheet-preview";

@Component({
  selector: "app-upload-preview",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <input type="file" accept=".xlsx,.xls,.xlsm,.xlsb,.ods" (change)="onFileChange($event)">
    <spreadsheet-preview #preview height="640px"></spreadsheet-preview>
  `,
})
export class UploadPreviewComponent {
  @ViewChild("preview", { static: true })
  preview!: ElementRef<HTMLElement & { file: File | null }>;

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.preview.nativeElement.file = input.files?.[0] ?? null;
  }
}
```

## Svelte

Constructor API:

```svelte
<script lang="ts">
  import { onMount } from "svelte";
  import SpreadsheetPreview from "@datagridxl/spreadsheet-preview";

  let host: HTMLDivElement;

  onMount(() => {
    const preview = new SpreadsheetPreview(host, {
      file: "/files/quarterly-report.xlsx",
      title: "Quarterly report.xlsx",
      theme: "light",
      height: "640px",
    });

    return () => preview.destroy();
  });
</script>

<div bind:this={host} style="height: 640px"></div>
```

Web Component:

```svelte
<script lang="ts">
  import type "@datagridxl/spreadsheet-preview/custom-elements";
  import "@datagridxl/spreadsheet-preview";
</script>

<spreadsheet-preview
  file="/files/quarterly-report.xlsx"
  title="Quarterly report.xlsx"
  theme="light"
  height="640px"
/>
```

For uploads:

```svelte
<script lang="ts">
  import "@datagridxl/spreadsheet-preview";

  let preview: HTMLElement & { file: File | null };

  function onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    preview.file = input.files?.[0] ?? null;
  }
</script>

<input type="file" accept=".xlsx,.xls,.xlsm,.xlsb,.ods" on:change={onFileChange}>
<spreadsheet-preview bind:this={preview} height="640px" />
```

## Solid

Constructor API:

```tsx
import { onCleanup, onMount } from "solid-js";
import SpreadsheetPreview from "@datagridxl/spreadsheet-preview";

export function ReportPreview() {
  let host!: HTMLDivElement;

  onMount(() => {
    const preview = new SpreadsheetPreview(host, {
      file: "/files/quarterly-report.xlsx",
      title: "Quarterly report.xlsx",
      theme: "light",
      height: "640px",
    });

    onCleanup(() => preview.destroy());
  });

  return <div ref={host} style={{ height: "640px" }} />;
}
```

Web Component:

```tsx
import type "@datagridxl/spreadsheet-preview/custom-elements";
import "@datagridxl/spreadsheet-preview";

export function ReportPreview() {
  return (
    <spreadsheet-preview
      file="/files/quarterly-report.xlsx"
      title="Quarterly report.xlsx"
      theme="light"
      height="640px"
    />
  );
}
```

For uploads:

```tsx
import "@datagridxl/spreadsheet-preview";

type PreviewElement = HTMLElement & { file: File | null };

export function UploadPreview() {
  let preview!: PreviewElement;

  return (
    <>
      <input
        type="file"
        accept=".xlsx,.xls,.xlsm,.xlsb,.ods"
        onChange={(event) => {
          preview.file = event.currentTarget.files?.[0] ?? null;
        }}
      />
      <spreadsheet-preview ref={preview} height="640px" />
    </>
  );
}
```

## Astro

Constructor API:

```astro
<div id="preview"></div>

<script>
  import SpreadsheetPreview from "@datagridxl/spreadsheet-preview";

  new SpreadsheetPreview(document.getElementById("preview"), {
    file: "/files/quarterly-report.xlsx",
    title: "Quarterly report.xlsx",
    theme: "light",
    height: "640px",
  });
</script>
```

Web Component:

```astro
---
import "@datagridxl/spreadsheet-preview";
---

<spreadsheet-preview
  file="/files/quarterly-report.xlsx"
  title="Quarterly report.xlsx"
  theme="light"
  height="640px"
/>
```

## Recommended Launch Coverage

Lead with the constructor API because it is explicit, familiar, and works in
every app that can run JavaScript. Show the React and Vue adapters where those
frameworks are already in use. Show the Web Component as the declarative option
for no-build pages, CMS embeds, Angular templates, Svelte, Solid, and Astro.
