import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {buildRainPipe} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell} from '../../../../../city/architecture/shopfronts/arcade.js';

import {buildArchedEntrance} from './entrance.js';
import {buildWingStair} from './wings.js';

const ochre = 0xe7_b6_57;
const trim = 0xf5_eb_d7;
const zinc = 0x9c_a2_9f;
const plinth = 0.537;
const sides = [-1, 1];

const buildRoof = (builder, b) => {
    const {w, l, height} = b;
    const {box, metal} = builder;
    const y = height + 0.075;

    builder.pose(0, y, -6.711, 0, () => {
        buildHippedRoof(builder, w, 14.742, 0, {
            hip: 6.893,
            lift: 2.516,
            tint: zinc,
            guards: false,
            flues: 0,
        });

        for (const x of [-5.108, 0.434, 4.658]) {
            box(builder.plaster, 0xcc_c6_b5, x, 2.351, -1.558, 0.764, 1.916, 1.414);
            box(metal, 0x56_57_4c, x, 3.396, -1.558, 0.568, 0.204, 1.175);
            box(metal, zinc, x, 3.584, -1.558, 1.106, 0.198, 1.679);
        }

        // низкое слуховое окно по оси арочного входа
        box(builder.plaster, 0x91_71_5c, 0, 1.282, 4.26, 1.574, 1.462, 2.492);
        box(metal, 0x4a_41_36, 0, 1.422, 5.527, 0.857, 0.972, 0.087);
        box(metal, zinc, 0, 2.213, 4.326, 1.889, 0.117, 2.887, 0, 0.117);

        builder.level(307);

        for (let i = 0; i < 6; i++) {
            box(metal, 0x84_64_4e, 0, 1.061 + 0.141 * i, 5.599, 0.846, 0.042, 0.043);
        }

        for (let i = -16; i <= 16; i++) {
            const x = i * 0.837;
            const t = Math.max(0, Math.abs(x) - 7.931) / 6.92;

            for (const s of sides) {
                builder.rod(
                    metal,
                    0x86_89_88,
                    [x, 0.07, 7.88 * s],
                    [x, 2.535 - 2.471 * t, 7.88 * s * t],
                    0.026,
                );
            }
        }

        builder.level();
    });

    for (const s of sides) {
        const x = s * 10.175;
        const z = l * 0.5;
        box(metal, 0x85_88_89, x, y + 0.237, 7.357, 8.631, 0.254, 13.553, 0, 0, -s * 0.041);
        box(builder.plaster, ochre, x, y + 0.291, z - 0.155, 8.493, 0.921, 0.427);
        box(metal, zinc, x, y + 0.781, z - 0.146, 8.622, 0.123, 0.619);

        for (const t of sides) {
            box(builder.plaster, ochre, x + t * 4.074, y + 0.159, 7.284, 0.284, 0.7, 13.548);
            box(metal, zinc, x + t * 4.074, y + 0.524, 7.284, 0.389, 0.072, 13.564);
        }
    }
};

const buildRearDoor = (builder, y) => {
    const {metal, box} = builder;
    box(builder.concrete, 0xa0_92_83, 0, y - 0.053, 0.514, 2.365, 0.734, 1.043);
    box(metal, 0x74_4c_3a, 0, y + 1.462, 0.087, 1.315, 2.346, 0.119);
    box(metal, 0x8b_9b_9b, 0, y + 2.301, 0.154, 1.196, 0.481, 0.058);
    box(metal, 0x75_76_75, 0, y + 2.882, 0.643, 2.458, 0.145, 1.519, 0, 0.139);
};

const buildWindowBays = (builder, edge, w, h, base) => {
    const {box, metal} = builder;
    const isFront = edge === 4;
    const isInner = edge === 3 || edge === 5;
    const hasDoor = isFront || edge === 0;
    const n = [11, 8, 0, 4, 5, 4, 0, 8][edge];
    const step = w / n;
    const floor = (h - plinth) * 0.5;

    const wall = {
        base: plinth,
        h: floor,
        n,
        w,
        width: 1.215,
        height: 1.618,
        tile: wallFinish.stucco,
        kind: wallStyle.sash,
        color: ochre,
        seed: 0.364 + edge * 0.049,
    };

    if (hasDoor) {
        const span = step * Math.floor(n * 0.5);

        for (const s of sides) {
            buildElevation(builder, {
                ...wall,
                x: s * (span + step) * 0.5,
                n: Math.floor(n * 0.5),
                w: span,
                color: isFront ? trim : ochre,
            });
        }

        buildElevation(builder, {...wall, w: step, n: 1, width: 0, color: isFront ? trim : ochre});
        buildElevation(builder, {...wall, base: plinth + floor});

        if (isFront) {
            buildArchedEntrance(builder, base);
        } else {
            buildRearDoor(builder, base);
        }
    } else {
        buildElevation(builder, {...wall, rows: 2});
    }

    if (isInner) {
        box(
            builder.plaster,
            trim,
            (edge === 3 ? -1 : 1) * (w * 0.5 - 0.667),
            2.271,
            0.008,
            1.388,
            3.554,
            0.045,
        );
    }

    builder.level(199);

    for (let i = 0; i < n; i++) {
        const x = step * (i + 0.5 - n * 0.5);

        for (let j = 0; j < 2; j++) {
            if (!j && hasDoor && i === Math.floor(n * 0.5)) {
                continue;
            }

            const y = plinth + 0.791 + floor * j;
            box(metal, 0xee_e9_e1, x, y, 0.113, 1.349, 0.075, 0.221);
            box(metal, trim, x, y + 1.172, 0.043, 1.219, 0.059, 0.069);
            box(metal, trim, x, y + 0.579, 0.042, 0.058, 1.161, 0.069);
        }
    }

    builder.level();

    if (!isInner && !isFront) {
        for (const s of sides) {
            buildRainPipe(builder, s * (w * 0.5 - 0.367), h, 0.158);
        }
    }
};

export const buildBerezka = (builder, b) => {
    const {box, plaster} = builder;
    const loop = corners(b, builder.f);
    const h = b.height;

    buildArcadeShell(builder, loop, h, ochre, (edge, w, base) => {
        builder.pose(0, 0, 0.072, 0, () => {
            box(builder.concrete, 0xab_a5_98, 0, -0.139, -0.043, w + 0.176, 1.348, 0.073);

            buildElevation(builder, {
                w: w + 0.184,
                base: -0.513,
                h: 1.05,
                z: 0.032,
                width: 0,
                color: 0xdf_db_cb,
                tile: wallFinish.silicate,
            });

            box(plaster, trim, 0, plinth - 0.029, 0.022, w + 0.236, 0.106, 0.145);

            if (edge === 2 || edge === 6) {
                buildElevation(builder, {
                    w: w + 0.147,
                    base: plinth,
                    h: h + 0.615 - plinth,
                    width: 0,
                    color: ochre,
                });

                buildWingStair(builder, edge === 2 ? 1 : -1, base, h);
                return;
            }

            buildWindowBays(builder, edge, w, h, base);
            box(plaster, trim, 0, h - 0.352, 0.064, w + 0.242, 0.114, 0.187);
            box(plaster, trim, 0, h - 0.167, 0.085, w + 0.389, 0.241, 0.291);
        });
    });

    buildRoof(builder, b);
};
