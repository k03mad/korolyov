import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';

import {compressorPod, cableCabinet, utilityCabinets} from './station-plan.js';

const {PI} = Math;
const iron = 0x44_45_43;
const ash = 0x85_91_91;
const tin = 0xb9_be_b8;
const clay = 0xa9_70_50;
const blue = 0x38_58_7f;
const rust = 0x97_5f_48;
const red = 0xb3_42_36;
const sand = 0xce_c8_b1;
const cream = 0xe0_de_cd;
const grey = 0x7f_8a_8c;
const signs = [-1, 1];

const buildVent = (builder, x, y, z, w) => {
    const {box, metal} = builder;
    box(metal, iron, x, y, z, w, 0.357, 0.066);

    for (let i = 0; i < 6; i++) {
        box(metal, grey, x, y - 0.153 + i * 0.061, z + 0.049, w + 0.017, 0.044, 0.058, 0, 0.276);
    }
};

const buildSteelDoors = (builder, width, h, tint, vent = false) => {
    const {box, metal, level} = builder;
    box(metal, iron, 0, h * 0.5, 0.014, width + 0.084, h + 0.124, 0.074);

    for (const s of signs) {
        box(metal, tint, width * s * 0.25, h * 0.5, 0.068, width * 0.5 - 0.028, h, 0.051);
    }

    level(122);
    box(metal, iron, 0.131, 1.02, 0.134, 0.164, 0.042, 0.062);

    for (const s of signs) {
        if (vent) {
            buildVent(builder, width * s * 0.25, 0.398, 0.115, width * 0.357);
        }

        for (const y of [0.29, h - 0.278]) {
            box(metal, ash, s * width * 0.493, y, 0.117, 0.037, 0.172, 0.042);
        }
    }

    level();
};

const buildCabinet = (builder, [x, z, w, d, h], stripe = false) => {
    const {box, metal, pose, ground} = builder;
    const y = ground(x, z);
    box(metal, stripe ? tin : ash, x, y + h * 0.5 - 0.07, z, w, h + 0.14, d);
    box(metal, stripe ? sand : grey, x, y + h + 0.035, z, w + 0.132, 0.079, d + 0.118);

    if (stripe) {
        box(metal, red, x, y + h * 0.317, z, w + 0.016, 0.092, d + 0.016);
    }

    pose(x, y, z - d * 0.5, PI, () => {
        buildSteelDoors(builder, w - 0.103, h - 0.083, stripe ? tin : grey, true);

        if (stripe) {
            box(metal, red, 0, h * 0.317, 0.11, w, 0.092, 0.032);
        }
    });
};

export const buildSwitchHouse = (builder, {w, l}) => {
    const {box, concrete, metal, pose, skin} = builder;
    box(concrete, ash, 0, 0.571, 0, w, 2.31, l);
    box(concrete, 0xc0_c3_b9, 0, 2.476, 0, w, 1.507, l);
    box(metal, red, 0, 0.528, 0, w + 0.022, 0.075, l + 0.022);

    pose(0, 0, 0, PI / 2, () =>
        buildGabledRoof(builder, l + 0.329, w + 0.318, 3.187, 3.514, grey, 0x9a_9c_8f, false),
    );

    for (const s of signs) {
        const z = s * l * 0.5;

        skin(concrete, tin, [
            [
                [-w * 0.5, 3.183, z],
                [w * 0.5, 3.183, z],
            ],
            [
                [-0.01, 3.511, z],
                [0.01, 3.511, z],
            ],
        ]);
    }

    pose(0.461, 0, -l * 0.5, PI, () => buildSteelDoors(builder, 1.396, 2.193, grey, true));

    pose(-w * 0.5, 0, 0, PI / 2, () => {
        buildSteelDoors(builder, 2.274, 2.437, grey);
        buildVent(builder, 0.436, 2.851, 0.036, 2.511);
    });

    pose(w * 0.5, 0, 0.456, -PI / 2, () => buildVent(builder, 0, 2.774, 0.032, 2.413));

    for (const panel of utilityCabinets) {
        buildCabinet(builder, panel);
    }
};

