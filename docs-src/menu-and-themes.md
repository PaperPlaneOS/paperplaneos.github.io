# Menu and themes

PaperPlane starts in its own menu, which lists the systems and games on the card. Its appearance is set in Settings >
Appearance.

## Navigate the menu

| Button | Function |
| --- | --- |
| D-pad | Move the selection |
| A | Open a system, or play a game |
| B | Go back |
| Y | Start a game from its beginning |
| X | Search all games |
| L1 / R1 | Previous or next page |
| L2 / R2 | Previous or next letter |
| Start | Open Settings |
| Menu or F | Open Recent games |
| Volume keys | Change the volume |
| Menu or F with the volume keys | Change the brightness |

The hotkey button is Menu on Anbernic models, and F on the A10 Mini V4 and the R36S.

In the Art Book Next, Pixel and Cart themes, Left, Right, L1 and R1 move between systems. In other game lists, Left and
Right open the previous or next system. In the Pixel and Cart game lists, Left and Right move between games, and Up,
Down, L1 and R1 move by a page.

## Search

Press X on the main screen or in a game list to find games in every system.

1. Type part of a name with the on-screen keyboard. The games found are shown as you type.
2. Press Start to move to the games found.
3. Press A to play the selected game, or Y to start it from its beginning.

Capital letters, accents and punctuation do not matter: “pokemon” finds Pokémon, and “megaman” finds Mega Man. Numbers
also find Roman numerals. Add a system’s short name to search only that system, for example “tetris gb”.

To use Select instead of X, or to switch search off, change Settings > Hotkeys > Search games.

![The Search screen with the letter s typed and the games found](../assets/screens/search.webp)

## Settings

Press Start to open Settings. L1 and R1 switch between the tabs. Left and Right change the selected setting, and A opens
a list of its options. On Theme, A opens the theme picker. Settings shows only the options that the device supports.

| Tab | Contents |
| --- | --- |
| General | Volume, brightness, Time & language, Power management, button sounds, screensaver, resume, Recent games, Single system mode, Emulators, 2nd SD card, diagnostic logs, updates |
| Appearance | Theme, game list, colours, font, text size, game picture, video previews |
| Network | Wi-Fi, Bluetooth, SSH, Tailscale, Syncthing |
| Hotkeys | The search button, and button combinations used in games |
| Apps | Files, File transfer, Scraper, RetroAchievements, PortMaster, [PICO-8](pico-8.md), RetroArch, Input test |

Time & language, Power management and Emulators open a page of their own. Press A to open it, and B to go back.

## Themes

The theme sets the appearance of the menu: the main screen, the game lists, and the colours, fonts and backgrounds of
every screen. Change it in Settings > Appearance > Theme. To create a theme, see [Make a theme](make-a-theme.md).

| Theme | Main screen | Game lists |
| --- | --- | --- |
| Hangar - List | The systems as a list | Names, with box art beside them |
| Hangar - Grid | The systems as a grid of icons | Names, with box art beside them |
| Art Book Next | A carousel with artwork for each system | Names, with box art beside them |
| Pixel | A row of pixel-art icons | A row of covers |
| Cart | A row of cartridges | The games’ cartridges, with their labels |

In the Hangar and Art Book Next themes, the game list also shows the release year, a rating and a description when
they are available. See [Add games](add-games.md#ratings-and-descriptions).

![The systems as a grid of icons in the Hangar Grid theme](../assets/screens/home-sand.webp)
![The Game Boy Advance artwork in the Art Book Next theme](../assets/screens/theme.webp)
{: .pair }

![The systems as a row of cartridges in the Cart theme](../assets/screens/theme-cart.webp)
![The systems as a row of pixel-art icons in the Pixel theme](../assets/screens/theme-pixel.webp)
{: .pair }

### Game list

In the Cart theme, Settings > Appearance > Game list chooses how game lists are shown:

- **Flip:** the selected cartridge faces the front, and the others are stacked on both sides. This is the default.
- **Shelf:** the cartridges stand in a row.

Choosing a theme returns Game list to that theme’s default.

### Labels and box art

Cart shows the label of each game, or its box art when there is no label. When Cart is selected in Settings >
Appearance > Theme, the menu shows “This theme works best with labels. Use the Scraper to download them.” Press A or B
to close the message. The [Scraper](scraper.md) downloads labels and box art.

## Appearance settings

| Setting | Options | Default |
| --- | --- | --- |
| Theme | Hangar - List, Hangar - Grid, Art Book Next, Pixel, Cart | Chosen at the first start |
| Game list | Shelf, Flip. Shown for the Cart theme only. | Flip |
| Background | Theme, Charcoal, Black, Slate, White, Beige, Sand | Theme |
| Accent colour | Theme, Blue, Teal, Green, Amber, Rose, Violet | Theme |
| Font | Theme, Classic, Rounded, Recursive, Ubuntu, Departure | Theme |
| Text size | Normal, Large | Normal |
| Game picture | The picture shown beside a game list. See [Game picture](#game-picture). | Box art |
| Show preview video | On, Off | On |
| Play preview audio | On, Off | On |
| Preview video delay | 0.5, 0.8, 1, 2, 3, 5 or 10 seconds | 0.8 seconds |
| Show menu controls | On, Off | On |

With Theme, Background, Accent colour and Font use the theme’s own colours and font. For Hangar, these are Charcoal,
Green and Ubuntu. Another value applies to every screen, and the theme’s background pictures are then not shown. The
Art Book Next carousel always keeps its own colours and fonts. Choosing a theme sets these three settings back to
Theme.

With Show menu controls set to Off, the button hints at the bottom of the screen are hidden, except in Recent games and
Input test.

![The Appearance settings with the Sand background](../assets/screens/look-2.webp)

### Game picture

| Option | Shows |
| --- | --- |
| Box art, 3D box, Screenshot, Title screen, Logo | That picture |
| Mix, screenshot | The screenshot, with the 3D box and the logo over it |
| Mix, title screen | The title screen, with the 3D box over it |
| Screenshot and logo | The screenshot, with the logo over it |

A game without the chosen picture shows none. The [Scraper](scraper.md) can download all of these pictures.

Game picture and Preview video delay are not shown for the Cart and Pixel themes, which choose their own pictures.

## Single system mode

Single system mode starts the menu in the game list of one system, without the main screen. Set Settings > General >
Single system mode to a system, or to Off to show every system. The first start also asks for it, after the theme. A
change applies when Settings is closed.

In Single system mode:

- B does not leave the system’s game list. Start opens Settings.
- The hotkey button opens Recent games with this system’s games only.
- The screensaver plays only this system’s video previews.

If the system has no games yet, its game list shows “No games yet.”

## Language

Change the language in Settings > General > Time & language > Language. The menu is available in English, Español, Português and 简体中文.
Names of games, files and systems are not translated.

## Clock

| Setting in General > Time & language | Options |
| --- | --- |
| Clock | 24-hour, 12-hour, Off |
| Time zone | The local time zone, including daylight saving time |
| Set time automatically | Sets the time over Wi-Fi |

## Button sounds

Button sounds are on by default. Switch them off in Settings > General > Button sounds.
