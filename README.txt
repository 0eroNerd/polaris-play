POLARIS PLAY - how to put it online for free (GitHub Pages)

1. Make a free account at github.com.
2. Click "+" (top right) -> "New repository". Name it: polaris-play. Set it to Public. Click "Create repository".
3. On the new page click "uploading an existing file".
4. Unzip polaris-play.zip on your computer. Open the polaris-play folder, select EVERYTHING inside it
   (index.html, privacy.html, manifest.json, sw.js, README.txt, and the games and icons folders) and drag it into the browser.
5. Click "Commit changes".
6. Go to Settings -> Pages. Under "Branch" pick "main" and "/ (root)". Click Save.
7. Wait 1-2 minutes. Your site will be at: https://YOUR-USERNAME.github.io/polaris-play/

Install it:
- Android: open the link in Chrome -> "Install on this device" button (or menu -> Add to Home screen).
- iPhone/iPad: open in Safari -> Share -> Add to Home Screen.

Contact email on privacy.html: pvsllcmanagement@gmail.com

Adding a new game later:
- Put the game file in the games folder.
- Add a tile for it in index.html (copy one of the <a class="card"> blocks).
- In sw.js, add the file to the FILES list and change VERSION (v1 -> v2) so devices get the update.

Google Play later: paste your GitHub Pages link into pwabuilder.com -> Package for stores -> Android.
