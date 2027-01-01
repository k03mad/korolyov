import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildConstructionFence} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {
    buildGardenStore,
    buildGardenWalls,
    buildLeanRoof,
} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildMetalGate} from '../../../streets/1-y-grazhdansky/shkolny-gates.js';

import {buildBrickPiers} from './brick-piers.js';
import {plotEdges, plotSheds} from './garden-plan.js';

const {PI} = Math;
const iron = 0x47_3b_34;
const brown = 0x69_3c_36;
const wood = 0x79_6e_5b;
const paper = 0xda_ce_a7;
const blue = 0x31_5c_8a;

const buildLogHouseFence = (builder, points, h) => {
    const {box, pose, ground, level, matte} = builder;
    const [[x, z], [u, v]] = points;
    const span = Math.hypot(u - x, v - z);
    const n = Math.round(span / 2.383);
    const w = span / n;
    const tones = [0x75_6e_62, 0x76_69_59, wood, 0x89_7d_6b, 0x6f_64_54, 0x71_6b_60];

    for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n;

        const p = x + (u - x) * t,
            q = z + (v - z) * t;

        pose(p, ground(p, q), q, Math.atan2(v - z, u - x) + PI, () => {
            box(matte, 0x55_49_3b, 0, h * 0.439, 0, w + 0.022, h + 0.214, 0.071);
            box(matte, wood, 0, h, 0.024, w + 0.025, 0.081, 0.128);
            box(matte, wood, 0, 0.057, 0.024, w + 0.011, 0.082, 0.14);
            box(matte, 0x5d_54_48, -w * 0.5, h * 0.448, -0.084, 0.119, h + 0.149, 0.117);
            level(144);
            const slats = Math.round(w / 0.172);

            for (let j = 0; j < slats; j++) {
                const ix = i * slats + j;

                box(
                    matte,
                    tones[ix % tones.length],
                    w * ((j + 0.5) / slats - 0.5),
                    h * 0.488,
                    0.051,
                    w / slats - 0.009,
                    h - 0.064,
                    0.055,
                    0,
                    0,
                    0.002 * Math.sin(ix * 0.882),
                );
            }

            level();
        });
    }
};

const buildHinges = builder => {
    const {box, level, metal, matte, panel, letters} = builder;
    const yellow = 0xc9_b4_6f;
    box(matte, yellow, 0, 1.688, 0.126, 1.212, 0.497, 0.059);

    for (const dir of [-1, 1]) {
        box(matte, 0xa0_9b_80, dir * 0.638, 0.949, 0.153, 0.144, 2.035, 0.151);
    }

    box(matte, paper, 0, 1.967, 0.157, 1.521, 0.105, 0.17);
    level(169);

    for (let i = 0; i < 9; i++) {
        const h = 1.621 + 0.208 * Math.sin((PI * (i + 0.5)) / 9),
            x = (i - 4) * 0.126;

        box(matte, 0x68_32_2c, x, h * 0.487, 0.171, 0.122, h + 0.043, 0.092);

        box(
            matte,
            0x55_2a_24,
            x,
            h,
            0.197,
            0.128,
            0.071,
            0.103,
            0,
            0,
            0.497 * Math.cos((PI * (i + 0.5)) / 9),
        );
    }

    for (const y of [0.311, 1.294]) {
        box(metal, yellow, -0.469, y, 0.235, 0.343, 0.066, 0.049);
        box(metal, yellow, -0.586, y, 0.251, 0.044, 0.123, 0.051);
    }

    box(metal, iron, 0.481, 0.922, 0.229, 0.05, 0.155, 0.047);
    box(metal, paper, 1.016, 1.699, 0.127, 0.558, 0.143, 0.021);
    panel(letters('ШКОЛЬНАЯ 6'), iron, 1.016, 1.699, 0.143, 0.509, 0.105);
    box(metal, 0x98_8a_72, 0.954, 1.312, 0.108, 0.216, 0.122, 0.073);
    box(metal, 0x33_2b_26, 0.954, 1.319, 0.15, 0.167, 0.044, 0.019);
    level();
};

const buildBrownGate = builder => {
    const {box, metal, panel, letters, level} = builder;
    buildMetalGate(builder, 1.185, 2.109, brown, iron, true);
    level(146);
    box(metal, blue, -0.073, 1.585, 0.241, 0.614, 0.224, 0.022);
    box(metal, 0xe7_d9_b9, -0.073, 1.585, 0.256, 0.588, 0.203, 0.013);
    panel(letters('Школьная'), blue, -0.145, 1.586, 0.267, 0.408, 0.114);
    panel(letters('6а'), blue, 0.144, 1.586, 0.267, 0.164, 0.142);
    level();
};

const buildMintWall = (builder, w, l, h, tint, roof) => {
    const {box, pose, metal, level} = builder;
    buildGardenWalls(builder, w, l, h, tint, wallFinish.whitewash);
    buildLeanRoof(builder, w, l, h, -0.153, roof, tint);

    // к улице обращена глухая стена, ворота со стороны двора
    for (const x of [-3.886, 0.086, 3.966]) {
        pose(x, 0, l * 0.5, 0, () => buildMetalGate(builder, 3.577, 2.158, 0x65_48_3a, iron));
    }

    level(155);
    box(metal, 0x77_77_69, 0, h - 0.065, -l * 0.5 - 0.181, w + 0.092, 0.113, 0.121);

    for (const x of [-1, 1]) {
        box(metal, 0x79_7d_70, x * (w * 0.5 + 0.043), h * 0.492, -l * 0.5 - 0.103, 0.095, h, 0.106);
    }

    level();
};

export const buildGardenFronts = builder => {
    const {ground, pose} = builder;

    for (const [tint, high, points, kind] of plotEdges) {
        if (kind === 'boards') {
            buildLogHouseFence(builder, points, high);
        } else if (kind === 'brick') {
            buildBrickPiers(builder, points);
        } else {
            buildConstructionFence(builder, points, {tint, high});
        }
    }

    const place = (x, z, a, draw) => pose(x, ground(x, z), z, a, draw);

    for (const [i, [x, z, a, ...size]] of plotSheds.entries()) {
        const build = i === 0 ? buildMintWall : buildGardenStore;
        place(x, z, a, () => build(builder, ...size));
    }

    place(45.793, -11.032, PI + 0.011, () => buildMetalGate(builder, 5.691, 2.114, brown, iron));
    place(84.412, -10.572, PI + 0.009, () => buildMetalGate(builder, 3.395, 2.073, brown, iron));
    place(86.842, -10.579, PI + 0.009, () => buildBrownGate(builder));
    place(105.118, -10.233, PI + 0.022, () => buildHinges(builder));

    for (const [x, z, r, tint] of [
        [86.175, 62.288, -0.305, 0x6d_64_53],
        [99.272, 58.329, -0.257, brown],
        [121.213, 52.344, -0.275, 0x48_5a_44],
    ]) {
        place(x, z, r, () => buildMetalGate(builder, 1.196, 1.95, tint, iron, true));
    }
};
