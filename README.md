# Chicken farm starter

Open `public/index.html` directly or run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder and visit [the preview](http://127.0.0.1:8000/public/). No build or dependencies are needed. The contents of `public/` are ready to serve under a GitLab Pages project path. No deployment is configured.

## Fill in the site

- Edit both languages in `public/content.js` under `translations`. Thai is the default. The browser saves the selection under `farm.language`.
- In the same file, edit `listings`. Use strings for shared values or objects like `{ th: '8 เดือน', en: '8 months' }`. Put photos in `public/images/` and set each `image` to a relative path like `./images/01.jpg`. Empty fields are hidden. The breed serves as the heading when no individual name is supplied.
- In `contacts`, enter complete HTTPS links or a `mailto:` link for email. Leave unused entries blank to keep them inactive.
- Replace the logo span and the contents of the landscape div in `public/index.html` with your images and descriptive alt text. Remove the fields.svg background in `public/style.css` and size the images to fit. Keep all paths relative.
