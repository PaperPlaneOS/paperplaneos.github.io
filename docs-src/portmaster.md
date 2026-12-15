# PortMaster

[PortMaster](https://portmaster.games/) installs ports: games that run directly on Linux, without an emulator. It is
available on every supported device.

## Install PortMaster

1. Connect the device to [Wi-Fi](wi-fi.md).
2. Open Settings > Apps > Install PortMaster and press A.
3. Wait for the message “PortMaster installed”.

PaperPlane downloads the latest official release. The Install PortMaster setting is removed when the installation is
complete.

## Install a port

1. Open Ports on the main screen and start PortMaster.
2. Select a port and install it.
3. Close PortMaster. The port appears in the Ports list.

Some ports include all required files. Others need files from a copy of the game that you own. PortMaster shows the
requirements for each port.

![The Ports list with several games installed](../assets/screens/ports.webp)

## Play a port

Select a port and press A. To quit, hold the hotkey button (Menu, or F on the A10 Mini V4 and the R36S) and press Start.
Alternatively, hold Power for one second to return to the menu.

Ports differ from other games:

- They are not saved when they are closed. Use the port’s own save function before quitting.
- Most ports do not use the combinations in Settings > Hotkeys.
- A port closes when a TV is connected or disconnected.

## Install without Wi-Fi

1. Download `PortMaster.zip` from
   [PortMaster’s releases](https://github.com/PortsMaster/PortMaster-GUI/releases/latest) and unpack it.
2. Copy the `PortMaster` folder to `Roms/PORTS` on the `GAMES` drive.
3. Copy `PortMaster.sh` from inside that folder to `Roms/PORTS`.

## Files

- **Ports:** `Roms/PORTS`
- **Settings and saves:** `Saves/PORTS`, or the port’s own folder in `Roms/PORTS`
- **Logs:** `PaperPlane/logs/ports`, one file for each port

## Messages

| Message | Meaning |
| --- | --- |
| Install failed (No Wi-Fi) | The device is not connected to the internet. |
| Install failed (Download) | The download was interrupted or is damaged. Check the date and time, then try again. |
| Install failed (No space) | Free some space on the `GAMES` drive and try again. |