const buildCompressorRoof = (builder, w, d) => {
    const {metal, box, pose, skin, level} = builder;
    const ridge = 1.621;
    const peak = 3.884;
    const eave = 2.856;
    const rise = peak - eave;
    box(metal, sand, 0, eave * 0.5 - 0.233, 0, w, eave + 0.466, d);

    for (const s of signs) {
        const length = d * 0.5 + 0.272 - s * ridge;
        const tilt = s * Math.atan2(rise, length);
        const mid = ridge + s * length * 0.5;
        const depth = Math.hypot(length, rise);
        const y = peak - rise * 0.5;
        box(metal, clay, 0, y, mid, w + 0.657, 0.133, depth + 0.045, 0, tilt);

        for (const side of signs) {
            box(metal, blue, side * (w * 0.5 + 0.321), y, mid, 0.076, 0.212, depth + 0.13, 0, tilt);
        }

        const u = s * w * 0.5;

        skin(metal, sand, [
            [
                [u, 2.811, -d * 0.5],
                [u, 2.811, d * 0.5],
            ],
            [
                [u, peak, ridge - 0.004],
                [u, peak, ridge + 0.004],
            ],
        ]);

        level(130);

        for (let i = 1; i < depth / 0.378; i++) {
            const t = (i * 0.378) / depth;

            box(
                metal,
                rust,
                0,
                peak + 0.087 - rise * t,
                ridge + s * length * t,
                w + 0.66,
                0.024,
                0.062,
                0,
                tilt,
            );
        }

        for (let h = 0.095; h < 2.89; h += 0.162) {
            box(metal, 0xb6_b0_9f, 0, h, s * d * 0.5, w, 0.034, 0.067);
            box(metal, 0xb6_b0_9f, s * w * 0.5, h, 0, 0.067, 0.034, d);
        }

        level();
    }

    box(metal, clay, 0, peak + 0.041, ridge, w + 0.738, 0.151, 0.139);
    box(metal, red, 0, 0.671, -d * 0.5 - 0.034, w, 0.098, 0.037);
    pose(-w * 0.5, 0, 0.212, PI / 2, () => buildSteelDoors(builder, 2.707, 2.239, tin));

    for (const x of [1.328, 4.982]) {
        box(metal, iron, x, 2.534, -d * 0.5 - 0.225, 0.073, 0.064, 0.576);
    }

    level(123);

    const line = builder.graphic(
        'railway-siding-mark',
        768,
        218,
        ctx => {
            ctx.strokeStyle = '#373631';
            ctx.lineWidth = 3.18;
            ctx.lineJoin = 'round';

            ctx.stroke(
                new Path2D(
                    'M86 184 C24 203 -18 135 45 63 S226 7 125 124 C180 81 153 197 99 191 L131 158 C201 236 258 174 211 137 Q327 203 261 92 Q188 -17 111 51 L66 141 L95 43 M366 156 Q310 218 298 136 Q272 -10 389 35 C471 51 482 199 405 177 Q341 136 340 83 Q360 191 510 187 M507 164 L525 29 Q579 7 574 118 L637 41 L607 166 Q635 117 659 157 L673 137 L712 169 M470 71 L561 66 L534 146 M624 62 L751 39 L707 50',
                ),
            );
        },
        true,
    );

    pose(-3.693, 0, -d * 0.5, PI, () =>
        builder.panel(line, 0xff_ff_ff, 0, 1.54, 0.065, 5.672, 1.431),
    );

    level();
};

const buildCompressorPod = builder => {
    const {box, metal, level, ground, pose} = builder;
    const [x, z, w, d, h] = compressorPod;

    pose(x, ground(x, z), z, 0, () => {
        box(metal, cream, 0, h * 0.5, 0, w, h, d);
        box(metal, tin, 0, h, 0, w + 0.123, 0.109, d + 0.084);
        box(metal, grey, 0, 0.026, 0, w + 0.091, 0.181, d + 0.046);
        box(metal, red, 0, 0.71, 0, w + 0.013, 0.062, d + 0.036);

        for (const s of signs) {
            pose(s * w * 0.5, 0.064, 0, (-s * PI) / 2, () => {
                buildSteelDoors(builder, d - 0.134, h - 0.139, tin);

                for (const u of [-0.566, 0.566]) {
                    box(metal, ash, u, 1.323, 0.152, 0.051, 2.597, 0.036);
                }

                box(metal, red, 0, 0.651, 0.105, d, 0.061, 0.041);
            });
        }

        level(136);

        for (let i = 0; i < 60; i++) {
            const u = w * ((i + 0.5) / 60 - 0.5);
            box(metal, sand, u, h * 0.5, -d * 0.5, 0.061, h - 0.085, 0.041);
        }

        level();

        pose(0, 0.071, -d * 0.5 - 0.037, PI, () => {
            for (const u of [-4.443, -2.262, 0.613, 4.676]) {
                const width = u > 4 ? 1.03 : 1.824;
                pose(u, 0, 0, 0, () => buildSteelDoors(builder, width, 2.121, cream));
                box(metal, red, u, 0.64, 0.123, width, 0.06, 0.044);
                buildVent(builder, u, 2.411, 0.061, width * 0.841);
            }
        });
    });
};

const buildReceivers = builder => {
    const {drum, rod, orb, metal, level, pose, ground} = builder;
    const y = ground(11.996, 0.622);

    pose(0, y, 0, 0, () => {
        for (const x of [9.754, 11.988, 14.222]) {
            drum(metal, grey, x, 0.123, 0.622, 0.421, 0.317, 0.451, 12);
            drum(metal, tin, x, 2.308, 0.622, 0.736, 3.994, 0.736, 18);
            drum(metal, red, x, 1.344, 0.622, 0.747, 0.123, 0.747, 18);

            for (const v of [0.313, 4.305]) {
                orb(metal, tin, x, v, 0.622, 0.735, 0.351, 0.735, 18);
            }

            drum(metal, ash, x, 4.762, 0.622, 0.071, 0.228, 0.088, 8);
            level(147);
            rod(metal, ash, [x, 3.971, 0.621], [x, 3.971, -1.312], 0.084);
            rod(metal, ash, [x, 0.409, -1.312], [x, 3.971, -1.312], 0.076);
            rod(metal, ash, [x, 0.409, -1.791], [x, 0.409, -1.312], 0.073);
            level();
        }

        for (let i = 0; i < 6; i++) {
            rod(
                metal,
                ash,
                [9.261, 0.318 + i * 0.137, -1.792],
                [14.68, 0.318 + i * 0.137, -1.792],
                0.09,
            );
        }

        for (const u of [9.459, 14.495]) {
            rod(metal, grey, [u, -0.171, -1.786], [u, 1.149, -1.786], 0.107);
        }
    });
};

export const buildCompressorHouse = (builder, {w, l}) => {
    buildCompressorRoof(builder, w, l);
    buildCompressorPod(builder);
    buildReceivers(builder);
    buildCabinet(builder, cableCabinet, true);
};
