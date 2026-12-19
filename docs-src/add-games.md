# Add games

Games are stored on the `GAMES` drive of the microSD card, in one folder for each system. PaperPlane does not include
games or BIOS files.

## Copy games from a computer

1. Power off the device and insert the card into your computer.
2. Open the drive named `GAMES`. It is created the first time PaperPlane starts.
3. Copy each game to the folder for its system.
4. Eject the card safely and return it to the device.

Games can also be copied over Wi-Fi. See [File transfer](file-transfer.md).

A system appears in the menu when its folder contains a game. Games can be organised in subfolders.

## Game folders

| System | Folder | Files |
| --- | --- | --- |
| Game Boy | `Roms/GB` | .gb .gbc .dmg .zip |
| Game Boy Color | `Roms/GBC` | .gbc .gb .dmg .zip |
| Game Boy Advance | `Roms/GBA` | .gba .bin .agb .zip |
| Super Game Boy | `Roms/SGB` | .gb .gbc .sgb .zip |
| NES | `Roms/NES` | .nes .fds .unf .unif .zip |
| Super Nintendo | `Roms/SNES` | .sfc .smc .swc .fig .bs .st .zip |
| Nintendo 64 | `Roms/N64` | .z64 .n64 .v64 .zip |
| Pokémon Mini | `Roms/PKM` | .min .zip |
| Master System | `Roms/SMS` | .sms .zip |
| Game Gear | `Roms/GG` | .gg .zip |
| SG-1000 | `Roms/SG1000` | .sg .sc .zip |
| Mega Drive / Genesis | `Roms/MD` | .md .gen .smd .bin .68k .sgd .zip |
| Mega-CD / Sega CD | `Roms/SEGACD` | .cue .chd .iso .m3u |
| 32X | `Roms/32X` | .32x .zip |
| Dreamcast | `Roms/DC` | .chd .cdi .gdi .cue .m3u |
| PlayStation | `Roms/PS` | .cue .chd .pbp .m3u .img .mdf .toc .cbn .iso .exe |
| PSP | `Roms/PSP` | .iso .cso .chd .pbp |
| PC Engine | `Roms/PCE` | .pce .cue .ccd .chd .toc .m3u .zip |
| Neo Geo Pocket | `Roms/NGP` | .ngp .zip |
| Neo Geo Pocket Color | `Roms/NGPC` | .ngc .ngpc .npc .ngp .zip |
| WonderSwan and WonderSwan Color | `Roms/WSC` | .wsc .ws .pc2 .zip |
| WonderSwan | `Roms/WS` | .ws .zip |
| Watara Supervision | `Roms/SUPA` | .sv .bin .zip |
| PICO-8 | `Roms/PICO8` | .p8 .png |
| Ports | `Roms/PORTS` | .sh |

Zipped games are supported but take slightly longer to open.

## Disc games

- Keep a `.cue` file and its `.bin` files in the same folder. The menu lists only the `.cue` file.
- Keep a Dreamcast `.gdi` file and its track files in the same folder.
- For a game with several discs, an `.m3u` file can list the discs. It is a text file with one disc file name on each
  line.

## BIOS files

Place BIOS files in the `Bios` folder. A folder named after the system, for example `Bios/PS`, is used instead when it
exists.

| System | Files | Required |
| --- | --- | --- |
| Mega-CD / Sega CD | `bios_CD_U.bin`, `bios_CD_E.bin` or `bios_CD_J.bin` | Yes |
| PC Engine | `syscard3.pce` | For CD games only |
| PlayStation | `scph1001.bin`, `scph5501.bin`, `scph7001.bin` and others | No |
| Dreamcast | `dc_boot.bin` and `dc_flash.bin`, in `Bios/DC/dc` | No |

Other systems do not require a BIOS file.

## Box art and video previews

Box art, labels and video previews are optional. Use the same file name as the game and place the files in the
`boxart`, `labels` and `video` folders inside the game’s folder.

For `Roms/GBA/Skyland.gba`:

- **Box art:** `Roms/GBA/boxart/Skyland.png`. PNG or JPEG, up to about 1000 × 1000 pixels. It appears beside the game
  list, or as the game’s cover in the Pixel and Cart themes.
- **Label:** `Roms/GBA/labels/Skyland.png`. PNG or JPEG. The Cart theme shows it on the game’s cartridge.
- **Video preview:** `Roms/GBA/video/Skyland.mp4`. MP4 with H.264 video and AAC audio, up to 480 × 360 pixels and 30
  frames per second. It plays when a game stays selected.

A video size of 320 × 240 pixels is recommended. The screensaver uses the same video previews.

The `.media` and `.videos` folders are also supported. They are used when `boxart` and `video` contain no file for the
game.

## Ratings and descriptions

In the Hangar and Art Book Next themes, the game list shows the release year, a rating and a description below the box
art. They are read from the file `gamelist.xml` in the system’s folder, for example `Roms/GBA/gamelist.xml`, in the
format that the Scraper and other scraping tools write.

The [Scraper](scraper.md) downloads box art, labels, video previews, ratings and descriptions over Wi-Fi.
