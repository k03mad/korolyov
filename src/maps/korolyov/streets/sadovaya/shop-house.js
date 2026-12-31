import {
    buildSlabBalcony,
    buildWindowGrille,
} from '../../../../city/architecture/apartments/compact-panel-block.js';
import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildArchedAwning} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {random} from '../../../../core/planar.js';

import {rearDoors} from './shop-house-plan.js';
import {buildShoppingWalk} from './shop-walk.js';
import {buildSadovayaShops} from './shopfronts.js';

const brick = 0xcd_c0_a8;
const white = 0xe5_e3_d8;
const dark = 0x40_3c_38;
const plinth = 0x82_58_55;
const lintel = 0x7d_39_31;
const wall = {tile: wallFinish.silicate, color: brick};
const second = 4.073;

const buildRearDoor = (builder, b, x, i) => {
    const {box, metal, matte} = builder;
    const y = builder.ground(-x, -b.l * 0.5 - 0.44);
    const arched = i === 1 || i === 2 || i === 6;
    box(matte, white, x, y + 1.126, 0.036, 2.246, 2.273, 0.148);
    box(metal, dark, x, y + 1.04, 0.135, 1.42, 2.234, 0.113);
    box(metal, 0x6f_32_2b, x, y + 1.044, 0.196, 1.342, 2.115, 0.042);
    box(metal, dark, x - 0.394, y + 1.148, 0.25, 0.048, 0.255, 0.076);
    box(metal, 0xbc_a2_69, x + 0.892, y + 1.469, 0.142, 0.131, 0.222, 0.056);

    if (arched) {
        box(builder.corrugated, 0x88_3d_35, x, y + 2.617, 0.598, 2.448, 0.102, 1.468, 0, 0.494);

        for (const s of [-1, 1]) {
            builder.rod(
                metal,
                dark,
                [x + s * 1.12, y + 2.054, 0.123],
                [x + s * 1.12, y + 2.386, 1.174],
                0.054,
            );
        }
    } else {
        box(matte, lintel, x, y + 2.294, 0.721, 2.42, 0.139, 1.481);
        box(metal, dark, x, y + 2.352, 1.419, 2.466, 0.151, 0.113);
        box(metal, white, x, y + 2.736, 0.051, 1.441, 0.62, 0.145);
        box(metal, dark, x, y + 2.763, 0.145, 1.372, 0.493, 0.047);
    }

    box(builder.lamp, builder.light(0xff_f2_d9), x, y + 2.199, 0.369, 0.242, 0.057, 0.131);
};

// six stairwells face the courtyard. The street balconies start one floor above the shop roofs
const buildApartments = (builder, b, front) => {
    const {box, metal, matte} = builder;
    const randomWindow = random(front ? 3261 : 2638);
    const top = b.height - 0.272;
    const h = (top - second) / 4;

    for (let i = 0; i < rearDoors.length; i++) {
        const x = rearDoors[i];
        const left = i ? (x + rearDoors[i - 1]) * 0.5 : -b.w * 0.5;
        const right = i < 5 ? (x + rearDoors[i + 1]) * 0.5 : b.w * 0.5;
        const dir = front ? 1 : -1;
        const w = (right - left) / 5;

        for (let j = 0; j < 5; j++) {
            const cx = dir * (left + w * (j + 0.5));
            const stairs = !front && j === 2;

            if (stairs) {
                buildElevation(builder, {...wall, x: cx, w, base: 0.543, h: 2.645, width: 0});

                buildElevation(builder, {
                    ...wall,
                    x: cx,
                    w,
                    base: 3.188,
                    h,
                    rows: 4,
                    width: 1.291,
                    height: 1.912,
                    seed: cx + 1.283,
                });

                buildElevation(builder, {...wall, x: cx, w, base: top - 0.885, h: 0.885, width: 0});
                buildRearDoor(builder, b, -x, 6 - i);
                continue;
            }

            const wide = j === 0 || j === 4;
            const width = wide ? 2.108 : 1.489;

            buildElevation(builder, {
                ...wall,
                x: cx,
                w,
                base: second,
                h,
                rows: 4,
                width,
                height: 1.517,
                seed: randomWindow(),
            });

            if (!front) {
                const closed = (i === 1 && j > 2) || (i === 2 && j < 2);

                buildElevation(builder, {
                    ...wall,
                    x: cx,
                    w,
                    base: 0.548,
                    h: second - 0.548,
                    width: closed ? 0 : 1.852,
                    height: 1.541,
                    seed: cx,
                });

                if (closed) {
                    buildElevation(builder, {
                        x: cx,
                        w: 1.826,
                        base: 1.527,
                        h: 1.531,
                        z: 0.048,
                        tile: wallFinish.brick,
                        width: 0,
                        color: 0xbb_68_47,
                    });

                    box(matte, 0x92_4f_38, cx, 1.894, 0.057, 1.833, 0.746, 0.039);
                } else {
                    buildWindowGrille(builder, cx, 1.841, 2.317);
                }
            }

            if ((front && (j === 1 || j === 4)) || (!front && j === 1)) {
                for (let r = front ? 1 : 0; r < 4; r++) {
                    buildSlabBalcony(builder, cx, second + h * r, 2.607, h, randomWindow);
                }
            } else if (randomWindow() < 0.256) {
                buildAirConditioner(
                    builder,
                    cx + 0.222,
                    second + 0.272 + h * Math.floor(randomWindow() * 4),
                    0.073,
                );
            }
        }
    }

    if (!front) {
        for (const cx of [4.23, 9.669, -29.317]) {
            buildAirConditioner(builder, cx, 2.306, 0.179);
        }

        box(metal, 0x96_76_52, 0, 3.519, 0.101, b.w, 0.061, 0.056);
    }

    for (const i of [-1, 0, 1]) {
        buildRainPipe(
            builder,
            i * (b.w * 0.5 - 0.296),
            top + 0.114,
            0.139,
            front && i === 0 ? second : 0.206,
        );
    }
};

