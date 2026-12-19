'use strict';
// The app's page as PNGs, without the car: node tools/preview.js [out folder]  (docs/ by default)
const R = require('./kitpath');
const fs = require('fs'), path = require('path');
const { Canvas } = require(path.join(R, 'kit', 'runtime', 'canvas'));
const A = path.join(R, 'apps', 'szs_blindspot');
const P = require(path.join(A, 'pages')), cfg = require(path.join(A, 'config'));
const out = process.argv[2] || path.join(R, 'docs');
const act = new Proxy({}, { get: () => () => {} });
const base = { act, cfg, now: { side: null, why: 'idle', test: false }, turn: null, turnSeen: true, speed: 0, stage: 'P', active: true, program: true,
    cam: { phase: 'ready' }, state: { map: 'hidden' }, view: { zoom: 100, across: 0, down: 50 }, mirror: false };
const shots = [
    ['1-ready', {}],
    ['2-left', { now: { side: 'left', why: 'turn', test: false }, turn: 'left', speed: 92, stage: 'D', cam: { phase: 'on', tookMs: 640 }, state: { shown: true, size: '1280x480', fps: 30, map: 'shown' }, }],
    ['3-right-test', { now: { side: 'right', why: 'test', test: true }, cam: { phase: 'on', tookMs: 410 }, state: { shown: true, size: '1280x480', fps: 30, map: 'shown' } }],
    ['4-no-picture', { now: { side: 'left', why: 'test', test: true }, cam: { phase: 'refused' }, state: { shown: false, packets: 0, map: 'hidden' } }],
];
shots.forEach((s) => {
    const cv = new Canvas(1600, 520);
    cv.own = true; cv.target = () => cv;
    P.draw(cv, { accent: '#4d9fff', text: '#ffffff' }, Object.assign({}, base, s[1]));
    fs.writeFileSync(path.join(out, s[0] + '.png'), cv.png());
});
console.log('written to ' + out);
