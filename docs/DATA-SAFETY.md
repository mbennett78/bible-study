# Keeping everyone's place safe across updates

Every update to the app must keep each person's place, progress, journals, notes and settings.

- Saved data lives under one fixed key, `bible-study:v1`, on each device. Updates never rename or clear it.
- New settings get their values from `defaults` in `js/core/store.js`. Nothing saved is overwritten.
- When saved data changes shape, bump `DATA_VERSION` and add a step to `MIGRATIONS` in `js/core/store.js`. Steps only add or rename things. They never drop progress, journals or notes.
- A second copy, `bible-study:v1:safety`, is refreshed daily. It is used if the main copy can't be read.
- Signed-in people also get an account backup in Supabase (`user_backups`, readable only by them). It is written a few seconds after each change and again when the app is put away. Bible keys are never included.
- A device with no progress (new phone, or the browser cleared it) restores from the account backup when the person signs in.
- "Bring in progress from my other devices" (Settings, Account) combines progress from all devices and removes nothing.
- "Save backup file" (Settings, This device) makes a copy that needs no account at all.
- The service worker only caches app files. It never touches saved data.

## If something goes wrong

| What happened | What brings it back |
| --- | --- |
| A phone is lost, or its browser is cleared | Signing in on the new one restores the account backup |
| The backup in Supabase is lost | Each device still holds everything, and sends it back the next time the app is opened |
| The account is removed and made again | "Bring in progress from my other devices", on a device they used before |
| The whole Supabase project is lost | Each device still holds everything. Set up a new project ([SETUP.md](SETUP.md)), join again with the same email, then as in the row above |

A backup file covers the one case left: losing every device and the account at the same time. Supabase's
free plan keeps no backups of its own, and `user_backups` holds only the newest copy, not older ones.
`tests/e2e/lostdata.mjs` rehearses the first three.

## Updates never interrupt

A new version installs quietly in the background, but the open app keeps running the version
it started with. It switches over only on the next fresh open, or after 15 minutes with no
taps. It never switches while reading aloud, during a
game or any other open window, or while someone is typing. `tests/e2e/updates.mjs` checks
each of these, and that the person's place and journal are still there afterwards.
