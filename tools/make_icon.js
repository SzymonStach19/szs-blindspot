'use strict';
// The Store icon (140 x 140): a side mirror with a car in it and the blind-spot arcs beside it, on a transparent background.
// node tools/make_icon.js apps/szs_blindspot/icon.png
const R = require('./kitpath');
const fs = require('fs'), path = require('path');
const { Canvas } = require(path.join(R, 'kit', 'runtime', 'canvas'));
const cv = new Canvas(140, 140);
// the warning arcs, out of the mirror's corner toward the top right
[[40, 0.35], [29, 0.65], [18, 1]].forEach((a) => cv.arc(88, 52, a[0] - 3.4, a[0] + 3.4, 8, 82, '#3fd06c' + ('0' + Math.round(a[1] * 255).toString(16)).slice(-2)));
// the mirror: a housing, its glass, the foot toward the car (right)
cv.quad([[84, 92], [100, 84], [130, 124], [104, 126]], '#465266');
cv.roundRect(8, 50, 92, 68, 25, '#465266');
cv.roundRect(15, 57, 78, 54, 19, '#0c131d');
cv.gradientRect(22, 63, 64, 22, ['#34557f', '#1b3048']);
// the road in the glass and a car coming up on it
cv.quad([[48, 84], [60, 84], [84, 106], [24, 106]], '#3a4250');
cv.roundRect(37, 79, 34, 19, 6, '#e7483f');
cv.roundRect(42.5, 70, 23, 13, 5, '#a82d2a');
cv.circle(43.5, 90, 3.4, '#ffffff'); cv.circle(64.5, 90, 3.4, '#ffffff');
fs.writeFileSync(process.argv[2], cv.png(9));
