# Inputs and hotkeys

Hotkeys are button combinations that control the emulator during a game. They are set in Settings > Hotkeys.

## The hotkey button

Every combination starts with the hotkey button. It is Menu on Anbernic models, and F on the A10 Mini V4 and the R36S.
Hold it, then press the second button.

## Default hotkeys

| Setting | Button | Function |
| --- | --- | --- |
| Hotkey button | Menu or F | The button held for every combination |
| Fast forward (hold) | R1 | Runs the game faster while held |
| Fast forward (toggle) | L1 | Switches fast forward on or off |
| Save state | L2 | Saves the game’s state to the current slot |
| Load state | R2 | Loads the state from the current slot |
| State slot - | Left | Selects the previous slot |
| State slot + | Right | Selects the next slot |
| Show FPS | Y | Shows or hides the frame rate |
| Screenshot | Not set | Saves a picture to the `Screenshots` folder |
| RetroArch menu | X | Opens the emulator’s menu |
| Quit game | Start | Returns to the PaperPlane menu |
| Switch game | Select | Pauses the game and opens Recent games. See [Saves and resume](saves-and-resume.md#during-a-game). |
| D-pad as stick | A | Uses the D-pad as the left analog stick |

D-pad as stick works in PlayStation, Nintendo 64, Dreamcast, PSP, Amiga and Nintendo DS games and in Ports. On a device without analog
sticks, it is on from the start in Nintendo 64 games. It switches off when the game is closed.

## Amiga and Nintendo DS

These systems use a mouse, a keyboard or a touch screen. See [Amiga and Nintendo DS](amiga-and-nintendo-ds.md) for
their controls.

## Change a hotkey

1. Open Settings and select the Hotkeys tab.
2. Select a function and press A.
3. Press the new button. Press B to cancel.

If the button is already in use, press A to swap the two functions. Press X to clear a hotkey. “Reset to defaults”
restores all hotkeys.

![The Hotkeys tab in Settings](../assets/screens/hotkeys.webp)

## PSP games

PSP games run by default in the Standalone PPSSPP emulator. They use the same hotkeys, with two differences: the
RetroArch menu hotkey opens PPSSPP’s own menu, and Show FPS is not available.

To run PSP games in RetroArch instead, choose PPSSPP (RetroArch) for PSP in Settings > General > Emulators.

## RetroArch settings

Press the hotkey button and X during a game to open RetroArch’s menu. Use it to change controls, video settings and
core options. Press the same combination again to return to the game. In RetroArch’s menu, A confirms and B goes back,
as in the PaperPlane menu.

To change settings for all games, open Settings > Apps > Open RetroArch.

Changes are kept only after they are saved. In RetroArch’s menu, choose Main Menu > Configuration File > Save Current
Configuration.

Settings > Apps > Reset RetroArch restores the default settings. It also removes saved overrides and button remaps.
Games and saves are not affected.

Games in RetroArch are shown with sharp pixels of equal size at every scale, also on a TV. A shader preset saved in
RetroArch’s menu replaces this. Ports and the Standalone PPSSPP emulator are not affected.

## Volume and brightness

The volume keys change the volume in the menu and in games. Hold the hotkey button and press the volume keys to change
the brightness. Both can also be set in Settings > General.

## Input test

Settings > Apps > Input test shows every button and analog stick on the device. Each button lights up while it is
pressed, and a dot shows the position of each stick. Hold B for one second to leave.

![The Input test screen with two analog sticks](../assets/screens/sticks.webp)
