# Update

Updates are installed from Settings > General > Update. Games, saves and settings are kept.

## Before updating

Connect the charger, or make sure the battery is at 30 % or more. The installed version is shown in Settings > General >
About.

## Update over Wi-Fi

1. Connect the device to [Wi-Fi](wi-fi.md).
2. Open Settings > General > Update and press X to check for updates.
3. If an update is available, press A to download it.
4. When the download is complete, press A to install it.

Press B to cancel a download. The next download continues from the same point.

![The Update screen with version 0.3.0 available to download](../assets/screens/update-available.webp)

## Update channel

Settings > General > Update channel chooses what the check over Wi-Fi offers:

- **Stable**: versions that have been tested. This is the default.
- **Beta**: each new version as soon as it is published, before it becomes Stable. The Update screen’s title shows
  “Beta”. Diagnostic logs are on by default on this channel. See [Troubleshooting](troubleshooting.md#report-a-problem).

Going back from Beta to Stable never installs an older version: the device keeps its version until Stable has a newer
one. Beta versions are marked “Pre-release” on [GitHub](https://github.com/PaperPlaneOS/paperplane/releases).

## Update from a file

1. Download the update file for your exact model from
   [GitHub](https://github.com/PaperPlaneOS/paperplane/releases). The file name ends in `.update`.
2. Copy the file to the `Update` folder on the `GAMES` drive.
3. Open Settings > General > Update and press A to install it.

## During and after the update

Buttons are disabled while an update is installed. The device then restarts, and the menu shows “Updated to” and the new
version. The update file is removed from the card.

PaperPlane keeps the previous version on the card. If the new version does not start, the device returns to the previous
version and the menu shows “Update not installed”.

### Save states from version 0.2.0

After an update from version 0.2.0 or earlier, save states are moved once to a folder for each emulator, for example
`States/gba/gpSP`. Earlier versions do not find them there.

### Folders from version 0.1.0

After an update from version 0.1.0, the earlier folders, for example `Roms/GBA`, are renamed once. With Syncthing,
switch it off on every device, restart each device, then switch Syncthing on again.

## Messages

| Message | Meaning |
| --- | --- |
| Up to date | The latest version is installed. |
| No update file | The `Update` folder contains no update file. Press X to check online. |
| Wi-Fi is off | Switch on Wi-Fi to check for updates. |
| Can’t connect | The device is not connected, or the update server cannot be reached. |
| Battery low: connect the charger | The battery is below 30 %. |
| Not enough space on GAMES | Free some space on the `GAMES` drive and download the update again. |
| Not for this device | The update file was made for a different model. |
| Update file not valid | The file is damaged or is not an official update. Download it again. |
| Update not installed | The update failed. The previous version is still in use. |
| Reflash needed | The update cannot be installed from the menu. Follow the steps below. |

## Write a new image instead

If the menu shows “Reflash needed”, install the new version by writing its image to the card.

!!! warning
    This erases the card, including games and saves. Copy the contents of the `GAMES` drive to your computer first.

1. Copy the contents of the `GAMES` drive to your computer.
2. Write the new image as described in [Install](install.md).
3. Start the device once so that PaperPlane creates the `GAMES` drive.
4. Copy the files back to the `GAMES` drive.
