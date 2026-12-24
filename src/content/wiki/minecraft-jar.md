BUP reads block textures from your own copy of Minecraft: Java Edition. It needs the game's .jar file, not a mod, a server or an installer.

## On Windows

1. Press `Windows` + `R`, type `%appdata%\.minecraft\versions` and press Enter.
2. Open the folder of the version you play, for example `1.21.8`.
3. Choose the file with the same name that ends in `.jar`, for example `1.21.8.jar`.

## On a Mac

1. In Finder, press `Shift` + `Command` + `G`.
2. Enter `~/Library/Application Support/minecraft/versions` and press Enter.
3. Open a version folder and choose its `.jar`.

## On Linux

Look in `~/.minecraft/versions`, then open a version folder and choose its `.jar`.

## Add it to BUP

Open **Settings** in the app and press the folder button next to **Minecraft .jar**.

![The Settings page, with the Minecraft .jar at the top](/img/settings.webp)

> Choose the newest version you have. An older .jar doesn't include newer blocks, so those would have no texture.

## If the folder is missing or empty

- Start that version once in the Minecraft Launcher. The launcher downloads the .jar the first time you play.
- Other launchers keep their files somewhere else. Look for a folder called `versions` or `libraries` inside the launcher's own folder.
- Folders with `fabric`, `forge` or `optifine` in their name often have no usable .jar. Choose a normal version instead.

## Resource packs

If you want your own textures, add the pack under **Resource pack (optional)**, as a .zip or a folder. BUP uses the pack first and takes everything else from the .jar.

Your .jar and your pack are opened by your browser and are never uploaded.
