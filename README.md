# Low-code Vite + Vue3 + TypeScript Starter

This workspace contains a minimal low-code editor built with Vite 6, Vue 3.5, TypeScript 5.7, Element Plus 2.11, Pinia 3.0 and vue-draggable-plus (installed but this example uses native drag/drop).

Features implemented:
- Left palette with components (Input, Select, Button, Radio, Form, Tabs, Table, Label)
- Middle canvas: drop components from the palette to add them to the page
- Right property panel to edit basic props for the selected component
- Canvas floating buttons: 导出组件 (export .vue SFC) and 预览 (preview in-app)

How to run locally

1. Install deps

```powershell
npm install
```

2. Start dev server

```powershell
npm run dev
```

3. Open http://localhost:5173 (or port shown by Vite)

Notes
- The export generates a simple `.vue` single-file component and triggers a browser download.
- Preview renders the current canvas inside an in-app modal.
- For production usage you may want to enhance drag/positioning, add schema validation, and use `vue-draggable-plus` for richer interactions.
# Vue 3 + TypeScript + Vite

This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about the recommended Project Setup and IDE Support in the [Vue Docs TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup).
