# Scraper

The Scraper downloads box art, cartridge labels and other pictures, video previews, ratings and descriptions for the games on the card
from ScreenScraper.fr. It requires Wi-Fi and a ScreenScraper account.

## Sign in

1. Create an account at [ScreenScraper.fr](https://www.screenscraper.fr/).
2. Connect the device to [Wi-Fi](wi-fi.md).
3. Open Settings > Apps > Scraper, select Account and press A.
4. Select Username, press A and enter it with the on-screen keyboard. Press Start when done, then do the same for
   Password.
5. Select Sign in and press A.

When the sign-in is complete, Account shows the username. With Account selected, the number of requests used today
and the daily limit of the account are shown below the list. To sign out, select Account and press X.

![The Scraper screen with the items to download](../assets/screens/scraper.webp)

## Choose what to download

| Setting | Function | Default |
| --- | --- | --- |
| Systems | All systems with games, or the selected ones | All |
| Box art | The front of the box | On |
| 3D box | The box, seen from an angle | Off |
| Screenshot | A picture of the game | Off |
| Title screen | The game’s title screen | Off |
| Logo | The game’s logo | Off |
| Cartridge label | The label of the cartridge or disc | On |
| Video | A short video preview, about 3 MB for each game | Off |
| Rating | The game’s rating | On |
| Synopsis | A description of the game | On |
| Overwrite | Off: only missing items are downloaded. On: existing items are replaced. | Off |
| Region | The region whose box art and names are preferred: Auto, USA, Europe, Japan or World | Auto |

To show these pictures beside the game list, choose one in Settings > Appearance > Game picture. See
[Menu and themes](menu-and-themes.md#game-picture).

To choose the systems, select Systems and press A. Press A to select or deselect a system, and X to select or deselect
all of them.

With Region set to Auto, the region in the game’s file name is used, for example “(Europe)”.

## Start scraping

Select Start and press A. The screen shows the progress, the name of the current game, and the number of games found, not
found and failed.

- Press B to leave the screen. Scraping continues in the background, and the number of games done is shown at the top
  of the screen. “Scraping done” is shown when it is complete.
- Press X and confirm with A to stop.
- Scraping pauses during games, during sleep and when the battery is below 15 %. It continues after the game, after the
  device wakes, and when the battery is at 20 % or the charger is connected.
- While scraping runs, the device does not go to sleep by itself. Power and the lid still put it to sleep. See
  [Power management](power-management.md).
- If scraping stops early or the device is powered off, Start becomes Resume. Resume continues with the remaining games.

## Where files are saved

Files are saved in the game’s folder on the `GAMES` drive, with the same name as the game. For
`Roms/gba/Skyland.gba`:

- **Box art:** `Roms/gba/boxart/Skyland.png`
- **3D box:** `Roms/gba/box3d/Skyland.png`
- **Screenshot:** `Roms/gba/screenshots/Skyland.png`
- **Title screen:** `Roms/gba/titles/Skyland.png`
- **Logo:** `Roms/gba/logos/Skyland.png`
- **Cartridge label:** `Roms/gba/labels/Skyland.png`
- **Video:** `Roms/gba/video/Skyland.mp4`
- **Ratings and descriptions:** `Roms/gba/gamelist.xml`

Information that other tools have written to `gamelist.xml` is kept. After scraping, the game lists show each game by
its scraped name. The files keep their names. See [Add games](add-games.md#box-art-and-video-previews).

## Messages

| Message | Meaning |
| --- | --- |
| Sign in first | Sign in to ScreenScraper before starting. |
| Wrong username or password | Select Account and sign in again. |
| Waiting for Wi-Fi | Wi-Fi is not connected. Scraping continues when it is connected. After 5 minutes it stops. |
| No connection | ScreenScraper cannot be reached. The Scraper tries again for 5 minutes, then stops. Select Resume to continue. |
| Clock not set | Set Settings > General > Time & language > Set time automatically to On. |
| ScreenScraper is busy | The site has too many requests. The Scraper tries again for 5 minutes, then stops. Select Resume to continue. |
| ScreenScraper is down | The site is not available. The Scraper tries again for 5 minutes, then stops. Select Resume to continue. |
| Daily limit reached | The account has used all its requests for today. Scraping stops. Select Resume after midnight, Paris time. |
| Paused (low battery) | Connect the charger. Scraping continues at 20 % or on the charger. |
| Not enough space | Less than 256 MB is free on the card that holds the games. Free some space, then select Resume. |
| Card not ready | The Scraper could not use the card. Restart the device. |
| Update PaperPlane | ScreenScraper no longer accepts this version. [Update](update.md) PaperPlane. |
| Scraper unavailable | ScreenScraper does not accept requests from this version of PaperPlane. |

The downloaded information comes from the ScreenScraper community and stays on the card. Game descriptions are
licensed under CC BY-NC-SA 4.0. Box art and other pictures remain the property of their owners.
