# Raorao Studio — v6

Pure-English personal website + Flower Lab.

## V6 structure

- Home: editorial personal homepage
- Work: selected work
- Ideas: **My Wild Ideas**
- About: short personal introduction
- Flower Lab: interactive flower composition tool
- Collection: saved arrangement cards

## Flower Lab fixes

- Layer Stack now displays **#1 as the top layer**
- Up/down controls actually reorder the layer
- Lab Key opens reliably
- Clicking anywhere outside the white modal closes it
- Card image can be downloaded as PNG
- Card PDF can be downloaded directly; if the PDF library is unavailable, the browser print dialog is used as a fallback

## Keep your existing assets

This v6 package intentionally does not replace the existing `assets/` folder. Keep the current repository's:

- `assets/flowers/`
- `assets/leaves/`
- `assets/vases/`

and replace only `index.html`, `app.js`, and `styles.css`.

## Local data

Flower Lab still uses browser `localStorage` for collections, uploaded assets and the Lab Key.
