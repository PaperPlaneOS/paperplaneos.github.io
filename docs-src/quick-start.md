steps: yes

# Quick start

Write PaperPlane to a microSD card, start it and add games. For details and alternatives, see [Install](install.md).

You need a [supported handheld](supported-devices.md) with a charged battery, a spare microSD card of 8 GB or larger, and a
computer with a card reader.

## Download the image

Download the image for your exact model from [Download](../download.html). The file name ends in `.img.xz`. Do not unpack
it.

## Write the image to the card

Open the image in [balenaEtcher](https://etcher.balena.io/), or choose “Use custom” in
[Raspberry Pi Imager](https://www.raspberrypi.com/software/), then select the card.

!!! warning
    This erases everything on the card. Make sure the correct card is selected.

## Insert the card and power on

If the device has two card slots, use the one marked TF1. The first start shows “Preparing card…” and takes longer than
usual.

## Choose a language, a theme and Single system mode

Select with the D-pad and press A to confirm. The last question is Single system mode: choose Off to show every system, or
a system to start directly in its game list. All three can be changed later in Settings.

![The language list: English, Español, Português, Chinese](../assets/screens/first-language.webp)
![The theme picker: Cart, Art Book Next, Pixel, Hangar - Grid, Hangar - List](../assets/screens/first-theme-2.webp)
{: .pair }

## Add games

1. Power off and insert the card into your computer.
2. Open the drive named `GAMES`.
3. Copy each game to the folder for its system, for example `Roms/gba` for Game Boy Advance.
4. Eject the card safely, return it to the device and power on.

The menu shows every system that has games. Press A to open a system, then A again to start a game. With Single system
mode, the menu opens directly in the chosen system’s game list.

Box art, labels and video previews are optional. Place them in the `boxart`, `labels` and `video` folders inside the
system’s folder, with the same file name as the game. For `Roms/gba/Skyland.gba`, use `Roms/gba/boxart/Skyland.png`,
`Roms/gba/labels/Skyland.png` and `Roms/gba/video/Skyland.mp4`. For folders, file types and BIOS files, see
[Add games](add-games.md).

## Use a second card (optional)

On a device with two card slots, games can be stored on a second microSD card. Insert an empty card in the second
slot and choose Yes when the menu asks “Use 2nd SD card for games?”.

If you use muOS, knulli, BaseOS, NextUI, ArkOS, dArkOS, dArkOSRE or ArkOS4Clone with two cards, insert your games
card in the second slot. Your games and in-game saves carry over. See [SD card 2](sd-card-2.md).
