# Updating a project gallery

1. Put a web-ready image in the matching folder under `assets/projects/`. Use a short lowercase filename, such as `wing-test.webp`.
2. Open `projects.js` and find the project. Add a line inside its `media` list, with commas between entries.

   ```js
   ['wing-test.webp', 'Wing mounted on the test stand'],
   ```

3. Save and refresh `index.html`. The first image is the card cover. Move the entries to change their order. The gallery displays each full image, and selecting it opens the original web file in a new tab.

JPG, PNG, and WebP work for photos. MP4 video can follow the cover image. Keep descriptive captions for screen readers.

For a new project, copy one project object in `projects.js`, change the folder name and details, and add the matching media files. Card numbers and image counts update automatically.
