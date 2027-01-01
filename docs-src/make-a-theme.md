# Make a theme

A theme sets how the menu looks: its colours, fonts and backgrounds, the main screen and the game lists. A theme is a
folder with a text file, `theme.txt`, and the pictures and fonts it names. No programming is needed.

## What a theme can change

| Part | What a theme sets |
| --- | --- |
| Colours | The background, text, accent and the other colours of every screen |
| Fonts | The menu’s font, and fonts of its own for titles and moved text |
| Backgrounds | A picture for every screen, and a picture for each system |
| Main screen | A list, a grid, a row of icons, or artwork for each system |
| Game lists | Names with box art, or a row of covers, optionally in frames such as cartridges |
| Text | Where the system name, the game count, the clock, the battery and the game’s position appear |
| Motion | How the selection moves, and how a game starts and returns |

A theme cannot change what the lists show, what the buttons do, the layout of Settings or the sounds. On a TV, the
menu always uses its built-in look.

## Start from the theme kit

The [theme kit](https://github.com/PaperPlaneOS/paperplane-menu/tree/main/kit) is part of the menu’s source code on
GitHub.

| Item | Content |
| --- | --- |
| [Starter theme](https://github.com/PaperPlaneOS/paperplane-menu/tree/main/kit/starter) | A small theme with every line of its `theme.txt` explained. Copy it to begin a new theme. |
| [Example theme](https://github.com/PaperPlaneOS/paperplane-menu/tree/main/kit/examples/full) | A fuller theme: a background for each system, a font of its own, and covers in frames |
| [List of keys](https://github.com/PaperPlaneOS/paperplane-menu/blob/main/kit/theme-keys.md) | Every setting of `theme.txt`, with its values and default, the systems and the limits |
| [Theme spec](https://github.com/PaperPlaneOS/paperplane-menu/blob/main/kit/theme-spec.md) | The whole format in one file, for use with an AI assistant |

The starter theme, the example theme and the theme spec can be copied into a theme under any licence. The example
theme’s font has its own licence.

To make a theme with an AI assistant, give it the theme spec, your pictures and a description of the theme. Check the
result with the [preview tool](#preview-a-theme), and give the assistant the report if anything needs to be fixed.

## The theme folder

```
my-theme/
  theme.txt
  LICENSE.txt
  art/
  fonts/
```

- The folder’s name is the theme’s ID: 1 to 32 characters from `a`-`z`, `0`-`9` and `-`. It cannot be the ID of a
  built-in theme, such as `cart` or `pixel`.
- `theme.txt` is the only file that is required. It names every other file, with paths relative to the folder, such
  as `art/background.png`.
- Write each file name exactly as it is, with the same upper and lower case letters.
- Pictures are PNG or JPEG files. Fonts are TrueType or OpenType files.

## Write theme.txt

`theme.txt` has one setting on each line, in the form `key = value`. A line that starts with `#` is a comment. This is
a complete theme:

```
format = 2
theme.name = Mint
theme.author = Your Name
theme.licence = CC0-1.0
colour.background = 0f1f1a
colour.text = e6f2ee
colour.accent = 1f7a5c
colour.line = 6f8a80
```

| Value | Form | Example |
| --- | --- | --- |
| Colour | Six hexadecimal digits, without `#` | `1f7a5c` |
| Length | A share of the screen, or pixels | `0.5`, `52px` |
| Position | Two lengths: across, then down | `0.06 0.10` |
| Opacity | 0 to 1 | `0.35` |
| Switch | `on` or `off` | `on` |

Every key is optional, and a key that is left out keeps the menu’s own value. A key that is not known, or a value that
is not valid, is ignored. The report of the [preview tool](#preview-a-theme) names it with its line number.

This page explains the main keys. The
[list of keys](https://github.com/PaperPlaneOS/paperplane-menu/blob/main/kit/theme-keys.md) has all of them.

## The main screen

`view.home` selects one of four views:

| View | Value | Look | Pictures to supply |
| --- | --- | --- | --- |
| List | `list@1` | The systems as a list | None |
| Grid | `grid@1` | The systems as a grid of icons | None |
| Row | `row@1` | A row of icons under the selected system’s name | An icon for each system |
| Artwork | `artwork@1` | A slanted stripe of artwork for each system | Artwork and a logo for each system |

<div class="pair">
<figure><img src="../assets/screens/view-list.webp" alt="The systems as a list of names"><figcaption>List, in Hangar - List</figcaption></figure>
<figure><img src="../assets/screens/view-grid.webp" alt="The systems as a grid of icons"><figcaption>Grid, in Hangar - Grid</figcaption></figure>
<figure><img src="../assets/screens/view-row.webp" alt="A row of pixel-art consoles under the name Game Boy Advance"><figcaption>Row, in Pixel</figcaption></figure>
<figure><img src="../assets/screens/view-artwork.webp" alt="Slanted stripes of artwork with the Game Boy Advance logo over them"><figcaption>Artwork, in Art Book Next</figcaption></figure>
</div>

The row view uses an icon for each system, and the artwork view a picture and a logo:

```
view.home = row@1
icon.GBA = art/icons/gba.png
icon._default = art/icons/default.png
icon._settings = art/icons/settings.png
```

`GBA` is the system’s key. `_default` stands for every system without a picture of its own, and `_settings` for the
Settings entry. The artwork view uses `home.art` and `home.logo` in the same way. The
[list of systems](https://github.com/PaperPlaneOS/paperplane-menu/blob/main/kit/theme-keys.md#systems) gives every
system’s key.

## Game lists

`view.games` selects one of two views:

| View | Value | Look |
| --- | --- | --- |
| List with preview | `list-preview@1` | Names on the left. On the right, the selected game’s picture, release year, rating and description. |
| Shelf | `shelf@1` | A row of covers, the selected one in the middle |

A theme with the Shelf can also offer Flip, with `shelf.flip = on`: the selected cover faces the front, and the others
are stacked on both sides. The user then chooses between Shelf and Flip in Settings > Appearance > Game list.
`shelf.flip = default` makes Flip the first choice.

<div class="pair">
<figure><img src="../assets/screens/view-preview.webp" alt="Game names beside the cover, year, rating and description of Skyland"><figcaption>List with preview, in Hangar - List</figcaption></figure>
<figure><img src="../assets/screens/view-shelf.webp" alt="A row of covers, with Skyland in the middle"><figcaption>Shelf without frames, in Pixel</figcaption></figure>
<figure><img src="../assets/screens/view-frames.webp" alt="A row of cartridges, with Skyland in the middle"><figcaption>Shelf with frames, in Cart</figcaption></figure>
<figure><img src="../assets/screens/view-flip.webp" alt="The Skyland cartridge facing the front between two stacks of cartridges"><figcaption>Flip, in Cart</figcaption></figure>
</div>

### List with preview

A theme can move or hide the picture, the rating and the description, and change the colours of the year, the rating
and the description. The release year is shown beside the rating and can be hidden. This places the picture in the
lower half of the preview and hides the rest:

```
games.art.box = 0 0.5 1 0.5
games.year.visible = off
games.rating.visible = off
games.synopsis.visible = off
```

`box` is a position and a size, as shares of the space to the right of the names: across, down, width and height.

### Covers

`shelf.cover.source` sets which picture of a game is its cover: `label` (a scan of the cartridge’s label), `boxart` or
`screenshot`. With more than one, the first that the game has is used. A game without a cover shows its name.

`theme.uses = labels` or `theme.uses = boxart` names the pictures the theme works best with. When the theme is selected,
the menu says so and refers to the [Scraper](scraper.md).

### Frames

A frame is a picture drawn around the cover, such as a cartridge, with a window for the cover:

```
view.games = shelf@1
shelf.cover.source = label, boxart
shelf.frame.w = 0.5
shelf.frame.h = 0.5
frame._default.picture = art/frames/cart.png
frame._default.cover = 28 56 184 208
frame.GBA.picture = art/frames/gba.png
frame.GBA.cover = 24 40 192 104
```

`cover` is the window’s position and size in the frame picture, in pixels: across, down, width and height.
`shelf.frame.w` and `shelf.frame.h` are the largest width and height of the selected frame on the screen. For covers
without frames, as in Pixel, use `shelf.cover.fit = natural`, which keeps each cover’s shape.

| Key | Use |
| --- | --- |
| `frame.GBA.mask` | A window that is not a rectangle, such as an arched label or a disc |
| `frame.GBA.overlay` | A picture drawn over the cover, such as a reflection |
| `frame.GBA.tint` | A colour for a grey frame picture |
| `frame.GBA.label` | The picture for a game without a cover, under its name |
| `frame.GBA.flip.depth` | The frame’s thickness in Flip |
| `frame.ARCADE.flip.profile` | A frame that is not flat in Flip, such as an arcade cabinet |

### Start and return

| Key | Values |
| --- | --- |
| `shelf.launch` | `fade`; `insert`: the cartridge slides into a slot; `zoom`: the cover fills the screen |
| `shelf.return` | `none`; `eject`: the cartridge rises out of the slot after a game |
| `shelf.open` | `none`; `zoom`: the icon on the main screen grows into the Shelf’s cartridge. For the row view. |

The pictures of the slot are `shelf.slot.back`, behind the cartridge, and `shelf.slot.front`, in front of it.

## Colours

The theme’s colours are named by what they are used for:

| Key | Used for |
| --- | --- |
| `colour.background` | The background of every screen |
| `colour.panel` | Title bar, footer, panes and dialogs |
| `colour.text` | Names and titles |
| `colour.text_dim` | Secondary text: counts, the clock, values |
| `colour.accent` | The selected row and the line under the title bar |
| `colour.line` | Scroll bars and rules |
| `colour.hint_key` | Button names in the hints |

Set at least `background`, `text` and `accent`. A colour that is not set is worked out from the others.

A theme whose text is hard to read cannot be used. Text needs a contrast of at least 4.5:1 with the background and panel
colours, and with at least 98% of each background picture.

## Backgrounds

| Key | Picture |
| --- | --- |
| `background.picture` | One picture under every screen |
| `background.tile` | A small picture repeated across the screen |
| `background.picture.GBA` | The Game Boy Advance’s own picture |
| `background.system` | A picture for every system, from a pattern |
| `background.dim` | Mixes the pictures towards the background colour. 0.3 to 0.5 makes most busy pictures readable. |

A system’s picture is shown on its game lists, and on the main screen while the system is selected. A pattern names
every system’s picture at once:

```
background.system = art/bg/${system.theme}.png
```

`${system.theme}` becomes each system’s ES-DE name, such as `gba` or `megadrive`, and `${system}` becomes its key, such
as `GBA`. Pictures made for ES-DE themes can therefore keep their file names.

When Settings > Appearance > Background is not set to Theme, the menu shows that colour and no theme pictures.

## Fonts

`font.body` selects one of the menu’s own fonts for lists and Settings: `classic`, `rounded`, `recursive`, `ubuntu` or
`departure`.

A theme can add fonts of its own for the title bar and for moved text. Each has a name, here `title`, and needs a size:

```
face.title.file = fonts/Title.ttf
font.title_bar.face = title
font.title_bar.size = 0.065
font.title_bar.size_large = 0.08
```

These fonts draw the characters of English and other Western European languages. For pixel fonts, `face.title.grid`
keeps every pixel sharp.

## Move text

A theme can move, align, resize, recolour or hide these texts:

| Text | Key |
| --- | --- |
| System name and game count (row view) | `home.name`, `home.count` |
| Name and count line (artwork view) | `home.info` |
| Button help (row and artwork views) | `home.help` |
| Clock and battery on the main screen | `home.clock`, `home.status` |
| The selected game’s name and position | `games.name`, `games.place` |
| Clock and battery on game lists | `games.clock`, `games.status` |

`pos` sets where the text goes, and `origin` which point of the text that is: `0 0` is its top left corner, `1 1` its
bottom right corner. This places the game’s position, such as “4/7”, in the bottom right corner of the Shelf, just above
the footer:

```
games.place.pos = 0.97 1
games.place.origin = 1 1
games.place.area = content
```

With `area = content`, the position is measured between the title bar and the footer, so the text stays clear of them at
both text sizes.

The row and artwork views and the Shelf have room for moved text. In the other views, the lists fill the screen.

## Screen sizes

The menu converts a theme for the screen it runs on. A theme should work at every screen size:

| Size | Shape | Devices |
| --- | --- | --- |
| 640 × 480 | 4:3 | R36S, RG28XX, RG35XX and RG40XX models |
| 720 × 480 | 3:2 | RG SP, RG34XX, RG34XX SP |
| 720 × 540 | 4:3 | A10 Mini V4 |
| 720 × 720 | 1:1 | RG CubeXX, R36 Plus |
| 1024 × 768 | 4:3 | R36H Pro Max |

Lengths given as a share of the screen suit every size. To set a value for one size only, put it in a section for that
size, after the other keys:

```
[size 720x720]
home.name.pos = 0.06 0.16
```

Pictures are scaled to cover the screen. A 4:3 background loses its top and bottom on a 3:2 screen, and its sides on a
square screen. To avoid this, give that size a background of its own in its section.

A picture file can be up to 4096 × 4096 pixels and 16 MB, and the theme’s files up to 64 MB together.

## Preview a theme

The preview tool shows a theme’s screens on a Mac or Linux computer, as the device draws them, and lists every problem.
It needs Python 3, make and a C compiler. On macOS, install the compiler with `xcode-select --install`. On Debian or
Ubuntu, install `build-essential`. To show box art in the preview, also install the
[ffmpeg libraries](https://github.com/PaperPlaneOS/paperplane-menu/tree/main/kit#requirements).

1. Download the menu’s source code, which contains the kit:

        git clone https://github.com/PaperPlaneOS/paperplane-menu.git
        cd paperplane-menu

2. Run the preview tool with the theme’s folder, here the starter theme. The first run takes a few minutes.

        python3 tools/theme_preview.py kit/starter

3. Open `out/preview/starter/index.html` in a browser.

| Option | Effect |
| --- | --- |
| `--watch` | Runs again when a file of the theme changes. The open page reloads itself. |
| `--size 720x480` | Shows only this screen size |
| `--all-sizes` | Adds the larger sizes, such as 1024 × 768 |

A theme is ready when the report shows no warnings and every size is built.

## Install a theme

1. Copy the theme’s folder to `GAMES/PaperPlane/themes/` on the card.
2. Select it in Settings > Appearance > Theme. The menu shows “Preparing theme” while it converts the theme for the
   screen.

After the theme’s files change on the card, the menu converts the theme again after the next start.

If the theme cannot be used, the menu keeps its built-in look, and the hint at the bottom of Settings shows the reason
while the Theme row is selected:

| Message | Cause |
| --- | --- |
| Can’t open theme (Update PaperPlane) | The theme needs a newer version of PaperPlane |
| Can’t open theme (Low contrast) | A colour is hard to read on its background |
| Can’t open theme (Doesn’t fit screen) | Text does not fit on this screen, or overlaps other text |
| Can’t open theme (Too large) | A file or the theme is over its size limit |
| Can’t open theme (Read error) | `theme.txt` could not be read |
| Can’t open theme (Damaged file) | A picture or font could not be read |
| Can’t open theme | Another problem |

The file `errors.txt` in the theme’s folder lists each problem, with the line of `theme.txt` it is on.

## Licences and sharing

| Key | Content |
| --- | --- |
| `theme.author` | The author’s name |
| `theme.licence` | The licence, as an SPDX name such as `CC-BY-4.0` or `CC0-1.0 AND OFL-1.1` |
| `theme.licence_file` | The licence text in the folder, such as `LICENSE.txt` |
| `theme.credits.1` | A credit for a font, a picture or the theme it is based on. Number further credits 2, 3 and so on. |
| `theme.noncommercial` | `on` if the theme may not be used commercially |

Use only pictures and fonts that you made or that you are allowed to share. Logos, box art, screenshots and photos of
products usually belong to others.

To share a theme, share its folder, for example as a zip file.
