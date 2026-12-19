'use strict';
// The Store icon (140 x 140, transparent round the tile) from tools/icon.svg.
// node tools/make_icon.js apps/szs_blindspot/icon.png          needs rsvg-convert (librsvg)
const { execFileSync } = require('child_process');
const path = require('path');
execFileSync('rsvg-convert', ['-w', '140', '-h', '140', path.join(__dirname, 'icon.svg'), '-o', process.argv[2]], { stdio: 'inherit' });
