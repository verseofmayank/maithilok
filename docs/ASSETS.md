# Storefront assets

The editable identity and bilingual wordmarks live in `public/branding/`. Icons are in `public/icons/`. Catalogue and banner imagery uses WebP files alongside SVG assets and a social preview image. Some paths are generated from product slugs, and saved settings can reference earlier filenames.

The catalogue includes AI-generated illustrations. They are design concepts. Confirm packaging, appearance, ingredients and rights against the actual goods before commercial use. Keep creative briefs and production source material outside the public tree.

## Changing an image

1. Confirm the right to use and distribute the proposed image. Keep a private copy of its provenance.
2. Check the gallery, catalogue, banner and social previews at multiple viewport sizes. Preserve meaningful alternative text.
3. Review stored image references before retiring a file. Two identical files can serve different public URLs.

The optional `scripts/assets.py` generator rewrites SVG files. Use it only in a disposable copy and review the output. Admin uploads accept JPEG, PNG and WebP up to 5 MiB and require persistent storage. Uploads are disabled on Vercel.

The bundled Manrope font has its own [license](../public/fonts/OFL-Manrope.txt). See the [README](../README.md) for project licensing status.
