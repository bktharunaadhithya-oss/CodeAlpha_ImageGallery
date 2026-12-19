# CodeAlpha_ImageGallery

A responsive image gallery built with HTML, CSS and JavaScript for the CodeAlpha Frontend Development internship (Task 1).

**Live site:** [https://bktharunaadhithya-oss.github.io/CodeAlpha_ImageGallery/](https://bktharunaadhithya-oss.github.io/CodeAlpha_ImageGallery/)
## Features

- Responsive grid layout that adapts from phones to wide screens
- Hover effects: smooth zoom, lift and a sliding caption
- Lightbox viewer with next and previous buttons
- Keyboard control (`←` `→` `Esc` `Space`), touch swipe, and click outside to close
- Slideshow mode that advances automatically
- Category filters (Nature, City, Space, Abstract) with animated transitions
- Accessible: focus is trapped in the lightbox, buttons are labelled, and animations respect reduced-motion settings

## Add your own photos

1. Put your images in the `images` folder.
2. Open `script.js` and add a line to the `IMAGES` list at the top:
   `{src:'images/my-photo.jpg',title:'My Photo',cat:'Nature'}`

New categories appear as filter buttons automatically.

The sample images were generated with Python and Pillow.

## Run it locally

Open `index.html` in any modern browser. No build step is needed.

## Author

Tharun Aadhithya B K, [GitHub](https://github.com/bktharunaadhithya-oss), [LinkedIn](https://www.linkedin.com/in/tharun-aadhithya-b-k-562a66428/)
