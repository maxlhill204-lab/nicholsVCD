# Rope End

A responsive, multi-page brand website for an independent climbing equipment company.

## Local preview

```bash
npm run dev
```

Open `http://127.0.0.1:4173`.

## Deploy with GitHub + Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Choose the **Other** framework preset. The included configuration serves the static files directly with no build step.
4. Make sure Vercel's **Root Directory** points to the folder containing `index.html` and `vercel.json`.
5. Deploy. Every push to the main branch will publish automatically.

The site is dependency-free and Vercel serves it directly from the repository root. `npm run build` remains available as a local validation and export command.
