# Syncthing

[Syncthing](https://syncthing.net/) keeps folders the same on several devices, without a cloud service. Use it to back
up saves to a computer, or to continue a game on another handheld.

## Switch on Syncthing

1. Connect the device to [Wi-Fi](wi-fi.md).
2. Open Settings > Network > Syncthing and set Syncthing to On.

The first start takes longer, because PaperPlane creates the device’s keys.

![The Syncthing screen, up to date with one connected device](../assets/screens/syncthing.webp)

## Pair a computer

Install Syncthing on the computer. Both devices must be on the same network.

1. On the handheld, open Devices and press X to show its device ID and QR code.
2. On the computer, open Syncthing, choose “Add Remote Device” and enter the ID.
3. On the handheld, the computer appears in Devices as “New”. Select it, press A and confirm.

Two PaperPlane devices are paired through the web page of one of them. See [Web page](#web-page).

## Choose folders

Open Folders and set a folder to On to share it with every paired device.

| Folder | Content |
| --- | --- |
| Saves | In-game saves |
| States | Save states |
| Screenshots | Screenshots |

On the computer, accept each folder when Syncthing offers it, and choose where to store it.

![The Folders screen with Saves and States switched on](../assets/screens/syncthing-folders.webp)

A folder shared from the computer appears in Folders as “New”. Press A to accept it or Y to decline it. Accepted
folders are stored on the `GAMES` drive.

## When files are synchronised

- Syncthing runs while Wi-Fi is connected. It is paused during games.
- Changes are synchronised when a game is closed. “Sync now” starts this immediately.
- Before sleep or power-off, the device waits up to five seconds for changes to be sent.

Wait for “Up to date” before playing the same game on another device. If a file was changed on two devices, Syncthing
keeps both versions and marks one as a conflict.

When another device replaces or deletes a file, the handheld keeps up to five earlier versions. They are in the
`.stversions` folder inside the synchronised folder.

## Web page

Syncthing’s web page provides all settings, such as adding other folders.

1. On the handheld, open Web page to show the address and a QR code.
2. Open the address in a browser on the same network. The browser shows a warning, because the device uses its own
   certificate. Continue to the page.
3. Sign in with the username `paperplane` and the password `paperplane`.

!!! warning
    Change the password after the first sign-in. On the web page, choose Actions > Settings > GUI.

The Web page screen shows the password until it is changed.

The page is also available through [Tailscale](tailscale.md).

## Messages

| Message | Meaning |
| --- | --- |
| Up to date | All shared folders are synchronised. |
| Syncing... | Files are being compared or transferred. |
| No devices | No device is paired. |
| Not connected | No paired device can be reached. Check that the other device is on and on the same network. |
| Can’t start Syncthing | Set Syncthing to Off and On again. If this does not help, restart the device. |
