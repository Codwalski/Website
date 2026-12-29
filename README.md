# Aircraft viewer

Open index.html directly. Drag the aircraft to rotate, or right- or middle-drag to pan within the available margins. Scrolling moves the page. The aircraft turns slowly when idle and waits 3.5 seconds after a drag. Tab to the aircraft and use the arrow keys to rotate or Space to pause and resume. Reduced motion disables automatic rotation by default.

The editable Blender scene is in model/aircraft.blend. It is a visual reconstruction from one reference, with estimated dimensions. Export the scene as glTF Binary to model/aircraft.glb with modifiers applied. Run npm ci and npm run build to update assets/viewer.js after changing the model or viewer.js. The compiled script embeds the GLB so no web server or network is required.
