# Troubleshooting

This page lists common problems and their solutions. If a problem continues, see [Report a problem](#report-a-problem).

## Starting the device

### The screen is blank or garbled

Some Anbernic models are sold with different screen types. Hold Volume Down for a few seconds while powering on to
switch to the other type. PaperPlane remembers the setting.

On the R36S and the A10 Mini, check the board version. Only the versions listed in [Supported devices](supported-devices.md) are
supported.

### The device does not start

1. Check that the image matches your model.
2. Charge the battery.
3. If the device has two card slots, use the one marked TF1 for PaperPlane. If a card is in the other slot, remove it and
   try again.
4. Write the image again. See [Install](install.md).
5. If the problem continues, try another card.

### The menu does not start after an update

Restart the device. PaperPlane returns to the previous version if the new one does not start. See [Update](update.md).

### “Checking card…” is shown

The device was not powered off correctly, and PaperPlane is repairing the `GAMES` drive. Wait until this is complete.
To prevent it, power off by holding the Power button, and do not remove the card while the device is on.

### “PaperPlane could not start” is shown

Power off, write the image again and try another card. The reason is recorded where the screen says: the folder
`PaperPlane/logs` on the `GAMES` drive, or the folder `logs` on the `BOOT` drive.

### The device does not respond

Hold Power until the device switches off, then power it on again. Progress that was not saved is lost.

## Games

### A system is missing from the menu

A system appears when its folder contains a game. Check that the files are in the correct folder and have a supported
file type. See [Add games](add-games.md).

If the menu shows only one system, Single system mode is on. Set Settings > General > Single system mode to Off.

### A game does not start

- **Mega-CD, Neo Geo and PC Engine CD games** require a BIOS file. See [BIOS files](add-games.md#bios-files).
- **Disc games** require all their files in the same folder, for example a `.cue` file and its `.bin` files.
- **The file may be damaged.** Copy the game again, or try another copy.

If other games for the same system start, the problem is likely to be the file.

### A game starts with an error after settings were changed

Open Settings > Apps > Reset RetroArch. This restores the default emulator settings. Games and saves are kept.

### A game continues from the wrong point

Press Y on the game in the list to start it from its beginning. See [Saves and resume](saves-and-resume.md).

### Box art or video previews do not appear

Check that the picture or video has the same file name as the game, and that the files are in the `boxart` and `video`
folders. For video previews, also check that Settings > Appearance > Show preview video is set to On. See [Add
games](add-games.md#box-art-and-video-previews).

The Cart theme shows labels from the `labels` folder first. The [Scraper](scraper.md) can download box art, labels and
video previews.

## Network and controllers

### The device does not connect to Wi-Fi

Check that the network is supported. Networks that use only WPA3 and hidden networks are not supported. The A10 Mini V4
and the R36S do not find 5 GHz networks. See [Wi-Fi](wi-fi.md).

### A Bluetooth controller is not found

Put the controller in pairing mode and press X to scan again. Disconnect it from other devices first. See
[Bluetooth and HDMI](bluetooth-and-hdmi.md).

### The clock is wrong

Connect to Wi-Fi and set Settings > General > Time & language > Set time automatically to On. Then select the correct time zone in
Settings > General > Time & language > Time zone.

## Card messages

| Message | Meaning |
| --- | --- |
| No games yet. | Copy games to the folders in `Roms` on the `GAMES` drive. |
| Cannot read the GAMES partition. | The card may be damaged. Check it on a computer, and make a copy of your files. |
| Card not ready | The `GAMES` drive is not available. Restart the device. |
| The game stopped with an error | The emulator closed unexpectedly. Start the game again. If the error returns, see the sections above. |

## Reset the settings

To restore the default settings of the menu, power off, insert the card into a computer and delete the file
`PaperPlane/settings.txt` on the `GAMES` drive. Games, saves and Wi-Fi networks are kept.

## Return to the previous system

Power off and remove the PaperPlane card. If your previous system runs from a card, insert that card.

## Report a problem

Logs help to find the cause of a problem.

1. Set Settings > General > Diagnostic logs to On.
2. Repeat the steps that cause the problem, then power off.
3. Insert the card into a computer and copy the folder `PaperPlane/logs` from the `GAMES` drive.
4. [Open a report on GitHub](https://github.com/PaperPlaneOS/paperplane/issues). Include the device model, the
   PaperPlane version from Settings > General > About, and the steps that cause the problem. Attach the logs.
5. Set Diagnostic logs to Off.

With the Beta update channel, Diagnostic logs are on until they are switched off in Settings.

Diagnostic logs are stored only on the card. PaperPlane does not send them. Network names and addresses, the names of
Bluetooth and USB devices, and ScreenScraper account details are removed from the logs. The names of games and files
are included.

!!! warning
    Reports on GitHub are public. Do not attach the folder `PaperPlane/wifi`, because it contains Wi-Fi passwords.
