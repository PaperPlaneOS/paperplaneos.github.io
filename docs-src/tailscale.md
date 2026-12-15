# Tailscale

[Tailscale](https://tailscale.com/) connects the device to your private network, called a tailnet. It makes SSH and the
Syncthing web page available from any place. A Tailscale account is required.

## Sign in

1. Connect the device to [Wi-Fi](wi-fi.md).
2. Open Settings > Network > Tailscale and set Tailscale to On.
3. Scan the QR code with a phone, or open the link shown on the screen.
4. Sign in to Tailscale and approve the device.

When the device is connected, the screen shows its name and its address on the tailnet.

![The Tailscale screen, connected](../assets/screens/tailscale.webp)

If the tailnet requires approval for new devices, the screen shows “Waiting for approval” until an administrator
approves it.

### Disable key expiry

By default, Tailscale asks each device to sign in again after a period of time. To prevent this, open the Tailscale
admin console, find the device and choose “Disable key expiry”.

## Connect to the device

To use SSH over Tailscale, set Settings > Network > SSH to On and connect to the tailnet address:

```sh
ssh root@<tailnet address>
```

The Syncthing web page is available at the same address. File transfer is available only on the local network.

## Sign in with an auth key

An auth key signs in without a QR code.

1. Create an auth key in the Tailscale admin console.
2. Insert the card into a computer and save the key in the file `PaperPlane/tailscale/authkey` on the `GAMES` drive. Create the
   folder if it does not exist.
3. Start the device and set Tailscale to On.

PaperPlane deletes the file after signing in.

## Sign out

Open Settings > Network > Tailscale and press X. To disconnect without signing out, set Tailscale to Off.

## Availability

Tailscale runs while Wi-Fi is connected. It is paused during games and stops while the device sleeps. The sign-in is
stored on the `GAMES` drive, in `PaperPlane/tailscale`.

These Tailscale features are not used: MagicDNS, subnet routes and Tailscale SSH. PaperPlane’s own SSH server is used
instead.

## Messages

| Message | Meaning |
| --- | --- |
| Not signed in | Scan the QR code to sign in. |
| Waiting for approval | An administrator must approve the device in the Tailscale admin console. |
| Wi-Fi not connected | Press A to open the Wi-Fi screen. |
| Can’t start Tailscale | Set Tailscale to Off and On again. If this does not help, restart the device. |
