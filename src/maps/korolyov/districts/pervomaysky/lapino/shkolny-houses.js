import {
    addAddressPlate,
    buildBalconies,
    buildPlinth,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';
import {casements, tracedWalls} from '../../../buildings/facades/civic-facades.js';
import {createMillWindow} from '../mill-quarter.js';

import {buildEstateWing} from './estate-wing.js';
import {buildLapinoPickup} from './pickup-point.js';
import {buildShkolnyWorks} from './yard-works.js';

const concrete = 0x81_7b_72,
    roof = 0x66_46_44;

const cream = 0xe6_d6_c1,
    slate = 0x67_68_63,
    yellow = 0xc1_9a_4e;

const balcony = (builder, x, w, s, variant) => {
    const paints =
        s < 0
            ? [0x87_87_86, 0x71_4e_41, 0xd1_93_79, 0xd3_ac_4c]
            : [yellow, 0xe3_aa_49, yellow, 0xb1_90_4e];

    for (let i = 0; i < 4; i++) {
        buildBalconies(builder, {
            x,
            z: 0.158,
            w,
            n: 4,
            base: 0.398 + i * 3.018,
            h: 3.018,
            rows: 1,
            color: paints[variant ? 3 - i : i],
            kind: wallStyle.balcony,
            seed: x * 1.783 - i,
            depth: 1.021,
        });

        const tint = paints[variant ? 3 - i : i];
        const y = 0.885 + i * 3.018;
        builder.box(builder.matte, tint, x, y, 1.197, w, 0.968, 0.079);

        for (const sign of [-1, 1]) {
            builder.box(builder.matte, tint, x + sign * w * 0.495, y, 0.679, 0.093, 0.956, 1.037);
        }

        builder.level(137);

        for (let l = -9; l <= 9; l++) {
            builder.box(builder.metal, tint, x + l * 0.203, y, 1.248, 0.051, 0.935, 0.047);
        }

        builder.level();
    }
};

const entrance = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0xba_a9_95, 0, 1.346, 0.154, 2.911, 2.714, 0.257);
    box(metal, 0x63_3f_3a, 0.291, 1.228, 0.301, 1.427, 2.354, 0.189);
    box(metal, 0x8c_87_7f, -0.239, 1.147, 0.445, 0.043, 0.331, 0.064);
    box(metal, 0x47_43_46, 0, 2.696, 0.948, 3.686, 0.151, 2.147, 0, 0.077);
    box(builder.concrete, concrete, 0, 0.042, 0.893, 3.797, 0.178, 1.958);
    box(matte, 0xea_e3_d5, -0.921, 1.834, 0.294, 0.419, 0.313, 0.047);
};

const fourStoreys = (builder, b) => {
    const {box, metal, matte} = builder;
    const variant = b.id === 9645;
    const tint = variant ? 0xdd_cd_b9 : cream;

    tracedWalls(
        builder,
        b,
        12.651,
        cream,
        (i, w) => {
            const common = {
                h: 3.018,
                tile: wallFinish.whiteBrick,
                color: tint,
                width: 1.476,
                height: 1.475,
                kind: wallStyle.flat,
                base: 0.396,
                rows: 4,
            };

            buildPlinth(builder, w, 0.112, 0.474, -0.749, concrete);

            if (i % 2 === 0) {
                for (const s of [-1, 1]) {
                    const span = w * 0.5 - 1.837;
                    const x = s * (w * 0.25 + 0.916);

                    buildElevation(builder, {
                        ...common,
                        w: span,
                        x,
                        z: 0.069,
                        n: 3,
                        seed: i - s * 1.561,
                    });

                    balcony(builder, s * (w * 0.5 - 2.013), 3.906, s, variant);
                }

                if (i === 0) {
                    buildElevation(builder, {...common, w: 3.674, z: 0.048, width: 0});

                    buildElevation(builder, {
                        ...common,
                        w: 3.674,
                        z: 0.069,
                        n: 1,
                        height: 0.794,
                        base: 2.144,
                        rows: 3,
                    });

                    entrance(builder);

                    addAddressPlate(
                        builder,
                        variant ? 'Школьный тупик' : 'Речная',
                        b.number,
                        2.729,
                        3.31,
                        0.191,
                    );
                } else {
                    buildElevation(builder, {...common, w: 3.674, z: 0.069, n: 1});
                }
            } else {
                buildElevation(builder, {...common, w, z: 0.07, n: 4, seed: i * 1.389});
            }

            box(matte, 0xce_bb_9b, 0, 12.519, 0.052, w + 0.104, 0.368, 0.271);
            box(metal, roof, 0, 12.776, 0.088, w + 0.152, 0.179, 0.391);

            for (let j = -1; j <= 1; j++) {
                box(matte, 0x49_44_45, j * w * 0.287, 12.38, 0.203, 0.241, 0.154, 0.068);
            }
        },
        roof,
    );

    for (const s of [-1, 1]) {
        for (const z of [-3.016, 3.477]) {
            box(builder.cream, 0xb7_92_73, s * 7.849, 13.139, z, 0.687, 1.015, 0.839);
            box(metal, roof, s * 7.849, 13.702, z, 0.804, 0.151, 0.989);
        }
    }
};

