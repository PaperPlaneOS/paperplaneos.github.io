# Amiga and Nintendo DS

The Amiga was played with a joystick, a mouse and a keyboard, and the Nintendo DS has two screens and a stylus. This
page describes how the device’s buttons replace them.

The hotkey button is Menu on Anbernic models, and F on the A10 Mini V4 and the R36S.

## Amiga controls

| Button | Function |
| --- | --- |
| D-pad | Joystick |
| B | Fire |
| A | Second fire button |
| Left or right stick | Mouse |
| L2 | Left mouse button |
| R2 | Right mouse button |
| Select | Opens or closes the on-screen keyboard |
| Start | Return key |
| Y | Space key |
| X | Left Alt key |
| L1 | Esc key |
| R1 | F1 key |

In CD32 games, X, Y, L1, R1 and Start are the buttons of the CD32 controller instead.

### If a game does not respond

Amiga games do not all start the same way. At the title screen, try these in order:

1. Press B. Most action games start with the fire button.
2. Move the mouse and press L2. Many strategy and adventure games use only the mouse.
3. Press Y (Space), Start (Return) or R1 (F1).

Many action games use Up on the D-pad to jump.

### Mouse without an analog stick

Hold the hotkey button and press A. The D-pad now moves the mouse. Press the same combination again to return to the
joystick. The setting is called D-pad as stick in Settings > Hotkeys.

### On-screen keyboard

1. Press Select to open the keyboard.
2. Choose a key with the D-pad and press B to type it.
3. Press Select to close the keyboard.

While the keyboard is open, the D-pad does not control the game.

## Amiga games

### Kickstart files

The Amiga requires Kickstart files, which PaperPlane does not include. Place them in `Bios/amiga` with exactly these
names:

| Games | Files |
| --- | --- |
| Floppy disk games | `kick34005.A500` |
| Amiga 1200, hard disk (`.hdf`) and WHDLoad (`.lha`) games | `kick40068.A1200` |
| CD32 games | `kick40060.CD32` and `kick40060.CD32.ext` |
| CDTV games | `kick34005.CDTV` and `kick34005.A500` |

Many WHDLoad games also require `kick34005.A500`. Games in the `.ipf` format require the file `capsimg.so` in the
PUAE 2021 emulator.

Copy the files themselves. Shortcuts and links do not work on the card. The message “Kickstart ROM invalid” means that
the file is not a complete, unmodified Kickstart file.

### Games with several disks

The easiest way is to put all disks of a game in one `.zip` file. The menu shows it as one game. An `.m3u` file that
lists the disks also works, and the menu then hides the disks it names. See [Add games](add-games.md#disc-games).

When a game asks for the next disk:

1. Hold the hotkey button and press X to open RetroArch’s menu.
2. Open Disc Control and choose Eject Disc.
3. Set Current Disc Index to the next disk and choose Insert Disc.

WHDLoad games (`.lha`) do not need disk changes.

### Amiga models

Floppy disk games start on an Amiga 500, hard disk and WHDLoad games on an Amiga 1200, and CD games on a CD32. Place
floppy disk games that require an Amiga 1200, often marked AGA, in `Roms/amiga/amiga1200`. They appear in the same
list.

### Saves

Changes that a game makes to its floppy disks are kept in `Saves/amiga`. The files in `Roms` do not change. Hard disk
images (`.hdf`) are changed directly. Disk changes made in one Amiga emulator are not available in the other.

## Nintendo DS controls

The Nintendo DS buttons are the buttons with the same names. The other controls are:

| Button | Function |
| --- | --- |
| L2 | Swaps the two screens |
| L2, held | Changes the layout of the screens |
| Left or right stick | Moves the pointer on the touch screen |
| R2 | Touches the screen at the pointer |

The pointer appears when it is moved and disappears after a moment. On a device without an analog stick, hold the
hotkey button and press A, and the D-pad moves the pointer. Use the same combination to switch back.

The layouts are one large and one small screen, two screens above each other, two screens side by side, and a single
screen. The last layout used is kept.

No BIOS file is required.

## Choose an emulator

Some systems have more than one emulator. If a game runs slowly or does not work, try another one in Settings >
General > Emulators.

| System | Default | Others |
| --- | --- | --- |
| Game Boy Advance | mGBA | gpSP, arqGBA |
| Super Nintendo | Snes9x | Supafaust, arqSNES |
| Nintendo 64 | ParaLLEl N64 | Mupen64Plus-Next |
| PSP | PPSSPP | PPSSPP (RetroArch) |
| Amiga | PUAE 2021 | arqM68K |
| Nintendo DS | DSperate | arqNDS |

In-game saves work in every emulator of a system, except disk changes on the Amiga. Save states work only in the
emulator that created them.
