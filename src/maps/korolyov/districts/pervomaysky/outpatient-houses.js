import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

const roof = 0x74_77_75;
const white = 0xee_e7_d6;
const frame = 0x78_4c_38;
const buff = 0xe6_d9_92;
const terracotta = 0xc2_82_69;

const doorway = (builder, x, z, h, color) => {
    const {box, metal} = builder;
    box(metal, color, x, 1.364 + h, z, 1.617, 2.748, 0.223);
    box(metal, 0x35_39_34, x + 0.25, 1.369 + h, z + 0.129, 0.028, 2.712, 0.053);
    box(metal, 0xa9_a8_9a, x + 0.136, 1.133 + h, z + 0.188, 0.059, 0.31, 0.101);

    builder.pose(x, 0, z + 0.577, Math.PI * 0.5, () =>
        buildGabledRoof(builder, 2.424, 2.453, h + 2.883, h + 3.379, roof, 0x42_43_41),
    );
};

const timberWindow = (builder, x, triangular) => {
    const {box, matte} = builder;

    casements(builder, x, 0.157, 1.779, 1, {
        n: 1,
        width: 1.101,
        height: 2.433,
        base: 0.597,
        h: 3.376,
        tint: 0xd9_c4_aa,
        tile: wallFinish.siding,
        kind: wallStyle.transom,
        cap: 0.382,
        plinth: frame,
    });

    for (const s of [-1, 1]) {
        box(matte, frame, x + s * 0.631, 2.258, 0.241, 0.164, 2.817, 0.189);

        if (triangular) {
            box(matte, frame, x + s * 0.346, 3.892, 0.257, 0.831, 0.137, 0.24, 0, 0, -0.361 * s);
        }
    }

    for (const h of [0.967, 3.628]) {
        box(matte, frame, x, h, 0.269, 1.534, 0.156, 0.218);
    }
};

export const buildDispensary = (builder, b) => {
    const {box, matte, metal} = builder;

    tracedWalls(builder, b, b.height, white, (i, w) => {
        casements(builder, 0, 0.073, w, 1, {
            h: 3.648,
            n: i === 0 ? 6 : 4,
            base: 0.477,
            width: i === 2 ? 0 : 1.237,
            height: 2.253,
            tint: 0xe8_d4_bc,
            tile: wallFinish.siding,
            kind: wallStyle.transom,
            cap: 0.505,
            plinth: 0x73_69_62,
        });

        if (i === 2) {
            for (const x of [-6.531, -3.638, -0.742]) {
                timberWindow(builder, x, true);
            }

            for (const x of [3.193, 4.989]) {
                timberWindow(builder, x, false);
            }

            builder.pose(-3.618, 0, -2.61, Math.PI * 0.5, () =>
                buildGabledRoof(builder, 6.615, 9.623, 4.656, 7.218, roof, white),
            );

            addAddressPlate(builder, 'Первомайская', '19А', 7.349, 2.742, 0.246);
        }

        if (i === 1) {
            box(matte, 0xca_b5_9d, -1.232, 1.769, 0.866, 3.621, 4.193, 1.696);
            box(metal, roof, -1.233, 3.945, 0.918, 3.872, 0.116, 2.23, 0, 0.147);
            doorway(builder, -1.227, 1.746, 0.373, frame);
            buildStoop(builder, -1.23, 1.734, 1.835, 0.382, 2, 0.191, 0.592);
        }
    });

    buildHippedRoof(builder, b.w, b.l, b.height + 0.017, {
        lift: 2.654,
        hip: 5.683,
        tint: roof,
        guards: false,
        flues: 1,
    });
};

