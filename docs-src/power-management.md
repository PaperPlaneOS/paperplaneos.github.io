# Power management

The Power button puts the device to sleep or powers it off. Timers do the same when the device is not in use.
The settings on this page are in Settings > General > Power management, except the screensaver’s, which are in
Settings > General.

## Power button and lid

| Action | Result |
| --- | --- |
| Press Power | Sleep. Press it again to wake the device. |
| Close the lid | Sleep. Open the lid to wake the device. |
| Hold Power for one second | Power off |

A game continues from the same point after sleep. If the device is powered off during a game, the game resumes at the
next start. See [Saves and resume](saves-and-resume.md).

When a TV is connected, closing the lid has no effect.

### Confirm before powering off

Set Power button (hold) to “Ask first” to show a confirmation in the menu. It also offers a
restart. During a game, holding Power always powers off without asking.

### Tap to power

On Anbernic models, a short press of Power starts the device. To start it only after holding Power for one second,
set Tap to power to Off.

## Timers

The timers run in the menu when no button is pressed. They do not run during a game.

While the [Scraper](scraper.md) is downloading, the device does not go to sleep by itself. The screensaver and the
screen off delay still apply, and Power and the lid still put the device to sleep.

| Setting | Counted from | Options | Default |
| --- | --- | --- | --- |
| Screensaver delay | The last button press | Off, 1, 2, 5 or 10 minutes | 2 minutes |
| Screen off delay | The start of the screensaver | 30 seconds, 1, 2 or 5 minutes, Never | 5 minutes |
| Sleep delay | The screen turning off | Immediately, 1, 5 or 15 minutes | 1 minute |
| Power off delay | The start of sleep | Never, 5 minutes to 8 hours | 15 minutes |

Without the screensaver, Screen off delay is counted from the last button press. Sleep delay requires a Screen off
delay. Power off delay also applies when the device is put to sleep during a game.

When the screen is off, the first button press only turns it on.

## Screensaver

The screensaver plays the video previews of the games on the card, in random order. It does not start when the card
contains no video previews.

- Press A to play the game shown.
- Press any other button to return to the menu.

Screensaver sound is off by default and has three levels.

![The screensaver playing a game’s video preview](../assets/screens/saver.webp)

To add video previews, see [Add games](add-games.md).

## While charging

| Action | Anbernic models | A10 Mini V4 and R36S |
| --- | --- | --- |
| Press Power in the menu | Sleep | Screen off. The device sleeps when the charger is disconnected. |
| Press Power in a game | Sleep | No effect |
| Timers | Screensaver and screen off only | Screensaver and screen off only |

Anbernic models do not power off by themselves while the charger is connected.
