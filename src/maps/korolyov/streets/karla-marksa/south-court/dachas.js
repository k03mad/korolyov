import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildResidentialSign} from '../../../../../city/infrastructure/residential-sign.js';

import {gardenGate, gasCabinet, zoneSigns} from './dachas-plan.js';

const {PI} = Math;
const sides = [-1, 1];
const white = 0xe5_e1_d5;
const slate = 0x9b_9e_9d;
const zinc = 0x71_72_70;
const shade = 0x39_37_32;
const trim = 0xca_c5_b4;

const buildAttic = (builder, eave, peak, d, tint, wing) => {
    const {box, metal, matte} = builder;

    builder.skin(
        matte,
        tint,
        [
            [
                [-d / 2, eave - 0.18, 0],
                [d / 2, eave - 0.18, 0],
            ],
            [
                [-0.002, peak - 0.131, 0],
                [0.002, peak - 0.131, 0],
            ],
        ],
        true,
    );

    const y = eave + (wing ? 0.435 : 0.778);
    const w = wing ? 0.911 : 1.518;
    const h = wing ? 0.996 : 1.286;
    box(matte, wing ? shade : white, 0, y, 0.043, w + 0.133, h + 0.092, 0.094);
    box(builder.glass, 0x41_4c_4e, 0, y, 0.106, w, h, 0.048);

    for (const dir of sides) {
        box(matte, white, (dir * w) / 2, y, 0.126, 0.095, h + 0.211, 0.122);

        if (!wing) {
            box(matte, white, (dir * w) / 6, y, 0.129, 0.049, h, 0.052);
        }

        builder.rod(
            matte,
            trim,
            [0, peak - 0.137, 0.126],
            [dir * d * 0.49, eave - 0.081, 0.124],
            0.139,
            0.168,
            5,
        );
    }

    box(metal, white, 0, y - h * 0.5, 0.117, w + 0.289, 0.079, 0.221);
    box(matte, white, 0, y + h * 0.5, 0.118, w + 0.226, 0.1, 0.133);

    if (!wing) {
        box(matte, white, 0, y + 0.188, 0.148, w, 0.047, 0.056);
    }

    builder.level(164);

    for (let i = -21; i <= 21; i++) {
        const x = (i * d) / 44;
        const span = (peak - eave) * (1 - (2 * Math.abs(x)) / d) - 0.335;

        if (Math.abs(x) > w * 0.5 + 0.131 && span > 0.08) {
            box(matte, tint, x, eave + span * 0.5, 0.008, 0.024, span, 0.041);
        }
    }

    builder.level();
};

const buildTimberPart = (builder, w, d, wing) => {
    const {box, metal, matte, pose} = builder;
    const h = wing ? 3.148 : 3.694;
    const peak = wing ? 5.09 : 6.444;
    const tint = wing ? 0x71_8a_73 : 0xbe_a5_74;

    const wall = {
        base: 0.362,
        h: h - 0.25,
        width: 1.072,
        height: 1.429,
        tile: wallFinish.timber,
        kind: wallStyle.sash,
        color: tint,
    };

    buildGabledRoof(builder, w + 0.624, d + 0.596, h, peak, wing ? 0x86_8e_8d : slate, trim, false);

    for (const dir of sides) {
        pose(0, 0, dir * d * 0.5, dir === 1 ? 0 : PI, () => {
            box(builder.concrete, 0x79_6e_64, 0, -0.241, -0.051, w + 0.034, 1.263, 0.147);
            buildElevation(builder, {...wall, w, n: wing ? 4 : 5});
            box(matte, trim, 0, h - 0.044, 0, w + 0.103, 0.134, 0.191);

            for (const k of sides) {
                box(matte, trim, k * (w * 0.5 - 0.079), h / 2, 0.036, 0.161, h, 0.143);
            }
        });

        pose((dir * w) / 2, 0, 0, -dir * PI * 0.5, () => {
            box(builder.concrete, 0x79_6e_64, 0, -0.243, -0.067, d, 1.242, 0.16);
            buildElevation(builder, {...wall, w: d, n: wing ? 2 : 3});
            buildAttic(builder, h, peak, d, tint, wing);
            box(matte, trim, 0, h - 0.057, 0.061, d + 0.162, 0.149, 0.184);
        });
    }

    if (wing) {
        return;
    }

    const x = 1.301;
    box(metal, 0x83_49_35, x, h + 1.153, 2.184, 2.105, 1.018, 1.804);
    box(matte, white, x, h + 1.222, 3.126, 1.702, 0.773, 0.102);

    for (const dir of sides) {
        box(builder.glass, 0x46_50_54, x + dir * 0.395, h + 1.224, 3.191, 0.706, 0.633, 0.056);
    }

    box(metal, 0x9f_5c_42, x, h + 1.815, 2.295, 2.414, 0.083, 2.274, 0, 0.219);
    box(builder.concrete, 0x9e_58_3f, -w * 0.34, peak - 0.411, 1.285, 0.763, 1.913, 0.648);
    box(metal, shade, -w * 0.34, peak + 0.556, 1.285, 0.884, 0.079, 0.775);
};

