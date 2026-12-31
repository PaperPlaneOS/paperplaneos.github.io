# PICO-8

PICO-8 games work without any setup: place them in `Roms/pico8`, and they run in the fake-08 emulator. If you own PICO-8,
you can install it to play them in the original program and to use Splore, its browser for finding new games.

PICO-8 is sold by [Lexaloffle](https://www.lexaloffle.com/pico-8.php). PaperPlane does not include or download it.

## Install PICO-8

1. Download the Raspberry Pi version of PICO-8 from your Lexaloffle account.
2. Copy the `.zip` file to `Roms/pico8`. Do not unpack it.
3. Open Settings > Apps > Install PICO-8 and press A.

When “PICO-8 installed” is shown, all PICO-8 games run in PICO-8.

## Use Splore

Open PICO-8 in the menu. Splore is the first entry in the list. Finding and downloading games requires
[Wi-Fi](wi-fi.md).

## Differences from other systems

- Games start from the beginning. PICO-8 has no save states, and its games are not shown in Recent games.
- The Quit game hotkey returns to the menu: hold Menu, or F on the A10 Mini V4 and the R36S, and press Start.
- Saves, settings and games downloaded with Splore are in `Saves/pico8/pico-8`.

## Messages

| Message | Meaning |
| --- | --- |
| Zip file not found | `Roms/pico8` contains no `.zip` file. |
| Install failed (No zip file) | `Roms/pico8` contains no `.zip` file. |
| Install failed (Wrong zip file) | The file is damaged, or it is not the Raspberry Pi version. |
| Install failed (No space) | Free some space on the card that holds the games. |

## Return to fake-08

Delete the files `pico8_64` and `pico8.dat` from `Roms/pico8`. The games then run in fake-08 again.
