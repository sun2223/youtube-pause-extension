# YouTube Auto Pause Extension

## Overview

This Chrome extension automatically pauses YouTube videos when the tab becomes inactive and resumes playback when the tab becomes active again.

---

## Features

* Auto pause video when switching tabs
* Auto resume when returning to the tab
* Works on all YouTube videos
* Lightweight and no external dependencies

---

## Installation (Manual)

1. Download this repository as ZIP
2. Extract the ZIP file
3. Open Chrome and go to:

   ```
   chrome://extensions
   ```
4. Enable **Developer Mode** (top right)
5. Click **Load Unpacked**
6. Select the extracted folder

---

## How It Works

* Detects tab visibility using `document.visibilityState`
* Accesses YouTube video element (`<video>`)
* Pauses video when tab is hidden
* Plays video when tab becomes active

---

## Project Structure

```
youtube-auto-pause-extension/
 ├── manifest.json
 ├── content.js
 ├── README.md
 └── icon.png
```

---

## Permissions

* Access to YouTube pages:

  ```
  *://*.youtube.com/*
  ```

---

## Limitations

* Playback resume may be affected by browser autoplay policies
* Works only on YouTube

---

## Future Improvements

* Add toggle ON/OFF button
* Add custom settings (delay, mute control)
* Support for other video platforms

---

## Author

Developed for learning and practical browser automation.

---

## License

This project is open-source and free to use.
