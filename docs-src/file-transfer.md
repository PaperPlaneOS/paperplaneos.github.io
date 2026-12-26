# File transfer

File transfer copies files to and from the `GAMES` drive over Wi-Fi, without removing the card. It works with any web
browser on a computer or phone.

## Start File transfer

1. Connect the device to [Wi-Fi](wi-fi.md). The computer or phone must be on the same network.
2. Open Settings > Apps > File transfer.
3. Scan the QR code with a phone, or enter the address shown on the screen in a web browser.
4. If asked, enter the username and password shown on the screen.

The QR code signs in without a password. A new password is created each time File transfer is opened.

![The File transfer screen with an address, a password and a QR code](../assets/screens/transfer.webp)

File transfer runs only while this screen is open. Press B to stop it. The device does not go to sleep by itself during
this time, but pressing Power stops the transfer.

## Use the browser page

The page shows the contents of the `GAMES` drive. Open the folder for a system, for example `Roms/gba`, then add the
games.

- **Upload:** select files, or drag files and folders onto the page.
- **Upload folder:** select a complete folder. This is available in desktop browsers.
- **Download:** select a file name.
- **New folder, Rename, Delete:** manage files on the card.

If a file with the same name exists, the page asks before replacing it. An interrupted upload does not leave an
incomplete file.

## Connect with WebDAV

File transfer also supports WebDAV, which opens the `GAMES` drive in a file manager. Use the same address, username and password.

- **macOS:** in Finder, choose Go > Connect to Server and enter the address.
- **Windows:** in File Explorer, choose Map network drive and enter the address.

By default, Windows does not download files larger than 50 MB through WebDAV. Use the browser page for larger files.

## Limits

- A single file can be up to 4 GB. This is a limit of the card’s FAT32 format.
- The main folders, such as `Roms` and `Saves`, and the system folders cannot be renamed or deleted.
- The `PaperPlane` folder is read-only. Wi-Fi passwords are not shown.

!!! note
    The connection is not encrypted. Use File transfer only on a network that you trust.

## Manage files on the device

Settings > Apps > Files copies, moves, renames and deletes files without a computer.

| Button | Function |
| --- | --- |
| A | Open a folder |
| B | Go back, or close Files |
| Y | Show the actions: Copy, Move, Rename, Delete, Info, New folder and others |
| Select | Select several items |
| Start | Paste the copied or moved items |

## Messages

| Message | Meaning |
| --- | --- |
| Wi-Fi not connected | Press A to open the Wi-Fi screen. |
| Card not ready | The `GAMES` drive is not available. Restart the device. |
| Can’t start file transfer | Close the screen and open it again. |
