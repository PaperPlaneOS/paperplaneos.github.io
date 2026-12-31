# Saves and resume

PaperPlane saves a game when it is closed, and continues it from the same point the next time it is opened.

## Continue a game

When a game is closed, PaperPlane stores its exact state. In the game list:

- Press A to continue from that point. A game without a stored state starts normally.
- Press Y to start the game from its beginning. In-game saves are kept.

Ports do not support this feature. They keep their own saves. It is also not available in
[PICO-8’s own program](pico-8.md) and in [RetroAchievements](retroachievements.md) Hardcore mode, which does not allow save states.

## Recent games

Recent games shows the last 20 games played, with a picture of where each one was left. Press the hotkey button (Menu,
or F on the A10 Mini V4 and the R36S) on the main screen or in a game list.

| Button | Function |
| --- | --- |
| Left / Right | Select a game |
| A | Resume the game |
| Y | Restart the game from its beginning |
| X | Remove the game from the list. Its saves are kept. |
| B | Go back |

In Single system mode, Recent games shows only the games of the chosen system. See
[Menu and themes](menu-and-themes.md#single-system-mode).

![Recent games with a picture of the selected game](../assets/screens/switcher.webp)

### During a game

Hold the hotkey button and press Select during a game to pause it and open Recent games over it, with the current
game first.

- Press A or B to continue the game.
- Select another game and press A to save and quit the current game, then start the selected one. Press Y to start
  it from its beginning.

If the current game cannot be saved, for example in RetroAchievements Hardcore mode, the menu asks “Quit this game?”
with “Unsaved progress will be lost.” Press A to quit the game, or B to stay in it.

This is not available in Ports or in RetroArch’s menu. The buttons are set in Settings > Hotkeys > Switch game. See
[Inputs and hotkeys](inputs-and-hotkeys.md).

To disable Recent games, set Settings > General > Recent games to Off. Games continue to be saved when they are
closed.

## Resume after power-off

Hold Power for one second during a game to save it and power off. At the next start, the device returns directly to the
game. This also applies when the device powers off by itself while asleep.

![The Resuming screen shown over the last picture of the game](../assets/screens/resume.webp)

To start in the menu instead, set Settings > General > Resume game to Off. In-game saves are still written.

## Save states

Save states can also be created at any point in a game. Each game has several slots. Hold the hotkey button and press:

| Button | Function |
| --- | --- |
| L2 | Save state |
| R2 | Load state |
| Left / Right | Previous or next slot |

These buttons can be changed. See [Inputs and hotkeys](inputs-and-hotkeys.md).

Save states created here are separate from the state stored when a game is closed.

!!! note
    In-game saves are the most reliable format. A save state may stop working after the emulator is updated.

## Where saves are stored

All saves are on the `GAMES` drive, in one folder for each system. Save states also have a folder for each emulator,
because they work only in the emulator that created them.

| Content | Folder | Example |
| --- | --- | --- |
| In-game saves | `Saves` | `Saves/gba` |
| Save states | `States` | `States/gba/mGBA` |
| Screenshots | `Screenshots` | |

Ports store their data in `Saves/ports` or in their own folder.

When [SD card 2](sd-card-2.md) is used for games, these folders are on that card.

## Back up saves

Copy the `Saves` and `States` folders to a computer. Always make a copy before writing a new image to the card, because
this erases it.
