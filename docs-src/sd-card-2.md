# SD card 2

On a device with two card slots, games can be stored on a second microSD card. PaperPlane stays on the card in the
first slot.

## Use an empty card

1. Insert an empty microSD card in the second slot. It must use the FAT32 or exFAT format.
2. When the menu asks “Use SD card 2 for games?”, press A for Yes.
3. Copy games to the folders in `Roms` on that card. The menu creates a folder for each system. See
   [Add games](add-games.md).

Press B to keep the games on the `GAMES` drive. The question is asked once for each card.

## Use a card from another system

If you use muOS, knulli, BaseOS, NextUI, ArkOS, dArkOS, dArkOSRE or ArkOS4Clone with two cards, insert your games
card in the second slot. PaperPlane uses it as it is: your games and in-game saves carry over. Saves of Arcade, Neo
Geo, PICO-8, Dreamcast and PSP games are not copied, and save states are not carried over.

## Settings

Settings > General > SD card 2 for games is shown while a card is in the second slot.

| Value | Function |
| --- | --- |
| On | Games, saves, save states and screenshots are on SD card 2. |
| Off | The `GAMES` drive is used. The card can be removed. |

The setting is kept for each card. Settings, accounts and logs stay on the `GAMES` drive. BIOS files on SD card 2 are
used when its `Bios` folder contains them; otherwise the `GAMES` drive’s are used.

To remove the card while the device is on, set SD card 2 for games to Off first.

## Messages

| Message | Meaning |
| --- | --- |
| SD card 2 removed | The card was taken out. The games on the `GAMES` drive are shown. |
| Failed to read SD card 2 | The card cannot be read. Check that it uses the FAT32 or exFAT format. |
| SD card 2 is read-only | The card cannot be written to. Check it on a computer. |
| Restart to use SD card 2 | The card was inserted while the device was on. Restart the device to use it. |
| Checking card… | PaperPlane is repairing the card. Wait until this is complete. |
| Failed to copy save | The save from the other system could not be copied. With “(Not enough space)”, free some space on the card. |
| Can't move between cards | Files cannot move files from one card to the other. |
