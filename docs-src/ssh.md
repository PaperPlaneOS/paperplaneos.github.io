# SSH

SSH provides access to the PaperPlane command line from another computer. It is intended for advanced users and is off
by default.

!!! warning
    The username and password are the same on every PaperPlane device. Switch SSH on only in a network that you trust,
    and switch it off when it is not in use.

## Connect

1. Connect the device to [Wi-Fi](wi-fi.md).
2. Set Settings > Network > SSH to On. The device’s address is shown below the settings.
3. On the computer, connect as `root`:

```sh
ssh root@<address>
```

| | |
| --- | --- |
| Username | `root` |
| Password | `paperplane` |
| Port | 22 |

## Copy files

The `GAMES` drive is at `/mnt/games`. Files can be copied with `scp` or any SFTP client:

```sh
scp Skyland.gba root@<address>:/mnt/games/Roms/gba/
```

PaperPlane’s system files are read-only.

## Use an SSH key

The password can’t be changed, because PaperPlane’s system files are read-only. An SSH key is the way to make access
your own: it is kept on the `GAMES` drive and copied in each time SSH starts, so it stays after updates.

1. Copy the contents of the computer’s public key file, for example `id_ed25519.pub`.
2. Add it to the file `PaperPlane/ssh/authorized_keys` on the `GAMES` drive, with one key on each line. Create the file
   if it does not exist.
3. Switch SSH off and on again.

Signing in with the password remains possible.

## Availability

SSH runs while Wi-Fi is on, including during games. It stops when the device sleeps and starts again after it wakes.
Open sessions are closed. The setting is kept after a restart.

To connect from outside the local network, use [Tailscale](tailscale.md).

## Host key warning

PaperPlane creates its host key when SSH is first switched on and stores it on the `GAMES` drive. After a new image is
written to the card, the key is different and the computer shows a warning. Remove the old key from the computer:

```sh
ssh-keygen -R <address>
```