const buildWing = (builder, b) => buildTimberPart(builder, b.w, b.l, true);

// под одной оградой сохранился деревянный объём с мезонином и более поздний двухэтажный корпус
const buildMarksa10A = (builder, b) => {
    const w = b.l;
    const d = b.w - 8.474;
    const {box, pose, metal, concrete} = builder;
    pose(0, 0, d / 2, 0, () => buildTimberPart(builder, w, 8.474, false));

    pose(0, 0, -4.237, 0, () => {
        const h = 6.619;
        box(concrete, 0xbd_b7_ac, 0, -0.164, 0, w, 1.209, d);
        box(concrete, white, 0, h - 0.024, 0, w, 0.413, d);
        box(metal, zinc, 0, h + 0.176, 0, w + 0.173, 0.109, d + 0.197);

        for (const dir of sides) {
            for (const end of [true, false]) {
                const turn = dir === 1 ? 0 : PI;
                const span = end ? d : w;
                const color = end && dir === 1 ? 0xe5_e4_de : 0xbf_ba_ae;

                pose(
                    end ? dir * w * 0.5 : 0,
                    0,
                    end ? 0 : dir * d * 0.5,
                    end ? -dir * PI * 0.5 : turn,
                    () => {
                        const surface = {
                            w: span,
                            h: 3.094,
                            rows: 2,
                            base: 0.371,
                            height: 1.444,
                            n: end && dir === 1 ? 3 : 4,
                            width: 1.216,
                            tile: wallFinish.silicate,
                            seed: b.seed + dir * 0.063,
                            color,
                        };

                        if (!end && dir === 1) {
                            buildElevation(builder, {
                                ...surface,
                                rows: 1,
                                h: 2.556,
                                base: 3.951,
                                width: 0,
                            });

                            return;
                        }

                        buildElevation(builder, surface);

                        if (end && dir === 1) {
                            const x = -span / 3;
                            box(metal, trim, x, 1.477, 0.059, 1.778, 2.566, 0.128);
                            box(metal, 0x68_48_37, x, 1.419, 0.133, 1.505, 2.356, 0.078);
                            box(metal, 0x96_4d_36, x, 2.852, 0.884, 2.947, 0.143, 1.901, 0, 0.132);
                            box(metal, 0xce_cb_bc, 3.684, 2.256, 0.302, 0.951, 0.644, 0.56);
                        }
                    },
                );
            }
        }

        for (const z of [-3.61, 1.458]) {
            box(metal, 0x9a_91_82, -0.445, h + 0.556, z, 0.914, 0.885, 0.768);
            box(metal, zinc, -0.445, h + 1.036, z, 1.075, 0.117, 0.927);
        }
    });
};

const buildGate = builder => {
    const {box, metal} = builder;
    const brown = 0x65_33_2f;
    const x = 2.915;

    for (const u of [-3.47, 2.36, 3.47]) {
        const y = builder.ground(u, 0);
        box(metal, brown, u, y + 1.335, 0, 0.152, 3.061, 0.183);
    }

    const y = builder.ground(x, 0);
    box(metal, 0x47_41_39, x, y + 1.633, 0.123, 0.429, 0.398, 0.152);
    box(metal, 0x93_8f_82, x - 0.415, y + 1.004, 0.155, 0.051, 0.224, 0.097);
    box(metal, 0x92_1a_1d, 2.359, y + 2.641, 0.153, 0.231, 0.269, 0.191);
    box(metal, brown, -0.555, y + 2.807, 0.02, 5.83, 0.069, 0.078);
    builder.level(173);

    for (let i = 1; i < 34; i++) {
        const u = -3.47 + (i * 5.83) / 34;
        box(metal, brown, u, y + 2.391, 0.009, 0.036, 0.791, 0.044);
    }

    builder.level();
};

const buildCabinet = ({box, metal}) => {
    const yellow = 0xcb_9c_29;
    box(metal, yellow, 0, 0.946, 0, 2.351, 1.138, 0.824);
    box(metal, 0xc0_bb_a3, 0, 1.54, 0, 2.401, 0.074, 0.951);

    for (const dir of sides) {
        box(metal, 0xca_c9_ba, dir * 0.573, 0.941, 0.41, 1.102, 0.982, 0.041);
        box(metal, yellow, dir * 1.011, 0.166, 0.03, 0.072, 0.617, 0.089);
    }
};

export const registerGardenHouses = (block, site, frame, court) => {
    block(2413, buildMarksa10A, -PI * 0.5, 817);
    block(15_187, buildWing, 0, 635);

    for (const [x, z] of zoneSigns) {
        site(frame(...court.at(x, z), court.a - PI * 0.5), buildResidentialSign, 275, 2);
    }

    for (const [[x, z, a], build] of [
        [gardenGate, buildGate],
        [gasCabinet, buildCabinet],
    ]) {
        site(frame(...court.at(x, z), court.a + a), build, 286, 5);
    }
};
