# Chicken farm starter

Open `public/index.html` directly or run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder and visit [the preview](http://127.0.0.1:8000/public/). No build or dependencies are needed. GitHub Pages serves the contents of `public/` from the root of the `gh-pages` branch.

## Fill in the site

- Edit both languages in `public/content.js` under `translations`. Thai is the default. The browser saves the selection under `farm.language`.
- Each entry in `listings` creates one numbered card. Set `image` and bilingual `alt` text. Optional fields include `name`, `breed`, `age`, `weight`, `availability` and `price`. Use strings or objects like `{ th: '8 เดือน', en: '8 months' }`. Blank breed and weight use the farm defaults. Unknown ages show a dash. Price and availability default to an enquiry.
- In `contacts`, enter complete HTTPS links and leave unverified channels blank.
- The homepage also uses `public/images/bird-0.jpg`. Keep original photos in `public/chickens/` locally.