const buildRepairShop = (builder, b) => {
    const {box, metal, matte} = builder;
    const half = b.w * 0.5;
    const y = builder.ground(52.928, -8.332) + 0.607;
    box(matte, 0xd7_62_25, half + 1.576, 1.894, -4.191, 3.251, 4.145, 5.222);
    box(metal, dark, half + 1.568, 3.964, -4.175, 3.574, 0.158, 5.631);
    box(metal, 0x79_75_68, half + 1.563, 4.038, -4.175, 3.615, 0.059, 5.672);
    box(matte, 0xaf_85_5e, half + 1.58, 0.218, -4.18, 3.496, 0.362, 5.416);
    box(metal, 0xe3_bd_91, half + 3.173, 0.915, -4.149, 0.156, 0.203, 5.368);

    builder.pose(half + 3.183, 0, -4.194, -Math.PI * 0.5, () => {
        buildShopBay(builder, -0.307, 0.071, 2.711, y + 0.693, 1.188, {
            n: 3,
            id: 28,
            sill: 0.035,
            frame: white,
        });
    });

    builder.pose(52.928, 0, -6.812, Math.PI, () => {
        const signs = buildStoreStrips(builder, 'sadovaya-workshop', [
            'shoeRepair',
            ['ИЗГОТОВЛЕНИЕ КЛЮЧЕЙ', '142a3b', 'ffffff'],
        ]);

        box(matte, white, -0.121, y + 1.44, 0, 3.223, 3.343, 0.142);
        box(metal, 0xaa_32_27, 0, y + 1.233, 0.089, 1.692, 2.583, 0.131);

        buildShopBay(builder, 0, 0.173, 1.067, y, 2.211, {
            n: 1,
            door: 0,
            id: 28,
            sill: 0.029,
            frame: 0xb1_70_3a,
        });

        box(metal, 0xaf_6b_38, 0, y + 0.417, 0.362, 0.941, 0.823, 0.088);
        buildArchedAwning(builder, 0, y + 2.378, 1.825, 1.34, 0.269, 0x99_97_8e);
        buildStoop(builder, 0, 0.059, 2.108, y, 4, 0.152, 0.706, 'right');
        signs(0, 0.257, y + 2.253, 0.278, 1.3, 0.221);
        signs(1, -1.232, y + 1.821, 0.141, 1.006, 0.236);
    });
};

const buildEnds = (builder, b, s, h) => {
    const {box, matte, metal} = builder;

    buildElevation(builder, {
        ...wall,
        w: b.l,
        n: 2,
        h,
        base: second,
        rows: 4,
        width: 1.311,
        height: 1.528,
        seed: s * 8.351,
    });

    if (s === 1) {
        box(matte, white, 0, 1.976, 0, b.l, 3.943, 0.178);

        for (const y of [0.886, 3.478]) {
            box(metal, 0xbd_28_26, 0, y, 0.098, b.l + 0.047, 0.538, 0.096);
        }
    } else {
        buildElevation(builder, {
            ...wall,
            w: b.l,
            n: 2,
            h: second - 0.685,
            base: 0.685,
            width: 1.344,
        });

        box(metal, dark, -2.564, 2.109, 0.149, 3.67, 1.791, 0.197);

        for (const x of [-3.592, -2.487, -1.382]) {
            buildAirConditioner(builder, x, 2.142, 0.294);
        }

        box(metal, 0x68_63_59, -2.466, 3.159, 0.537, 3.972, 0.115, 1.241, 0, 0.199);

        for (const x of [-4.284, -0.66]) {
            builder.rod(metal, dark, [x, 0.826, 0.099], [x, 1.583, 0.895], 0.082);
        }
    }
};

export const registerShopHouse = block => {
    block(
        2573,
        (builder, b) => {
            const {box, matte, metal, pose} = builder;
            const v = b.l * 0.5;
            const h = (b.height - 0.272 - second) / 4;
            box(matte, brick, 0, b.height * 0.499, 0, b.w - 0.07, b.height, b.l - 0.067);
            box(matte, plinth, 0, -0.168, 0, b.w + 0.094, 1.437, b.l + 0.086);
            box(matte, brick, 0, b.height - 0.126, 0, b.w + 0.117, 0.285, b.l + 0.116);

            buildSlateRoof(
                builder,
                b.w + 0.723,
                b.l + 0.773,
                b.height + 0.088,
                1.936,
                0x7b_56_44,
                6,
            );

            for (const s of [-1, 1]) {
                pose(0, 0, s * v, s < 0 ? Math.PI : 0, () => {
                    buildApartments(builder, b, s === 1);

                    if (s === 1) {
                        addAddressPlate(
                            builder,
                            b.street,
                            b.number,
                            -b.w * 0.5 + 1.194,
                            2.617,
                            0.152,
                        );

                        buildSadovayaShops(builder, b);
                    }

                    box(metal, dark, 0, b.height + 0.62, 0.246, b.w + 0.066, 0.042, 0.04);

                    for (let k = 0; k <= 34; k++) {
                        box(
                            metal,
                            dark,
                            b.w * (k / 34 - 0.5),
                            b.height + 0.318,
                            0.243,
                            0.035,
                            0.647,
                            0.035,
                        );
                    }
                });

                pose(s * b.w * 0.5, 0, 0, -s * Math.PI * 0.5, () => buildEnds(builder, b, s, h));
            }

            buildRepairShop(builder, b);
            buildShoppingWalk(builder);
        },
        Math.PI,
        1266,
    );
};
