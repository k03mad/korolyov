import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryWindow,
} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {
    buildGardenStore,
    buildGardenWalls,
    buildLeanRoof,
} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildMetalGate} from '../../../streets/1-y-grazhdansky/shkolny-gates.js';

const {PI} = Math;
const ivory = 0xdb_d8_c7;
const charcoal = 0x44_40_39;
const iron = 0x83_88_84;

// за общим коньком у двух половин дома разные крыльца
const buildSecondLaneHalf = (builder, {id, l: w, w: l, height: h}) => {
    const {box, metal, pose, matte} = builder;
    const isEast = id !== 5946;
    const dir = isEast ? 1 : -1;
    const tint = isEast ? 0xb7_b5_97 : 0xa8_88_69;
    const roof = isEast ? 0x65_73_65 : 0x79_5f_49;
    const overhang = 0.362;
    const rise = 2.754;
    buildGardenWalls(builder, w, l, h, tint, wallFinish.siding);

    pose(dir * (overhang * 0.5 - 0.026), 0, 0, 0, () =>
        buildGabledRoof(
            builder,
            w + overhang + 0.086,
            l + 0.782,
            h - 0.186,
            h + rise,
            roof,
            roof,
            false,
        ),
    );

    pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
        builder.skin(matte, tint, [
            [
                [-l * 0.5, h - 0.057, 0],
                [l * 0.5, h - 0.057, 0],
            ],
            [
                [-0.001, h + rise, 0],
                [0.001, h + rise, 0],
            ],
        ]);

        for (const x of [-3.34, -0.911, 1.291, 3.54]) {
            buildCountryWindow(builder, x, 1.872, 0.037, 1.181, 1.481, ivory);
        }

        buildCountryWindow(builder, 0.105, h + 1.015, 0.062, 1.441, 1.004, ivory);
    });

    for (const s of [-1, 1]) {
        pose(0, 0, s * l * 0.5, s > 0 ? 0 : PI, () => {
            const door = isEast ? 1.993 : -1.326;
            const frames = isEast ? [-2.331, -0.318] : [-3.339, 0.971, 3.172];

            for (const x of frames) {
                buildCountryWindow(builder, x, 1.898, 0.034, 1.331, 1.447, ivory);
            }

            if (s > 0) {
                buildCountryDoor(builder, door, isEast ? 0x51_5d_55 : 0x68_48_37, roof);
            } else {
                buildCountryWindow(builder, door, 1.898, 0.034, 1.112, 1.447, ivory);
            }
        });
    }

    box(metal, iron, dir * 1.516, h + rise - 0.3, -1.276, 0.387, 1.823, 0.381);
    box(metal, charcoal, dir * 1.516, h + rise + 0.611, -1.276, 0.535, 0.104, 0.517);
};

// на снимке сверху у дома 3 виден красный парапет вокруг плоского перекрытия
const buildSecondLane3 = (builder, {w, l, height: h}) => {
    const {box, matte, metal, concrete, pose, level} = builder;
    const edge = 0x81_43_35;
    const brick = 0xa7_58_42;
    const slab = h - 0.532;
    buildGardenWalls(builder, w, l, slab, brick, wallFinish.brick);
    box(concrete, 0x93_8b_80, 0, slab - 0.025, 0, w + 0.089, 0.174, l + 0.089);

    for (let i = 0; i < 4; i++) {
        const length = i % 2 ? l : w;

        pose(0, 0, 0, PI * 0.5 * i, () => {
            const z = (i % 2 ? w : l) * 0.5;
            box(builder.brick, brick, 0, slab + 0.214, z - 0.211, length, 0.565, 0.438);
            box(matte, edge, 0, h - 0.028, z - 0.196, length + 0.067, 0.114, 0.537);
            box(matte, 0x70_43_35, 0, slab + 0.059, z - 0.841, length - 1.355, 0.079, 0.529);

            for (const x of [-5.347, -2.588, 0.027, 2.699, 5.315]) {
                if (!i && Math.abs(x) < 0.1) {
                    box(matte, charcoal, 0, 1.238, z + 0.031, 1.538, 2.477, 0.084);
                    box(metal, 0x63_56_4a, 0, 1.239, z + 0.086, 1.383, 2.443, 0.052);
                } else {
                    box(matte, 0x4b_3d_34, x, 1.704, z + 0.038, 1.489, 1.399, 0.076);
                    box(matte, 0x31_30_2a, x, 1.701, z + 0.083, 1.352, 1.282, 0.035);
                }

                box(concrete, 0xa0_94_85, x, 2.479, z + 0.028, 1.872, 0.147, 0.089);
            }
        });
    }

    level(239);

    for (const [x, z, r] of [
        [-1.732, 0.551, -0.094],
        [0.773, 0.511, 0.263],
        [0.397, -2.034, 0.061],
    ]) {
        box(matte, 0x85_63_41, x, slab + 0.132, z, 1.615, 0.101, 1.137, r);
        box(builder.brick, brick, x, slab + 0.435, z, 1.414, 0.58, 1.049, r);
    }

    level();
};

const buildLaneGarage = (builder, {w, l, height: h}, tone, roof, gate) => {
    const {pose, box, metal} = builder;
    buildGardenWalls(builder, w, l, h, tone, wallFinish.brick);
    buildLeanRoof(builder, w, l, h, -0.064, roof, tone);

    pose(0, 0, l * 0.5, 0, () => {
        for (const side of [-1, 1]) {
            pose(side * w * 0.231, 0, 0, 0, () =>
                buildMetalGate(builder, w * 0.401, h - 0.089, gate, charcoal),
            );
        }

        box(metal, roof, 0, h + 0.153, 0.092, w + 0.196, 0.103, 0.179);
    });
};

export const registerSecondLane = block => {
    block(5946, buildSecondLaneHalf, -PI * 0.5, 566);
    block(15_201, buildSecondLaneHalf, PI * 0.5, 566);
    block(5943, buildSecondLane3, 0, 488);
    block(5942, (builder, b) => buildLaneGarage(builder, b, 0xc0_b3_a0, iron, 0x6d_64_54), PI, 431);

    block(
        5939,
        (builder, b) => buildLaneGarage(builder, b, 0xb7_b3_a1, 0x86_8e_91, 0x79_76_6b),
        PI,
        441,
    );

    block(
        5940,
        (builder, b) => buildLaneGarage(builder, b, 0x96_62_4d, 0x68_53_4a, 0x81_45_33),
        PI,
        441,
    );

    block(
        5941,
        (builder, {w, l, height: h}) => buildGardenStore(builder, l, w, h, 0x8e_7f_67, 0x71_76_78),
        PI * 0.5,
        419,
    );

    block(
        5944,
        (builder, {w, l, height: h}) => buildGardenStore(builder, w, l, h, 0x72_5c_42, 0x79_85_8c),
        0,
        353,
    );
};
