# Chicken farm starter

Open `public/index.html` directly or run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder and visit [the preview](http://127.0.0.1:8000/public/). No build or dependencies are needed. GitHub Pages serves the contents of `public/` from the root of the `gh-pages` branch.

## Fill in the site

- Edit both languages in `public/content.js` under `translations`. Thai is the default. The browser saves the selection under `farm.language`.
- In the same file, edit `listings`. Use strings for shared values or objects like `{ th: '8 เดือน', en: '8 months' }`. Put photos in `public/images/` and set each `image` to a relative path like `./images/01.jpg`. Empty fields are hidden. The breed serves as the heading when no individual name is supplied.
- In `contacts`, enter complete HTTPS links or a `mailto:` link for email. Leave unused entries blank to keep them inactive.
- The homepage uses `public/images/bird-0.jpg`. The gallery uses the numbered photos and bilingual alt text in `listings[0].photos`. Keep the original files in `public/chickens/` locally.