const cottage = (builder, b) => {
    const {box, metal, matte} = builder;
    const windows = createMillWindow(builder);
    const siding = 0xde_d7_b7;

    tracedWalls(builder, b, 3.938, siding, (i, w) => {
        const gable = i === 1 || i === 3;

        casements(builder, 0, 0.058, w, 1, {
            n: gable ? 3 : 4,
            tint: siding,
            tile: wallFinish.painted,
            base: 0.399,
            h: 3.271,
            width: 2.076,
            height: 1.631,
            kind: wallStyle.flat,
        });

        if (gable) {
            builder.skin(matte, siding, [
                [
                    [-w * 0.5, 3.817, 0],
                    [w * 0.5, 3.817, 0],
                ],
                [
                    [-0.001, 8.231, 0],
                    [0.001, 8.231, 0],
                ],
            ]);

            windows(0, 6.12, 0.065, 1.847, 1.316, 0, 0xe8_ed_eb, 2, 0);
            builder.level(158);

            for (let j = 0; j < 20; j++) {
                box(
                    metal,
                    0xbc_b7_99,
                    0,
                    4.027 + 0.209 * j,
                    0.041,
                    w * (1 - (j + 0.41) / 20),
                    0.018,
                    0.03,
                );
            }

            builder.level();
        }

        if (i === 0) {
            addAddressPlate(builder, 'Школьный тупик', '1', 4.72, 2.823, 0.217);
        }
    });

    for (const s of [-1, 1]) {
        box(metal, slate, 0, 6.047, s * 3.688, 17.119, 0.175, 8.783, 0, s * 0.553);
    }

    box(builder.brick, cream, 2.722, 8.033, 0.691, 0.666, 1.513, 0.674);
};

const outhouse = (builder, b) => {
    const old = b.id === 9664;
    const facade = old ? 3 : 0;
    const {box, metal} = builder;

    tracedWalls(builder, b, b.height, concrete, (i, w) => {
        buildElevation(builder, {
            w,
            z: 0.061,
            base: 0,
            h: b.height,
            width: 0,
            tile: wallFinish.flaking,
            color: old ? 0x85_85_73 : 0xaa_9e_84,
        });

        if (i === facade) {
            const n = Math.max(2, Math.floor(w / 3.366));

            for (let j = 0; j < n; j++) {
                const x = w * ((j + 0.5) / n - 0.5);

                buildShutter(
                    builder,
                    x,
                    0.161,
                    w / n - 0.358,
                    0.019,
                    2.658,
                    j === 1 ? 0x72_54_41 : slate,
                );
            }

            if (b.id === 9663) {
                addAddressPlate(builder, 'Школьный тупик', '6А', -w * 0.4, 3.024, 0.197);
            }
        }

        if (i === 2 && old) {
            createMillWindow(builder)(0, 4.393, 0.087, 1.113, 1.578, 0, slate, 2);
        }
    });

    if (old) {
        buildHippedRoof(builder, b.w, b.l, b.height, {
            hip: 0.058,
            lift: 2.864,
            tint: slate,
            flues: 1,
            guards: false,
        });

        for (const s of [-1, 1]) {
            builder.pose(s * b.w * 0.5, 0, 0, -s * Math.PI * 0.5, () => {
                builder.skin(builder.matte, 0xbd_aa_7f, [
                    [
                        [-3.195, 3.046, 0.011],
                        [3.195, 3.046, 0.011],
                    ],
                    [
                        [-0.003, 5.968, 0.011],
                        [0.003, 5.968, 0.011],
                    ],
                ]);
            });
        }
    } else {
        box(metal, slate, 0, b.height + 0.175, 0, b.w + 0.417, 0.187, b.l + 0.53, 0, 0.049);
    }
};

export const registerShkolnyHouses = (block, site) => {
    block(9642, buildLapinoPickup);
    block(9646, buildEstateWing);
    block(9645, fourStoreys);
    block(9644, fourStoreys);
    block(9650, cottage);

    for (const id of [9663, 9664, 9665]) {
        block(id, outhouse);
    }

    buildShkolnyWorks(site);
};
