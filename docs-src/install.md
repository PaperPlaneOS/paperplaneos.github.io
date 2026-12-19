# Install

PaperPlane runs entirely from the microSD card and does not modify the device. This page describes each installation
step in detail.

## Requirements

- A [supported handheld](supported-devices.md) with a charged battery
- A microSD card of 8 GB or larger. Everything on it is erased.
- A computer with a card reader

## Choose the image

Each image is made for one model. Download the image for your exact model from [Download](../download.html). An image for
a different model may not start.

## Verify the download

This step is optional. Each download has a checksum file with the same name, ending in `.sha256`. Place both files in
the same folder and run:

```sh
# macOS
shasum -a 256 -c <image>.img.xz.sha256

# Linux
sha256sum -c <image>.img.xz.sha256
```

The result is `OK` if the download is complete and unchanged.

## Write the image

The image must be written with one of the tools below. Copying the file to the card does not work.

!!! warning
    Writing an image erases everything on the selected drive. Make sure the correct card is selected.

### balenaEtcher

1. Open [balenaEtcher](https://etcher.balena.io/) and choose “Flash from file”.
2. Select the `.img.xz` file.
3. Select the card and start writing.

### Raspberry Pi Imager

1. Open [Raspberry Pi Imager](https://www.raspberrypi.com/software/) and choose “Use custom” from the list of
   operating systems.
2. Select the `.img.xz` file.
3. Select the card and start writing. If asked to apply OS customisation settings, choose “No”.

### Linux command line

Identify the card with `lsblk`, then replace `/dev/sdX` with its name:

```sh
xz -dc <image>.img.xz | sudo dd of=/dev/sdX bs=4M conv=fsync status=progress
```

## Start the device

1. Insert the card into the device. If there are two card slots, use the one marked TF1 and leave the other empty.
2. Power on.

The first start shows “Preparing card…” while PaperPlane creates the `GAMES` partition in the remaining space on the
card. Do not power off during this step. The language, theme and Focus mode questions follow. See
[Quick start](quick-start.md).

After the first start, a computer shows two drives:

| Drive | Contents |
| --- | --- |
| `BOOT` | The files that start the device. Do not change them. |
| `GAMES` | Games, saves, BIOS files and settings. |

## Select the screen type

Some Anbernic models are sold with different screen types. PaperPlane detects the type automatically. If the picture is
missing or garbled:

1. Power off.
2. Hold Volume Down and power on. Keep holding Volume Down for a few seconds.

PaperPlane switches to the other screen type and remembers the setting. Repeat the steps to switch back.

## Return to the previous system

Power off and remove the PaperPlane card. If your previous system runs from a card, insert that card.
