/*!
 * SpreadsheetPreview
 * Copyright (c) 2026 DataGridXL. All rights reserved.
 * Free for evaluation, development, demos, and non-commercial use.
 * Commercial use requires a valid SpreadsheetPreview commercial license.
 * Community use must keep the "Powered by SpreadsheetPreview" badge visible.
 * See LICENSE.md for full terms.
 *
 * Includes SheetJS xlsx.
 * Copyright (C) 2012-present SheetJS LLC.
 * SheetJS xlsx is licensed under the Apache License, Version 2.0.
 * See https://www.apache.org/licenses/LICENSE-2.0
 */import{useRef as s,useEffect as c,createElement as h}from"react";import l from"./spreadsheetpreview.esm.js";import{default as d}from"./spreadsheetpreview.esm.js";function o(e){const n=s(null),t=s(null);return c(()=>{const i=n.current;if(!i)return;t.current?.destroy();const r=new l(i,{...e,source:e.file??e.src,height:e.height??"100%"});return t.current=r,r.ready.then(e.onReady),()=>{r.destroy(),t.current===r&&(t.current=null)}},[e.file,e.src,e.title,e.theme,e.height,e.zoom,e.sheet,e.commercialLicense,e.backend,e.mode]),h("div",{ref:n,className:e.className,style:{minWidth:0,minHeight:0,height:e.height??"100%",...e.style}})}export{d as SpreadsheetPreview,o as SpreadsheetPreviewComponent,o as default};
