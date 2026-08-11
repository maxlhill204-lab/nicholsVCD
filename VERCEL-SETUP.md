# Vercel setup checklist

## Your GitHub repository must look like this

When you open the repository on GitHub, these files must be visible immediately:

```text
index.html
products.html
story.html
journal.html
styles.css
script.js
og.png
package.json
vercel.json
```

If GitHub only shows a single `NicholsVCD` folder, the website is nested one level too deep. Either move the files above to the repository root or set Vercel's Root Directory to `NicholsVCD`.

## Recommended Vercel settings

- Framework Preset: `Other`
- Root Directory: blank when `index.html` is at the GitHub repository root
- Root Directory: `NicholsVCD` when the repository contains a `NicholsVCD` folder
- Build Command: use the value from `vercel.json`
- Output Directory: use the value from `vercel.json`
- Install Command: leave at the default

After changing the Root Directory, open the Deployments tab and redeploy the latest commit.
