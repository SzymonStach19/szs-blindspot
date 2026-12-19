# Martwe pole (`szs_blindspot`)

A blind-spot view on the instrument cluster for iDrive 7 (MGU), written for the X5 xDrive45e (G05). Switch the turn
signal on, and the side camera of that side takes the place of the map on the cluster, with a green arrow at the side you
are signalling to, much like the blind-spot view in a Kia.

> **One car so far, standing still.** In a G05 the camera unit gave both side cameras, and version 0.1.0 showed nothing of
> them. Version 0.2.0 is made for what that car sends and shows every picture of its recordings on a computer. It has not
> been in a car yet ([Status](#status)). The first time, try it standing still, with the two buttons on the app's page.

![The app's page while the left camera shows](docs/2-lewa.png)

*The pictures here are drawn on a computer: the road, the cars and the values in them are made up.*

## What it does

- **Only in D** (S and the manual gears count as D), standing at a light too. In P, N and R a signal shows nothing. If it is
  already on when you select D, the picture comes at once.
- **Signal on:** the left or the right camera covers the map, with a green arrow in the corner at its side. Signalling to
  the other side changes the picture over at once.
- **A tap or all the way:** a short tap of the stalk (three flashes) shows the picture while it flashes. With the stalk
  pushed all the way the picture stays for as long as the signal is on, without a break.
- **Signal off:** the picture stays for 2 more seconds (0 to 5 in Settings), then the map is back.
- **Like a mirror:** the picture is turned over the way a mirror shows it. This can be switched off.
- **On the whole map:** the picture takes the very place that Google Maps, Waze and Apple Maps have on the cluster, with
  soft edges and round corners. BMW's speed, range and drive mode lie over its two sides as they do over the map, so the
  picture is dimmed there. If the rear is at the end of the pictures where we take it to be, what comes from behind comes
  into view at one of these sides: under the range and the drive mode on the left camera, under the speed on the right one.
- **Which part of the camera's picture:** zoom and position on the app's page (*Kadr*), the same for both sides. The frame
  on the page shows what goes to the cluster.
- **Test:** *Lewa kamera* and *Prawa kamera* on the app's page show each side for 20 seconds, standing still only.
- **No picture** with the hazard lights on, or below the lowest speed chosen in
  Settings (none by default). That speed counts when the signal goes on: braking for the turn does not take the picture
  away.

While the picture is there, the map and its route are hidden, also just before a turn. Waze on Cluster's card with the
next turn lies above the picture and stays. To keep the map in town, choose a lowest speed in Settings, for example
50 km/h.

The app's page also says what works: the turn signal, the camera, the video and the cluster, each with the reason when
it does not.

![The app's page when the car gives no side picture](docs/4-brak.png)

**It is only an aid.** A camera can be dirty, late or switched off by the car. Look in the mirrors and over your
shoulder as always.

## What it needs

- **Side cameras**, the ones behind the 360° view from above. Without them there is nothing to show.
- **The middle of the cluster set to the map.** While BMW shows its assisted-driving view there, the map is hidden, and
  this picture with it.
- **Turn View switched off.** It asks the same camera unit for another view and covers the same map.
- `cluster-render` 0.9.2 or newer (it comes with Waze on Cluster), `idrive7-renderd` and `mgu-inputgate`. The Store brings
  them along.

## Installing

1. In the Store: *Settings* → *Add source* → `SzymonStach19/szs-blindspot`, then install **Martwe pole**. The video program
   (*Obraz z bocznych kamer*) comes with it.
2. Restart the head unit once.
3. Parked, with the car on, open **Martwe pole** and press *Lewa kamera*, then *Prawa kamera*. The four lines at
   the right say how far it got.

If an app of yours has crashed, remove it through the Store instead of installing it again. Removing **Martwe pole** and
**Obraz z bocznych kamer** leaves nothing of them running, and the camera unit as it was.

## How it works

1. `turn.js` hears the turn signal from the body controller, `drive.js` the speed and the gear, and `decide.js` says
   which side to show now, or none.
2. `camera.js` asks the camera unit for that side. In the mode made for its drive recorder the unit gives single cameras
   at any speed. There are two ways to ask, and cars differ in which one works, so it tries both and remembers the one
   that did. When two asks bring nothing, and after a parking view, it attaches to the camera unit anew. It never asks over a
   parking view or a crash recording, nor while the video program is not there. The camera is given back 30 seconds after
   leaving D, when the app stops, and after a crash of the app.
3. The video program, [`native/szs-sidecam`](native/szs-sidecam/README.md), takes the unit's video stream, picks the
   pictures of the asked side and draws them on the cluster through `cluster-render`.

What it keeps to:

- **Exactly what the camera sent, or nothing.** When a piece of the video gets lost on the way, the picture goes until the
  next one that is whole by itself. It never shows the other side, nor old pieces in which the car beside you may be missing.
- **Never an old picture.** It goes after 0.4 s without a new one, 1.5 s after the app stopped asking, and within about a
  second and a half when the video program itself hangs.
- **As little work as possible:** nothing is decoded while no signal is on.

## Status

| part | state |
|---|---|
| the app: signal, rules, asking the camera unit, page, settings | written, tested against a made-up car |
| the video program | written. The file for the head unit is tested in a Linux of its age, with the real cluster renderer and stand-ins for the camera's network and the hardware decoder |
| the Store package | 0.1.0 installed in one G05; 0.2.0 not yet |
| the camera unit in a car | a G05 (X5 xDrive45e), standing still: each side given 0.25 to 0.4 s after the ask, over `ICAM2Proxy` |
| the picture on the cluster | **not seen yet**: 0.1.0 waited for a start that this car's video never has; 0.2.0 shows all 1090 pictures of the asked side in three recordings from it, on a computer |

### What a G05 sends

- 1280 × 480, 30 pictures a second, about 2.6 MB/s. Every picture is an I picture with its own parameter sets, so it is whole
  by itself, and none of them is an IDR picture;
- one side camera alone when it is asked for (perspective 3 left, 4 right), with the rear at the left end of the left one
  and at the right end of the right one; otherwise two cameras side by side in one picture, which is never shown.

### What only a car can tell

- whether the camera unit gives a side camera while driving as it does standing still;
- how the head unit's own decoder takes this video: what it says about a damaged picture is in the program's state
  (`damage`);
- how long it takes from the signal to the picture. A unit that was off needs up to about 10 seconds to start. For that
  there is the setting *Gotowe przez całą jazdę*, which keeps both side cameras on for the whole drive;
- how well BMW's numbers can be read over a bright picture. In a mockup of a sunny day the speed, the gear and the range
  stay clear, the small grey words and units do not;
- how smooth the picture is, and other apps on the cluster beside it: they share one line to the cluster, and a picture in
  which everything moves fills it by itself.

## Tests (on a computer, no car needed)

```bash
node test/run.js
```

```bash
make -C native/szs-sidecam -j8 test
```

The first one runs the whole app against a made-up car, camera unit and video program, and draws every page the way the
car does. It also holds the program in the Store package against the sources beside it. The second one, and the tests of the
whole video program, are described in its [README](native/szs-sidecam/README.md#tests).

`node tools/preview.js` draws the page previews into `docs/`.

## Licences

The app and the kit: MIT (`LICENSE`, `kit/LICENSE`). The video program is a program of its own under GPL-3.0-or-later
(`native/szs-sidecam/COPYING`), as it builds on Robert Nisipeanu's Waze on Cluster. Where the facts about the car and
the parts come from: `apps/szs_blindspot/NOTICE`, `native/szs-sidecam/NOTICE`, `kit/NOTICE`.
