# Barcode Label Designer

A client-side app for designing and printing barcode labels. It supports fixed and variable text, Code 128 barcodes, QR codes, shapes, layer groups, JSON template import/export, and CSV bulk printing.

## Run locally

Serve this directory over HTTP and open it in a modern browser. For example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. The app uses CDN scripts and Google Fonts, so an internet connection is needed on first load. The service worker can cache successfully fetched assets for later use; it does not run from a `file://` URL.

Set the label size in millimeters, add elements from the left sidebar, and edit them using the toolbar above the canvas. Export a JSON file to save a design; import that file to restore it. Designs are not automatically saved in the browser. The theme and grid settings are saved locally.

Choose a preset in New Project or enter custom dimensions. To add more presets, edit `label-sizes.js`; sizes are width and height in millimeters. When deploying a change, also update the cache version in `sw.js` so installed copies receive it.

For bulk printing, give variable elements a name, download the sample CSV, fill its rows, and upload it. CSV supports quoted commas, quotes, and line breaks. The optional `copies` column sets a row's quantity; print jobs are limited to 1,000 labels. Check the browser's print preview and printer settings for the intended physical label size.

## Files

- `index.html` — app layout and CDN script references
- `main.js` — canvas, elements, import/export, CSV, and printing
- `label-sizes.js` — editable label size presets
- `styles.css` — editor and print styles
- `sw.js` and `manifest.json` — install and offline support
- `icon.svg` — app icon

There is no build step or server-side component.

## License

No license has been declared.
