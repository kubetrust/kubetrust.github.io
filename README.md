# kubetrust.github.io

Landing page for [kubetrust](https://github.com/kubetrust/kubetrust), published to
https://kubetrust.github.io/ via GitHub Actions on every push to `main`.

The Helm repo lives separately on `kubetrust/kubetrust`'s `gh-pages` branch at
https://kubetrust.github.io/kubetrust.

## Build

```bash
npm install
npm run build   # dist/
npm run dev     # local preview
```

Glass UI: [liquid-glass](https://github.com/bilalgursen/liquid-glass) components in
`src/components/liquid-glass/`, installed verbatim and never edited.
