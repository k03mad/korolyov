import {buildRainPipe} from '../../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {casements, tracedWalls} from '../../../buildings/facades/civic-facades.js';

import {buildEntry} from './entrances.js';
import {entranceBays} from './grounds.js';
import {buildSchoolGarden, buildStorage} from './playground.js';

const limestone = 0xcf_c5_b5;
const cap = 0x65_62_5c;
const base = 0.596;
const floor = 3.389;
const ledge = base + floor;
const top = ledge + floor + 0.613;

const glazing = (builder, i, w, rows, upper = false) => {
    const entrance = upper ? undefined : entranceBays.get(i);
    const north = i === 0;
    const end = i === 4 || i === 8 || i === 12;

    const band = (l, r, n, width) => {
        const x = (l + r) / 2;
        const pane = Math.min(width, (r - l) / n - 0.532);
        const tint = upper ? 0xd4_cd_c0 : limestone;

        casements(builder, x, 0.041, r - l, rows, {
            n,
            width,
            base: upper ? ledge : base,
            h: floor,
            height: 1.858,
            tile: wallFinish.silicate,
            tint,
            kind: wallStyle.transom,
            plinth: upper ? false : 0x84_70_60,
            cap: upper || rows === 2 ? 0.613 : 0.31,
            seed: Math.sin(i * 1.606 + x * 0.421) * 0.359 + 0.533,
            sill: 0xd9_d6_cb,
        });

        if (pane <= 0) {
            return;
        }

        builder.level(168);

        for (let j = 0; j < n; j++) {
            const offset = l + ((r - l) * (j + 0.5)) / n;

            for (let k = 0; k < rows; k++) {
                const y = (upper ? ledge : base) + floor * (k + 0.5);

                builder.box(
                    builder.metal,
                    0xf2_ed_e4,
                    offset,
                    y + 0.416,
                    0.102,
                    pane,
                    0.061,
                    0.044,
                );

                if (pane > 1.3) {
                    builder.box(
                        builder.metal,
                        0xed_eb_e2,
                        offset,
                        y - 0.246,
                        0.104,
                        0.058,
                        1.35,
                        0.035,
                    );
                }
            }
        }

        builder.level();
    };

    const a = w / 2;

    if (north) {
        band(-a, -21.106, 4, 1.529);
        band(-21.106, -11.672, 3, 1.777);
        band(-11.672, -4.807, 2, 2.079);
        band(-4.807, -1.223, 1, 0);
        band(-1.223, 5.037, 2, 1.832);
        band(5.037, 11.412, 3, 1.261);
        band(11.412, 21.44, 4, 1.474);
        band(21.44, a, 4, 1.714);

        for (const x of [-25.61, -12.357, 16.618, 29.775]) {
            buildRainPipe(builder, x, ledge + 0.233, 0.167);
        }
    } else if (entrance !== undefined) {
        const span = i === 1 ? 2.447 : 2.965;
        const left = entrance - span * 0.5;
        const right = entrance + span * 0.5;

        const side = (u, v) => {
            const length = v - u;
            band(u, v, Math.max(1, Math.floor(length / 2.546)), length > 1.64 ? 1.629 : 0);
        };

        side(-a, left);
        band(left, right, 1, 0);
        side(right, a);

        if (rows === 2) {
            casements(builder, entrance, 0.074, span, 1, {
                base: ledge,
                h: floor,
                cap: 0,
                width: 1.628,
                plinth: false,
                tile: wallFinish.silicate,
                tint: limestone,
            });
        }
    } else if (upper && !end) {
        band(-a, a, 2, 1.435);
    } else if (upper) {
        band(-a, -a + 3.066, 1, 0);
        band(-a + 3.066, a - 2.243, 3, 1.613);
        band(a - 2.243, a, 1, 0);
    } else if (end) {
        band(-a, a, 4, 2.73);
    } else {
        band(-a, a, Math.max(1, Math.floor(w / 2.947)), i === 2 ? 0 : 1.722);
    }

    if (entrance !== undefined) {
        builder.pose(entrance, 0, 0, 0, () => buildEntry(builder, north));
    }

    const {box, metal} = builder;
    const roof = rows === 2 || upper ? top : ledge + 0.31;
    box(metal, cap, 0, roof - 0.162, 0.109, w + 0.11, 0.085, 0.129);

    if (w > 9 && !north && !upper) {
        buildRainPipe(builder, a - 0.226, roof, 0.165);
    }

    builder.level(195);

    for (let j = -a + 0.71; j < a; j += 2.151) {
        box(builder.matte, 0x55_51_4b, j, roof - 0.402, 0.072, 0.193, 0.141, 0.078);
    }

    builder.level();
};

// the three upper floors meet the low connector at different depths
const buildWingRoofs = (builder, building) => {
    const points = building.loops[0];
    const v = i => builder.f.local(points[i * 2] / 10, points[i * 2 + 1] / 10);

    for (const [i, north] of [
        [4, -7.72],
        [8, -7.443],
        [12, -6.028],
    ]) {
        const [u, z] = v(i),
            [x, d] = v(i + 1);

        const outer = v(i - 1);
        const inner = v(i + 2);
        const start = i === 4 ? outer : [u, north];
        const last = i === 12 ? inner : [x, north];
        const loop = [start, [u, z], [x, d], last];
        buildGlassRoof(builder, loop, top, 0.184, cap, 0x8e_8e_88);

        const [l, s] = last,
            [r, t] = start;

        builder.pose((l + r) * 0.5, 0, (s + t) * 0.5, Math.atan2(s - t, l - r), () =>
            glazing(builder, i, Math.hypot(r - l, s - t), 1, true),
        );

        for (const k of [3, 0]) {
            if ((k === 0 && i === 4) || (k === 3 && i === 12)) {
                continue;
            }

            const [a, b] = k === 0 ? start : v(i + 2);
            const [c, dz] = k === 0 ? v(i - 1) : last;

            builder.pose((a + c) * 0.5, 0, (b + dz) * 0.5, Math.atan2(b - dz, a - c), () =>
                glazing(builder, 6, Math.hypot(c - a, dz - b), 1, true),
            );
        }

        const {box, metal} = builder;
        const mid = (x + u) * 0.5;
        box(metal, 0xa9_ae_b0, mid, top + 0.068, (z + north) * 0.5, 0.221, 0.155, z - north);

        for (const side of [-1, 1]) {
            const p = mid + side * (u - x) * 0.352;
            box(builder.concrete, 0xa6_99_8a, p, top + 0.362, north + 2.106, 0.733, 0.77, 1.118);
            box(metal, cap, p, top + 0.783, north + 2.106, 0.936, 0.138, 1.325);
        }
    }
};

const buildSvetlyachok = (builder, building) => {
    tracedWalls(
        builder,
        building,
        ledge + 0.29,
        limestone,
        (i, w) => {
            const low = i < 3 || i === 6 || i === 10 || i >= 14;
            glazing(builder, i, w, low ? 1 : 2);
        },
        cap,
    );

    buildWingRoofs(builder, building);
    buildSchoolGarden(builder);
};

export const registerSvetlyachok = block => {
    block(2596, buildSvetlyachok, Math.PI, 942);
    block(15_170, buildStorage, 0, 342);
};
