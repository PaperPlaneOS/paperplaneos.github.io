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

Folders with the names that ES-DE, knulli, muOS, NextUI and MinUI use are also read.

## Game folders

| System | Folder | Files |
| --- | --- | --- |
| Game Boy | `Roms/gb` | .gb .gbc .dmg .zip |
| Game Boy Color | `Roms/gbc` | .gbc .gb .dmg .zip |
| Game Boy Advance | `Roms/gba` | .gba .bin .agb .zip |
| Super Game Boy | `Roms/sgb` | .gb .gbc .sgb .zip |
| NES | `Roms/nes` | .nes .fds .unf .unif .zip |
| Super Nintendo | `Roms/snes` | .sfc .smc .swc .fig .bs .st .zip |
| Nintendo 64 | `Roms/n64` | .z64 .n64 .v64 .zip |
| Pokémon Mini | `Roms/pokemini` | .min .zip |
| Master System | `Roms/mastersystem` | .sms .zip |
| Game Gear | `Roms/gamegear` | .gg .zip |
| SG-1000 | `Roms/sg-1000` | .sg .sc .zip |
| Mega Drive / Genesis | `Roms/megadrive` | .md .gen .smd .bin .68k .sgd .zip |
| Mega-CD / Sega CD | `Roms/segacd` | .cue .chd .iso .m3u |
| 32X | `Roms/sega32x` | .32x .zip |
| Dreamcast | `Roms/dreamcast` | .chd .cdi .gdi .cue .m3u |
| PlayStation | `Roms/psx` | .cue .chd .pbp .m3u .img .mdf .toc .cbn .iso .exe |
| PSP | `Roms/psp` | .iso .cso .chd .pbp |
| PC Engine | `Roms/pcengine` | .pce .cue .ccd .chd .toc .m3u .zip |
| Amiga | `Roms/amiga` | .adf .adz .dms .ipf .fdi .hdf .hdz .lha .cue .ccd .chd .iso .mds .nrg .m3u .zip .7z |
| Nintendo DS | `Roms/nds` | .nds .zip |
| Arcade | `Roms/arcade` | .zip .7z |
| Neo Geo | `Roms/neogeo` | .zip .7z |
| Neo Geo Pocket | `Roms/ngp` | .ngp .zip |
| Neo Geo Pocket Color | `Roms/ngpc` | .ngc .ngpc .npc .ngp .zip |
| WonderSwan and WonderSwan Color | `Roms/wonderswancolor` | .wsc .ws .pc2 .zip |
| WonderSwan | `Roms/wonderswan` | .ws .zip |
| Watara Supervision | `Roms/supervision` | .sv .bin .zip |
| Atari 2600 | `Roms/atari2600` | .a26 .bin .zip |
| Atari Lynx | `Roms/atarilynx` | .lnx .zip |
| [PICO-8](pico-8.md) | `Roms/pico8` | .p8 .png |
| Ports | `Roms/ports` | .sh |

After an update from version 0.1.0, the earlier folders are renamed once. See [Update](update.md#folders-from-version-010).

Zipped games are supported but take slightly longer to open.

## Disc games

- Keep a `.cue` file and its `.bin` files in the same folder. The menu lists only the `.cue` file.
- Keep a Dreamcast `.gdi` file and its track files in the same folder.
- For a game with several discs or floppy disks, an `.m3u` file can list them. It is a text file with one file name on
  each line. The menu then shows the `.m3u` file and hides the files it names.

## Arcade and Neo Geo games

Arcade and Neo Geo games must be FinalBurn Neo 1.0.0.03 ROM sets. Keep each game zipped and do not rename it. The
menu shows each game by its full name and leaves out files that FinalBurn Neo does not recognise. Neo Geo games also
require the BIOS file `neogeo.zip`.

## BIOS files

Place BIOS files directly in the `Bios` folder, and the Amiga’s in `Bios/amiga`.

| System | Files | Required |
| --- | --- | --- |
| Mega-CD / Sega CD | `bios_CD_U.bin`, `bios_CD_E.bin` or `bios_CD_J.bin` | Yes |
| Neo Geo | `neogeo.zip` | Yes |
| NES | `disksys.rom` | For Famicom Disk System games (`.fds`) only |
| Amiga | Kickstart files. See [Amiga and Nintendo DS](amiga-and-nintendo-ds.md#kickstart-files). | Yes |
| PC Engine | `syscard3.pce` | For CD games only |
| PlayStation | `scph1001.bin`, `scph5501.bin`, `scph7001.bin` and others | No |
| Dreamcast | `dc_boot.bin` and `dc_flash.bin`, in `Bios` or `Bios/dc` | No |
| Atari Lynx | `lynxboot.img` | No |

Other systems do not require a BIOS file.

## Box art and video previews

Box art, labels and video previews are optional. Use the same file name as the game and place the files in the
`boxart`, `labels` and `video` folders inside the game’s folder.

For `Roms/gba/Skyland.gba`:

- **Box art:** `Roms/gba/boxart/Skyland.png`. PNG or JPEG, up to about 1000 × 1000 pixels. It appears beside the game
  list, or as the game’s cover in the Pixel and Cart themes.
- **Label:** `Roms/gba/labels/Skyland.png`. PNG or JPEG. The Cart theme shows it on the game’s cartridge.
- **Video preview:** `Roms/gba/video/Skyland.mp4`. MP4 with H.264 video and AAC audio, up to 480 × 360 pixels and 30
  frames per second. It plays when a game stays selected.

A video size of 320 × 240 pixels is recommended. The screensaver uses the same video previews.

The game list can also show a 3D box, screenshot, title screen or logo, from the `box3d`, `screenshots`, `titles` and
`logos` folders. Choose the picture in Settings > Appearance > Game picture.

### Pictures from other systems

Pictures and videos that other systems keep on the card are shown where PaperPlane’s own folders contain no file for the
game. They are never changed.

| Made by | Location |
| --- | --- |
| NextUI | `.media` and `.videos` in the system’s folder |
| knulli, ROCKNIX, ArkOS and dArkOS | `images` and `videos` in the system’s folder |
| spruceOS | `Imgs` in the system’s folder |
| ES-DE | `ES-DE/downloaded_media` or `downloaded_media` at the top of the card |

Pictures from muOS are not supported.

## Ratings and descriptions

In the Hangar and Art Book Next themes, the game list shows the release year, a rating and a description below the box
art. They are read from the file `gamelist.xml` in the system’s folder, for example `Roms/gba/gamelist.xml`, in the
format that the Scraper and other scraping tools write. ES-DE’s own files in `ES-DE/gamelists` are also read.

The game lists, Recent games and the Resuming screen show a game by its name in `gamelist.xml`, and the lists are sorted
by that name. Games without a name there keep their file names. Box art, labels, video previews, saves and states still
use the file name.

The [Scraper](scraper.md) downloads box art, labels, video previews, ratings and descriptions over Wi-Fi.
