import * as T from 'three';

import {standard, createCanvasTexture} from '../../engine/geometry/primitives.js';

// trim maps are shared by both garage models and the separate driver camera
export const trimMaps = new Set();
const tiles = new Map();

export const loadFabrics = (url, ready) => {
    const image = new Image();

    image.addEventListener('load', () => {
        for (const [name, x, y] of [
            ['grain', 0, 0],
            ['perforated', 1, 0],
            ['weave', 0, 1],
            ['alloy', 1, 1],
        ]) {
            const texture = tiles.get(name);
            const w = image.width / 2;
            const h = image.height / 2;
            const size = texture.image.width;
            const ctx = texture.image.getContext('2d');
            ctx.drawImage(image, w * x + 5, h * y + 5, w - 10, h - 10, 0, 0, size, size);

            if (name === 'grain') {
                ctx.fillStyle = 'rgba(55,55,55,.678)';
                ctx.fillRect(0, 0, size, size);
            }

            texture.needsUpdate = true;
        }

        for (const texture of trimMaps) {
            texture.needsUpdate = true;
        }

        ready();
    });

    for (const name of ['grain', 'perforated', 'weave', 'alloy']) {
        const tile = createCanvasTexture(512, 512, ctx => {
            ctx.fillStyle = name === 'grain' ? '#373737' : '#777';
            ctx.fillRect(0, 0, 512, 512);
        });

        tile.wrapT = T.RepeatWrapping;
        tile.wrapS = T.RepeatWrapping;
        tile.colorSpace = T.NoColorSpace;
        tiles.set(name, tile);
    }

    image.src = url;
};

const trims = new Map();

export const textile = (name, u = 1, v = 1) => {
    const key = `${name}:${u}:${v}`;

    if (!trims.has(key)) {
        const map = tiles.get(name).clone();
        map.repeat.set(u, v);
        map.needsUpdate = true;
        trims.set(key, map);
        trimMaps.add(map);
    }

    return trims.get(key);
};

export const stitched = (color, pattern = 'grain', u = 1, v = 1, sheen = 0.597) => {
    const relief = textile(pattern, u, v);
    // the neutral, tiling leather sample carries both the grain and its own lightness
    const diffuse = new T.Color(color).multiplyScalar(pattern === 'grain' ? 4.85 : 2.33);

    return standard(diffuse, 0.035, sheen, {
        map: relief,
        bumpMap: relief,
        bumpScale: pattern === 'grain' ? 0.0021 : 0.00043,
    });
};
