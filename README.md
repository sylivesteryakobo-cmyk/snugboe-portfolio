# Snugboe portfolio

Plain HTML, CSS and JavaScript. No build step.

## Add your photo and CV (before pushing)
- Your photo is already in `assets/photo.jpg`. Replace it anytime with another portrait (about 720x900px, under 300 KB).
- Save your CV as `assets/Sylivester-Yakobo-CV.pdf`. The Download CV buttons point to this exact name.

## Edit
- `index.html`: your name, about text, skills and contact links (search for `TODO` to add GitHub and LinkedIn)
- `script.js`: the `projects` list, with English and Swahili text
- `styles.css`: colours and fonts are variables at the top

## Preview locally
Open `index.html` in a browser, or run `npx serve .`

## Deploy
1. Create a GitHub repo and push this folder:
   `git init && git add . && git commit -m "Portfolio" && git branch -M main`
   `git remote add origin https://github.com/YOUR-USERNAME/portfolio.git && git push -u origin main`
2. On vercel.com choose Add New > Project, import the repo, keep the defaults (Framework: Other) and deploy.
