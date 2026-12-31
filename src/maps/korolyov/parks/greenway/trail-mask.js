import {forEachSurveySegment} from '../../terrain/rasterization.js';

import {getGreenwayRavineCoordinates, greenwayAxisShader} from './ravine-terrain.js';

// fold the long trail strip beside the depth samples in the same texture
const TILES = 4;
const MIDDLE = 208;
const WIDTH = MIDDLE * 2 + 1;

export const buildGreenwayTexture = ({valley, plan}) => {
    const {columns, rows, first, step} = valley;
    const density = TILES / step;
    const span = rows - 1;
    const width = columns + TILES * WIDTH;
    const pixels = new Uint8Array(width * rows);

    for (let j = 0; j < rows; j++) {
        pixels.set(valley.pixels.subarray(j * columns, (j + 1) * columns), j * width);
    }

    // signed distance to the grass edge, with rounded ends and a single worn patch at forks
    const paint = (x, z, radius) => {
        const [u, d] = getGreenwayRavineCoordinates(x, z);
        // the same slow bends at every junction keep neighbouring tracks joined
        const n = Math.sin(0.613 * d + 0.258 * u);
        const m = Math.cos(0.526 * u - 0.746 * d);
        const col = MIDDLE + (u + 0.091 * n + 0.052 * Math.sin(1.34 * u - 0.947 * d)) * density;
        const row = (d - first + 0.079 * m + 0.052 * Math.sin(0.984 * u + 0.389 * d)) * density;
        const worn = radius * (1 + 0.132 * m * n + 0.066 * Math.sin(0.412 * d - 0.27 * u));
        const reach = (worn + 0.61) * density;
        const left = Math.max(0, Math.ceil(col - reach));
        const right = Math.min(WIDTH - 1, col + reach);
        const end = Math.min(TILES * span - 1, row + reach);

        for (let j = Math.max(0, Math.ceil(row - reach)); j <= end; j++) {
            const tile = Math.floor(j / span);
            const base = (j - tile * span) * width + columns + tile * WIDTH;
            const dy = (j - row) ** 2;

            for (let i = left; i <= right; i++) {
                const distance = Math.sqrt((i - col) ** 2 + dy) / density;
                const value = Math.round(128 + 210 * (worn - distance));

                if (value > pixels[base + i]) {
                    pixels[base + i] = Math.min(255, value);
                }
            }
        }
    };

    for (const [id, {start, end, radius}] of plan.greenwayTrails) {
        const points = plan.sides[id][1].slice(2 * start, 2 * end + 2);

        forEachSurveySegment(points, (x, z, u, v, length) => {
            const count = Math.ceil(2 * density * length);

            for (let k = 0; k <= count; k++) {
                const t = k / count;
                paint(x + (u - x) * t, z + (v - z) * t, radius);
            }
        });
    }

    // duplicate one row at each fold so linear filtering works across the seam
    for (let i = 1; i < TILES; i++) {
        const next = columns + i * WIDTH;
        pixels.copyWithin(span * width + next - WIDTH, next, next + WIDTH);
    }

    const trailShader = `
      ${greenwayAxisShader}
      float greenwayTrail(vec2 local){
        float along=(local.y+${-first}.)*${density};
        float tile=floor(along/${span}.);
        float crossPath=${MIDDLE}.+local.x*${density};
        if(crossPath<0.||crossPath>${WIDTH - 1}.||tile<0.||tile>=${TILES}.)return 0.;
        vec2 uv=vec2(${columns}.+tile*${WIDTH}.+crossPath,along-tile*${span}.);
        return texture2D(parkCut,(uv+.5)/vec2(${width}.,${rows}.)).r;
      }
    `;

    return {pixels, width, trailShader};
};
