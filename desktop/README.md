# EngRev desktop

Windows and Mac versions of EngRev, built by GitHub Actions (`.github/workflows/desktop.yml`) every time the app
changes. Downloads: the **desktop** release on GitHub (https://github.com/SNFishy/engineering-revision/releases/tag/desktop).

- Windows: `EngRev-Setup.exe` installs it with a Start menu and desktop shortcut. `EngRev-Portable.exe` runs without installing.
- Mac: `EngRev-Mac.dmg`, drag it to Applications. It isn't signed by Apple, so the first time, right-click it and choose **Open**.

The app loads the site from the live website each time it starts, so it's always the latest version without reinstalling. Every file it loads is kept on disk, so it still works offline (and on a first launch with no internet it uses the copy of the site bundled inside it). Progress stays in the app either way.

To run it locally: copy `index.html`, `manifest.webmanifest`, `sw.js`, `app/`, `icons/` and `v/` into `./app`, then `npm install` and `npm start`.
