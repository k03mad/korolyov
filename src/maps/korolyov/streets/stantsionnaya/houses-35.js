import {
    addAddressPlate,
    buildBalconies,
    buildPlinth,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildAirConditioner} from '../../../../city/architecture/shopfronts/fixtures.js';

const {PI} = Math;
const concrete = 0x9a_91_82;
const cream = 0xf2_e7_ca;
const tile = wallFinish.stucco;
const iron = 0x51_47_43;
const h = 2.946;
const base = 0.488;

const entry = (builder, x, z, bay, tone) => {
    const {box, metal, lamp, light} = builder;

    builder.pose(x, 0, z, 0, () => {
        buildElevation(builder, {
            w: 3.573,
            z: 0.034,
            h: (3 * h) / 2,
            base: 3.161,
            n: 1,
            rows: 2,
            tile,
            kind: wallStyle.stairwell,
            width: 1.291,
            height: 2.464,
            color: tone,
            seed: bay + 0.893,
        });

        box(builder.matte, tone, 0, 1.583, 0.041, 3.575, 3.235, 0.052);
        box(metal, 0x4c_42_3e, 0, 1.231, 0.111, 1.394, 2.294, 0.128);
        box(metal, 0x72_5c_54, 0, 1.229, 0.194, 1.183, 2.19, 0.058);
        box(metal, 0x47_38_30, 0.389, 1.133, 0.238, 0.056, 0.326, 0.054);
        box(metal, iron, 0.877, 1.336, 0.206, 0.177, 0.259, 0.083);
        box(builder.concrete, concrete, 0, -0.047, 0.502, 2.13, 0.451, 1.099);
        box(builder.concrete, concrete, 0, -0.095, 1.184, 2.182, 0.299, 0.346);
        box(metal, iron, 0, 2.782, 0.561, 1.667, 0.077, 1.243, 0, 0.059);

        for (const s of [-1, 1]) {
            box(metal, iron, s * 0.945, 2.652, 0.554, 0.388, 0.083, 1.229, 0, 0.068, -s * 0.721);
            builder.rod(metal, iron, [s * 0.913, 1.881, 0.098], [s * 0.913, 2.628, 1.021], 0.057);
        }

        box(lamp, light(0xff_df_ae), 0, 2.488, 0.103, 0.193, 0.119, 0.099);
    });
};

const balconies = (builder, x, z, stack, isRenovated) => {
    const {box, matte} = builder;
    const finishes = [0xa6_b4_ae, 0xa1_a8_a5, 0xab_ba_bf, 0xa5_a9_a1, 0x8e_9f_a7, 0x9d_ae_b3];

    for (let i = 1; i < 4; i++) {
        const color = finishes[(stack + i * 2) % 6];
        const start = base + h * i;
        const glazed = (i + 2 * stack) % 4 !== 2;

        buildBalconies(builder, {
            x,
            z,
            w: 3.091,
            n: 3,
            base: start,
            h,
            rows: 1,
            color,
            seed: stack * 3.49 + i * 0.797,
            kind: glazed ? wallStyle.balcony : wallStyle.return,
            depth: 0.937,
            sides: glazed,
        });

        box(matte, color, x, start + 0.568, z + 0.97, 3.146, 0.992, 0.079);

        box(
            matte,
            isRenovated ? 0xed_d2_82 : 0xbd_bb_ae,
            x,
            start + 0.091,
            z + 0.506,
            3.174,
            0.161,
            1.083,
        );

        if (!glazed) {
            for (const s of [-1, 1]) {
                box(matte, color, x + s * 1.52, start + 0.584, z + 0.499, 0.092, 0.981, 0.917);
            }
        }
    }
};

export const buildStantsionnaya35 = (builder, b) => {
    const {w, l} = b;
    const renovated = b.id === 8631;
    const cladding = renovated ? tile : wallFinish.whiteBrick;
    const tone = renovated ? cream : 0xda_d2_bf;
    const accent = renovated ? 0xaf_99_8d : 0xc2_ba_a6;
    const top = base + 4 * h;
    const {box, matte, metal} = builder;
    box(matte, tone, 0, top / 2, 0, w - 0.017, top, l - 0.017);

    buildHippedRoof(builder, w, l, top + 0.564, {
        hip: 6.16,
        lift: 1.594,
        tint: renovated ? 0x89_8d_86 : 0xbb_c0_bf,
        flues: 6,
        flue: 0xca_c5_b8,
    });

    const step = w / 3;

    for (const s of [-1, 1]) {
        builder.pose(0, 0, (s * l) / 2, s > 0 ? 0 : PI, () => {
            const front = s > 0;
            buildPlinth(builder, w, 0.015, base, -0.64, concrete);
            box(matte, tone, 0, top + 0.205, 0.047, w + 0.16, 0.528, 0.117);
            box(metal, 0x91_8c_84, 0, top + 0.476, 0.101, w + 0.376, 0.083, 0.251);

            if (front) {
                box(metal, 0xc3_a0_58, 0, 3.245, 0.174, w + 0.13, 0.086, 0.088);
            }

            for (let i = 0; i < 3; i++) {
                const x = (i - 1) * step;

                if (front) {
                    entry(builder, x, 0.099, i, accent);
                } else {
                    buildElevation(builder, {
                        w: 3.569,
                        x,
                        n: 1,
                        base,
                        h,
                        rows: 4,
                        width: 1.658,
                        height: 1.466,
                        tile: cladding,
                        color: tone,
                        seed: i * 0.818,
                    });
                }

                for (const t of [-1, 1]) {
                    const side = (step - 3.558) * 0.5;
                    const u = x + t * (side * 0.5 + 1.782);

                    for (let floor = 0; floor < 4; floor++) {
                        const paint = renovated && floor === 0 ? accent : tone;

                        buildElevation(builder, {
                            w: side,
                            x: u,
                            n: 2,
                            z: 0.009,
                            base: base + h * floor,
                            h,
                            rows: 1,
                            width: 1.768,
                            height: 1.52,
                            tile: cladding,
                            color: paint,
                            seed: i * 0.989 + t * 0.278 + floor * 1.735,
                        });
                    }

                    if (front) {
                        balconies(
                            builder,
                            x + t * (1.794 + side * 0.75),
                            0.045,
                            i * 2 + (t + 1) / 2,
                            renovated,
                        );
                    }
                }
            }

            for (let i = 0; i <= 3; i++) {
                const x = step * (i - 1.5);
                buildRainPipe(builder, x * 0.983, top + 0.541, 0.153, 0.426);

                if (i === 1 || i === 2) {
                    buildAirConditioner(builder, x - 1.234, 3.865, 0.201);
                }
            }

            for (const t of [-1, 1]) {
                box(matte, accent, t * (w / 2 - 0.293), top / 2, 0.081, 0.582, top, 0.106);
            }

            if (front) {
                addAddressPlate(builder, 'Станционная', b.number, step - 3.236, 3.794, 0.21);
            }
        });

        builder.pose((s * w) / 2, 0, 0, (-s * PI) / 2, () => {
            buildPlinth(builder, l, 0.015, base, -0.641, concrete);

            buildElevation(builder, {
                w: l,
                n: 1,
                base,
                h,
                rows: 4,
                tile: cladding,
                width: 0,
                height: 0,
                color: tone,
            });

            box(matte, accent, 0, top + 0.213, 0.043, l + 0.108, 0.497, 0.141);

            for (const t of [-1, 1]) {
                box(matte, accent, t * (l / 2 - 0.398), top / 2, 0.071, 0.797, top, 0.098);
            }
        });
    }
};
