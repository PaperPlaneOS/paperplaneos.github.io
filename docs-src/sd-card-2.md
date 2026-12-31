# SD card 2

On a device with two card slots, games can be stored on a second microSD card. PaperPlane stays on the card in the
first slot.

## Use an empty card

1. Insert an empty microSD card in the second slot. It must use the FAT32, exFAT or ext4 format.
2. When the menu asks “Use 2nd SD card for games?”, press A for Yes.
3. Copy games to the folders in `Roms` on that card. The menu creates a folder for each system. See
   [Add games](add-games.md).

Press B to keep the games on the `GAMES` drive. The question is asked once for each card.

## Use a card from another system

If you use muOS, knulli, BaseOS, NextUI, ArkOS, dArkOS, dArkOSRE or ArkOS4Clone with two cards, insert your games
card in the second slot. PaperPlane uses it as it is: your games and in-game saves carry over. Saves of Arcade, Neo
Geo, PICO-8, Dreamcast and PSP games are not copied, and save states are not carried over.

The pictures and videos that the other system or ES-DE keeps on the card are also shown. See
[Add games](add-games.md#pictures-from-other-systems).

## Settings

Settings > General > 2nd SD card is shown while a card is in the second slot.

| Value | Function |
| --- | --- |
| On | Games, saves, save states and screenshots are on SD card 2. |
| Off | The `GAMES` drive is used. The card can be removed. |

The setting is kept for each card. Settings, accounts and logs stay on the `GAMES` drive. BIOS files on SD card 2 are
used when its `Bios` folder contains them; otherwise the `GAMES` drive’s are used.

To remove the card while the device is on, set 2nd SD card to Off first.

## Messages

| Message | Meaning |
| --- | --- |
| 2nd SD card removed | The card was taken out. The games on the `GAMES` drive are shown. |
| Failed to read 2nd SD card | The card cannot be read. Check that it uses the FAT32, exFAT or ext4 format. |
| 2nd SD card is read-only | The card cannot be written to. Check it on a computer. |
| Restart to use 2nd SD card | The card was inserted while the device was on. Restart the device to use it. |
| Checking card… | PaperPlane is repairing the card. Wait until this is complete. |
| Failed to copy save | The save from the other system could not be copied. With “(Not enough space)”, free some space on the card. |
| Can't move between cards | Files cannot move files from one card to the other. |
