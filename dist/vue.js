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
 */import{defineComponent as l,ref as a,onMounted as m,watch as u,onBeforeUnmount as h,h as s}from"vue";import f from"./spreadsheetpreview.esm.js";import{default as v}from"./spreadsheetpreview.esm.js";const r=l({name:"SpreadsheetPreview",props:{file:{type:[String,Object],default:void 0},src:{type:String,default:void 0},title:{type:String,default:void 0},theme:{type:[String,Object],default:void 0},height:{type:[String,Number],default:"100%"},zoom:{type:Number,default:void 0},sheet:{type:[String,Number],default:void 0},backend:{type:String,default:void 0},mode:{type:String,default:void 0},commercialLicense:{type:Boolean,default:!1}},emits:["ready"],setup(e,{emit:d}){const i=a(null);let t=null;function o(){i.value&&(t?.destroy(),t=new f(i.value,{source:e.file??e.src,title:e.title,theme:e.theme,height:e.height,zoom:e.zoom,sheet:e.sheet,backend:e.backend,mode:e.mode,commercialLicense:e.commercialLicense}),t.ready.then(n=>d("ready",n)))}return m(o),u(()=>({...e}),o,{deep:!0,flush:"post"}),h(()=>{t?.destroy(),t=null}),()=>s("div",{ref:i,style:{minWidth:0,minHeight:0,height:e.height}})}});export{v as SpreadsheetPreview,r as SpreadsheetPreviewVue,r as default};
