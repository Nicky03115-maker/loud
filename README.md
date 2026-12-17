# LOUD

## Updating the live site

The live site is published with GitHub Pages from the `main` branch of `Nicky03115-maker/loud` at https://nicky03115-maker.github.io/loud/.

There is no build step: the site is the `public/` folder. To update it, copy `public/` to the root of the `main` branch and push:

```bash
git clone https://github.com/Nicky03115-maker/loud.git /tmp/loud-pages
rsync -a --delete --exclude .git --exclude README.md public/ /tmp/loud-pages/
cp README.md /tmp/loud-pages/README.md
cd /tmp/loud-pages && git add -A && git commit -m "Update LOUD" && git push origin main
```

Bump `CACHE_VERSION` in `public/sw.js` and add or remove files in `APP_SHELL` when app files change.
