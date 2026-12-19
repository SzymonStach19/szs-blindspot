'use strict';
/** Martwe pole (szs_blindspot) - the numbers. Node 8. */
module.exports = {
    // the cluster's map area (cluster-render's `map` target). The picture takes all of it, as the maps of Google, Waze and
    // Apple do there, and BMW's numbers lie over its two sides: the speed on the left, the range and the drive mode on the right.
    //   clear   the part between them and under the model badge (BMW's own safe area, waze-on-cluster PATCH.md): the arrow is in
    //           its corner
    //   lit     the picture is as bright as it comes over these columns and dimmed beside them, for the numbers to be read
    map: { w: 1088, h: 480, clear: { x: 286, y: 72, w: 504, h: 368 }, lit: { x: 300, w: 400 } },

    // the camera unit (camera.js)
    askEveryMs: 500,            // the view is asked for again this often until the camera unit shows it (a G05 needs 0.1-0.4 s)
    askAnew: 2,                 // this many asks in vain over ICAM2Proxy: let go, attached anew and asked again, once
    anewMs: 2000,               // that long for it
    askTries: 6,                // this many asks on one way (ICAM2Proxy, XView3D), then the other
    refusedMs: 15000,           // neither way gave it: the next try after this long
    keepMs: 60000,              // the last view stays asked for this long after the picture went (the next signal is quicker)
    backMs: 3000,               // a view given back and still there after this long: the client is detached
    parkedMs: 30000,            // not in D this long: the camera given back and let go
    attachRetryMs: 10000,
    stateEveryMs: 2000,         // the camera unit's state read this often while a side is wanted (it does not always notify)

    testMs: 20000,              // "Lewa" / "Prawa" on the app's page: shown this long ...
    testMaxKmh: 5,              // ... and only standing still

    // the video program (link.js, native/szs-sidecam)
    socket: '/dev/shm/szs-sidecam/sidecam.sock',
    leaseMs: 1500,              // the program hides the picture when the app has not renewed it for this long
    renewMs: 400,
    retryMs: 3000,              // not there: tried again this often

    statusLogMs: 5 * 60000,
};
