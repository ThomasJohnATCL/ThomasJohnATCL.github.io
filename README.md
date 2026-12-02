# Thomas John — Academic Website

A minimalist, responsive academic portfolio built with plain HTML, CSS, and JavaScript. It is ready to publish using GitHub Pages.

## Preview locally

You can open `index.html` directly in a browser. For a local web server, run:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Personalise before publishing

1. Edit `content.js` and add your email, Google Scholar, GitHub, LinkedIn, and ORCID URLs.
2. Replace the publication placeholders with the exact paper titles, complete author lists, venues, years, and PDF/code links.
3. Add your profile photograph. Replace the `.portrait-placeholder` block in `index.html` with an image, for example:

   ```html
   <img class="profile-photo" src="assets/profile.jpg" alt="Thomas John">
   ```

   Add this CSS rule to `styles.css`:

   ```css
   .profile-photo { width: 100%; aspect-ratio: 4/5; object-fit: cover; }
   ```

4. Add your CV as `assets/cv.pdf`. Until then, the CV links will point to a file that does not exist.
5. Review the biography and research descriptions and adjust anything that does not accurately represent your current work.

## Publish with GitHub Pages

1. Sign in to GitHub and create a new **public** repository named `YOUR-USERNAME.github.io` (replace with your GitHub username).
2. Upload the contents of this folder to the repository root. The root should contain `index.html`, `styles.css`, `content.js`, and `script.js`.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. After GitHub finishes deploying, your site will be available at `https://YOUR-USERNAME.github.io/`.

You can alternatively use any repository name and enable Pages from its `main` branch; the URL will then include the repository name.

## Files

- `index.html` — page structure and content sections
- `styles.css` — responsive layout and visual design
- `content.js` — editable research, publications, experience, talks, and profile links
- `script.js` — renders editable content and mobile navigation
- `assets/` — add your profile photo and CV here

No build tools, frameworks, or paid hosting are required.
