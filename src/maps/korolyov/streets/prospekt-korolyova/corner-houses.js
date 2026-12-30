import {
    buildCondenser,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';

const {PI} = Math;

const grey = 0xbc_bf_c1,
    navy = 0x20_3d_65,
    steel = 0x53_5f_68;

// shallow mansard over the small business centre
export const buildKorolyova5V = (builder, building) => {
    const {box, metal, matte} = builder;
    const w = building.l;
    const d = building.w;
    const h = 3.724;
    const r = 2.919;

    const a = w * 0.5,
        v = d * 0.5;

    const pitch = 0.394;
    const inset = Math.tan(pitch) * r;

    box(
        metal,
        0x44_4b_54,
        0,
        h + r - 0.095,
        0,
        w - 2 * inset + 0.509,
        0.163,
        d - 2 * inset + 0.531,
    );

    const blue = 0x11_39_86;

    for (let i = 0; i < 4; i++) {
        const front = i === 0,
            len = i % 2 ? d : w,
            z = i % 2 ? a : v;

        builder.pose(0, 0, 0, PI * 0.5 * i, () => {
            builder.pose(0, 0, z, 0, () => {
                const n = front ? 7 : 6;
                const bay = len / n;
                box(builder.concrete, 0xa5_a3_9a, 0, 0.057, -0.084, len, 1.296, 0.19);

                for (let j = 0; j < n; j++) {
                    const x = (j + 0.5 - n * 0.5) * bay;
                    const door = front && (j === 3 || j === 5);

                    buildElevation(builder, {
                        w: bay,
                        x,
                        base: 0.617,
                        h: h - 0.617,
                        tile: wallFinish.siding,
                        kind: wallStyle.sash,
                        height: 1.756,
                        width: door ? 0 : 1.614,
                        color: 0xbe_bd_bc,
                        seed: j * 0.7751 + i * 0.142,
                    });

                    if (door) {
                        box(matte, 0x18_37_57, x, 1.694, 0.036, 1.722, 2.426, 0.086);
                        box(metal, blue, x, 1.703, 0.103, 1.548, 2.302, 0.067);
                        box(metal, 0xd3_c7_b1, x + 0.551, 1.678, 0.213, 0.047, 0.623, 0.123);
                        box(metal, navy, x - 1.337, 2.082, 0.054, 0.758, 0.277, 0.072);
                        box(metal, 0xc0_cd_de, x - 1.337, 2.083, 0.112, 0.546, 0.111, 0.044);

                        if (j === 3) {
                            addAddressPlate(builder, 'проспект Королёва', '5В', x - 1.775, 2.776);
                        }
                    }

                    if (front && j <= 2 && j >= 1) {
                        box(metal, 0xa7_c6_66, x + 0.448, 2.176, 0.059, 0.641, 1.547, 0.035);
                        box(metal, 0xe5_e1_d8, x, 3.271, 0.088, 2.673, 0.668, 0.211);
                    }
                }

                box(metal, steel, 0, h + 0.067, 0.152, len + 0.577, 0.157, 0.304);
                const e = len * 0.5 + 0.227;
                const pane = (u, k, t) => [u, h + t * r, 0.227 - t * inset, k * 0.514, t * 1.013];
                const mat = metal;

                builder.skin(mat, 0x38_48_67, [
                    [pane(-e, 0, 0), pane(e, e * 2, 0)],
                    [pane(-e + inset, inset, 1), pane(e - inset, e * 2 - inset, 1)],
                ]);

                box(
                    metal,
                    0xa1_a3_a2,
                    0,
                    h + r - 0.015,
                    0.234 - inset,
                    len - inset * 2 + 0.519,
                    0.102,
                    0.107,
                );

                const m = i % 2 ? 7 : 6;

                for (let j = 0; j < m; j++) {
                    const x = ((j + 0.5 - m * 0.5) * (len - 2.214)) / m;
                    const depth = 0.81;
                    const lo = h + 0.383;
                    box(matte, 0x45_49_5b, x, lo + 1.052, -0.486, 1.186, 2.167, depth);

                    buildElevation(builder, {
                        x,
                        z: -0.064,
                        base: lo,
                        w: 1.132,
                        h: 2.079,
                        kind: wallStyle.sash,
                        tile: wallFinish.metal,
                        color: grey,
                        seed: i * 0.674 + j * 0.433,
                        width: 0.934,
                        height: 1.969,
                    });

                    box(metal, 0x44_52_65, x, lo + 2.113, -0.486, 1.282, 0.102, 1.138);
                    box(metal, grey, x, lo, -0.094, 1.32, 0.113, 0.291);
                }

                if (!front) {
                    if (i % 2) {
                        buildCondenser(builder, -4.417, 3.199, 0.035);
                    }

                    return;
                }

                box(metal, 0x86_93_9c, 3.43, 3.204, 1.517, 10.368, 0.193, 3.466);
                box(metal, 0x79_86_92, 3.426, 3.549, 3.236, 10.426, 0.657, 0.182);

                for (const x of [-1.527, 8.409]) {
                    box(metal, steel, x, 1.546, 3.066, 0.133, 3.318, 0.123);
                }

                box(builder.concrete, 0xc6_b8_98, 3.461, 0.084, 1.552, 9.441, 0.792, 3.144);

                for (let j = 0; j < 3; j++) {
                    box(
                        builder.concrete,
                        0xb7_af_9b,
                        3.461,
                        0.294 - j * 0.149,
                        3.292 + 0.307 * j,
                        8.631,
                        0.202,
                        0.324,
                    );
                }

                for (const x of [-3.187, 3.401]) {
                    box(
                        builder.lamp,
                        builder.light(0xff_ef_d7),
                        3.461 + x,
                        3.084,
                        1.722,
                        0.744,
                        0.056,
                        0.354,
                    );
                }

                builder.level(142);

                for (let j = -29; j <= 29; j++) {
                    box(metal, 0x5e_66_71, 3.426 + j * 0.176, 3.538, 3.333, 0.039, 0.614, 0.034);
                }

                builder.level();
            });
        });
    }
};

const getIsProjecting = (i, j, n) => {
    if (i === 8) {
        return j % 3 === 0;
    }

    return i === 7 ? j === 3 : j === 2 || j === n - 3;
};

// the wide bow on the south-east corner follows all twelve edges of the survey
export const buildKorolyova3G = (builder, building) => {
    const {box, metal, matte} = builder;
    const front = 0xea_d6_ac;
    const pink = 0xdd_a2_7c;
    const cream = 0xec_c8_90;
    const scarlet = 0xb6_4c_34;

    const corner = [
        [-12.27, 1.08],
        [-8.24, -2.58],
        [-3.23, 2.8],
        [3.89, -3.25],
        [3.71, -15.37],
        [9.51, -15.16],
        [9.7, -20.66],
        [24.77, -19.33],
        [23.37, 6.14],
        [6.65, 20.66],
        [-24.77, 20.66],
        [-23.47, 0.69],
    ];

    const dy = 3.04;
    const base = 1.36;
    const above = base + dy;
    const top = base + dy * 8;

    buildArcadeShell(
        builder,
        corner,
        top,
        cream,
        (i, w, y) => {
            const main = i >= 7 && i <= 10;

            const n = Math.max(Math.round(w / 3.719), 1),
                pitch = w / n;

            buildElevation(builder, {
                w,
                base: -0.612,
                h: base + 0.624,
                width: 0,
                z: 0.075,
                color: 0x97_70_5c,
                tile: wallFinish.clinker,
            });

            box(matte, scarlet, 0, base, 0.064, w, 0.239, 0.181);
            box(matte, scarlet, 0, above, 0.083, w, 0.261, 0.271);
            const door = i === 3 || i === 11;

            for (let j = 0; j < n; j++) {
                const x = (j + 0.5 - n * 0.5) * pitch;
                const entry = door && j === Math.floor(n / 2);

                const projecting = main && getIsProjecting(i, j, n);

                const seed = i * 0.648 + j * 0.18843;

                let selectedWidth;

                if (entry) {
                    selectedWidth = 0;
                } else {
                    selectedWidth = j % 2 ? 1.531 : 2.169;
                }

                buildElevation(builder, {
                    w: pitch,
                    x,
                    z: 0.067,
                    base,
                    h: dy,
                    width: selectedWidth,
                    color: j % 2 ? 0xef_bc_7c : cream,
                    seed,
                    tile: wallFinish.stack,
                });

                if (entry) {
                    box(matte, steel, x, y + 1.371, 0.153, 1.891, 2.846, 0.346);
                    box(builder.concrete, 0xbd_b9_b3, x, y + 0.019, 0.733, 2.556, 0.303, 1.61);
                    box(metal, 0x76_42_38, x, y + 2.956, 0.816, 2.882, 0.166, 1.814);

                    box(
                        builder.lamp,
                        builder.light(0xff_e6_c1),
                        x,
                        y + 2.837,
                        0.814,
                        0.571,
                        0.091,
                        0.216,
                    );
                }

                if (projecting) {
                    buildElevation(builder, {
                        w: pitch,
                        x,
                        z: 1.072,
                        kind: wallStyle.veranda,
                        n: 2,
                        rows: 7,
                        h: dy,
                        width: pitch * 0.5 - 0.057,
                        height: 1.829,
                        base: above,
                        color: pink,
                        seed,
                        tile: wallFinish.silicate,
                    });

                    for (const s of [-1, 1]) {
                        builder.pose(x + s * pitch * 0.5, 0, 0.534, -s * PI * 0.5, () => {
                            buildElevation(builder, {
                                w: 1.083,
                                kind: wallStyle.verandaSide,
                                rows: 7,
                                h: dy,
                                width: 0.941,
                                height: 1.811,
                                base: above,
                                color: pink,
                                tile: wallFinish.stack,
                                seed,
                            });
                        });
                    }

                    for (const l of [0, 7]) {
                        box(
                            builder.concrete,
                            cream,
                            x,
                            above + dy * l,
                            0.538,
                            pitch + 0.111,
                            0.157,
                            1.174,
                        );
                    }

                    for (let l = 1; l < 7; l++) {
                        box(
                            metal,
                            0xb8_a9_99,
                            x,
                            above + l * dy,
                            1.072,
                            pitch + 0.074,
                            0.107,
                            0.166,
                        );
                    }
                } else {
                    buildElevation(builder, {
                        w: pitch,
                        x,
                        z: 0.082,
                        base: above,
                        h: dy,
                        rows: 7,
                        width: j % 2 ? 1.587 : 2.281,
                        height: 1.585,
                        color: main && j % 3 !== 0 ? front : cream,
                        seed,
                        tile: wallFinish.silicate,
                    });

                    if (j % 3 === 0) {
                        buildCondenser(builder, x, above + ((j + 2) % 7) * dy + 0.417, 0.122);
                    }
                }

                if (main && j % 3 === 0) {
                    const edge = x - pitch * 0.5;

                    for (let k = 0; k < 8; k++) {
                        box(
                            matte,
                            k % 2 ? scarlet : 0xdf_80_51,
                            edge,
                            base + (k + 0.5) * dy,
                            0.163,
                            0.449,
                            dy,
                            0.234,
                        );
                    }
                }
            }

            for (let j = 1; j < 8; j++) {
                box(
                    matte,
                    j === 1 || j === 6 ? scarlet : 0xe9_a4_75,
                    0,
                    base + j * dy,
                    0.147,
                    w,
                    0.113,
                    0.159,
                );
            }

            if (i === 9) {
                addAddressPlate(
                    builder,
                    building.street,
                    building.number,
                    w * 0.5 - 1.649,
                    3.749,
                    0.183,
                );
            }

            if (i === 7 || i === 10) {
                buildRainPipe(builder, 1.129 - w * 0.5, top, 0.242);
            }
        },
        0xba_a4_85,
    );

    for (const [x, z, a] of [
        [-8.389, 10.149, 0],
        [12.836, -4.343, -PI * 0.5],
    ]) {
        box(builder.brick, cream, x, top + 0.955, z, 6.141, 1.927, 5.114, a);
        box(metal, grey, x, top + 1.997, z, 6.559, 0.131, 5.724, a);

        for (const s of [-1, 1]) {
            box(
                builder.concrete,
                0xe0_d4_c4,
                x + s * 3.472,
                top + 0.49,
                z + s * 4.178,
                1.941,
                1.025,
                1.173,
            );
        }
    }
};
