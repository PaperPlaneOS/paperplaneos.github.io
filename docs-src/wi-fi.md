# Wi-Fi

Wi-Fi is used for updates, file transfer, SSH, Tailscale, Syncthing, PortMaster and the Scraper. It is off until it is
switched on in Settings > Network > Wi-Fi.

## Connect to a network

1. Open Settings > Network > Wi-Fi and set Wi-Fi to On. The networks in range are listed.
2. Select a network and press A.
3. Enter the password with the on-screen keyboard and press Start.

When the connection is complete, the network is shown as “Connected” with the device’s address. PaperPlane remembers
the network and reconnects to it automatically. Wi-Fi also stays on or off after a restart.

![The Wi-Fi screen with one connected network](../assets/screens/wifi.webp)

| Button | Function |
| --- | --- |
| A | Connect to the selected network |
| X | Scan again |
| Y | Forget a saved network |
| B | Go back |

## On-screen keyboard

| Button | Function |
| --- | --- |
| D-pad and A | Select and enter a character |
| B | Delete a character |
| X | Switch between lower and upper case |
| Y | Show or hide the password |
| L1 / R1 | Move the text cursor |
| Start | Confirm |
| Select | Cancel |

## Supported networks

| Network | Supported |
| --- | --- |
| Open, WPA2 | Yes |
| WPA2 and WPA3 mixed mode | Yes |
| WPA3 only | No |
| WEP | No |
| Enterprise (802.1X) | No |
| Hidden networks | No |

Anbernic models connect to 2.4 GHz and 5 GHz networks. The A10 Mini V4 and the R36S connect to 2.4 GHz networks only.

## Sleep and games

Wi-Fi is switched off during sleep and reconnects after the device wakes. It stays connected during games.

Switch Wi-Fi off when it is not in use to save power.

## Security

Wi-Fi passwords are stored on the card without encryption, in `PaperPlane/wifi`. Anyone with access to the card can
read them. Delete this folder on a computer before giving the card to another person. To remove a single network, select
it while it is in range and press Y.

## Messages

| Message | Meaning |
| --- | --- |
| Wrong password. | Select the network and enter the password again. |
| Network not found. | The network is out of range or switched off. |
| No address (DHCP). | The router did not assign an address. Restart the router or try again. |
| The network refused the connection. | The router rejected the device. Check the router’s access settings. |
| Could not connect: no answer in time. | The signal may be weak. Move closer to the router. |
| No networks found. X looks again. | No networks are in range. Press X to scan again. |
| Not supported | The network uses a security type that PaperPlane does not support. |
| Wi-Fi error. Restart to use Wi-Fi | Wi-Fi could not be switched off correctly. Restart the device. |