const rampWithParapets = (builder, x) => {
    const {box, matte, granite} = builder;
    const run = 5.478;
    box(granite, 0x74_6e_6a, x, 0.131, 2.836, 2.113, 0.288, run, 0, 0.095);

    for (const s of [-1, 1]) {
        const u = x + 1.159 * s;
        box(matte, 0xb5_a9_91, u, 0.242, 2.826, 0.269, 0.863, run, 0, 0.095);
        box(granite, 0xcd_be_a4, u, 0.671, 2.826, 0.319, 0.074, run, 0, 0.095);
    }
};

export const buildHospice = (builder, b) => {
    const {box, matte} = builder;

    tracedWalls(builder, b, b.height, buff, (i, w) => {
        const gate = i === 1 || i === 5;

        casements(builder, 0, 0.059, w, 1, {
            n: gate ? 2 : Math.ceil(w / 4.123),
            h: 3.391,
            base: 0.472,
            width: gate ? 0 : 1.564,
            height: 1.943,
            cap: 0.473,
            tint: buff,
            tile: wallFinish.slab,
            kind: wallStyle.transom,
            plinth: 0x76_6e_5f,
        });

        for (const s of [-1, 1]) {
            box(matte, terracotta, s * (w * 0.5 - 0.234), 2.248, 0.151, 0.491, 4.273, 0.251);
        }

        if (i === 1) {
            doorway(builder, -2.066, 0.229, 0.542, 0x48_4d_50);
            rampWithParapets(builder, -2.066);
            addAddressPlate(builder, 'Первомайская', '16', 2.093, 2.658, 0.212);

            builder.pose(0, 0, -0.911, Math.PI * 0.5, () =>
                buildGabledRoof(builder, 3.859, 2.168, 5.156, 5.623, roof, white),
            );

            box(matte, 0xae_93_82, 0, 4.747, 0.179, 1.818, 0.991, 0.182);

            for (let k = 0; k < 8; k++) {
                box(matte, 0x85_78_67, 0, 4.484 + k * 0.082, 0.298, 1.461, 0.041, 0.069);
            }
        } else if (i === 5) {
            doorway(builder, 2.021, 0.225, 0.654, 0x73_77_5c);
            buildStoop(builder, 2.021, 0.207, 2.361, 0.651, 4, 0.163, 0.908, false);

            casements(builder, -1.891, 0.108, 2.828, 1, {
                n: 1,
                h: 3.391,
                height: 1.941,
                width: 1.395,
                base: 0.472,
                cap: 0,
                tint: buff,
                tile: wallFinish.slab,
                kind: wallStyle.transom,
            });
        }
    });

    for (const [x, z, w, d, a] of [
        [0, -5.478, 24.819, 10.971, 0],
        [-8.576, 4.924, 12.241, 7.629, 1.571],
        [8.243, 4.892, 12.311, 8.31, 1.571],
    ]) {
        builder.pose(x, 0, z, a, () =>
            buildHippedRoof(builder, w, d, b.height + 0.064, {
                lift: 1.55,
                hip: 3.317,
                tint: roof,
                flues: 0,
                guards: false,
            }),
        );
    }
};

export const buildHouse18 = (builder, b) => {
    tracedWalls(builder, b, b.height, 0xc7_c0_a3, (i, w) => {
        casements(builder, 0, 0.068, w, 1, {
            h: 3.294,
            base: 0.468,
            n: i % 2 ? 5 : 3,
            width: 1.226,
            height: 1.804,
            tint: 0xc9_c5_ac,
            tile: wallFinish.siding,
            kind: wallStyle.transom,
            cap: 0.362,
            plinth: 0x75_69_55,
        });

        if (i === 2) {
            doorway(builder, 0, 0.207, 0.319, 0x65_68_64);
            buildStoop(builder, 0, 0.287, 2.081, 0.321, 2, 0.16, 0.656);
            addAddressPlate(builder, 'Первомайская', '18', 2.944, 3.121, 0.22);
        }
    });

    buildHippedRoof(builder, b.w, b.l, b.height + 0.035, {
        lift: 1.926,
        hip: 4.181,
        tint: roof,
        guards: false,
        flues: 1,
    });
};
