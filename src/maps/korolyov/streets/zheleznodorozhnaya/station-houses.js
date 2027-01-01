import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../city/architecture/country-house.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

import {railway4Doors} from './station-houses-plan.js';

const {PI} = Math;
const ivory = 0xe7_df_cc;
const slate = 0xa3_a4_9e;
const dark = 0x44_39_31;
const boards = 0x65_4c_3c;
const brick = 0xab_60_44;
const zinc = 0x79_80_81;
const iron = 0x3c_41_3f;

const walls = (builder, {w, l, height: h}, timber, windows) => {
    const {box, pose, matte, concrete} = builder;
    const paint = timber ? boards : brick;
    const base = timber ? 0.469 : 0.612;
    box(concrete, 0x68_62_5c, 0, -0.098, 0, w + 0.091, 2 * (base + 0.098), l + 0.091);
    box(matte, paint, 0, (h + base) / 2, 0, w - 0.037, h - base, l - 0.037);

    const face = (width, side, end) => {
        buildElevation(builder, {
            w: width,
            base,
            h: h - base,
            width: 0,
            height: 0,
            tile: timber ? wallFinish.timber : wallFinish.brick,
            color: paint,
        });

        box(matte, timber ? dark : 0x85_47_33, 0, h - 0.188, 0.042, width + 0.239, 0.196, 0.203);
        windows(width, side, end);
    };

    for (const s of [-1, 1]) {
        pose(0, 0, (s * l) / 2, s > 0 ? 0 : PI, () => face(w, s, false));
        pose((s * w) / 2, 0, 0, (-s * PI) / 2, () => face(l, s, true));
    }
};

const buildHouseWindow = (builder, x, y, z, w, h, panes = 2) => {
    buildCountryWindow(builder, x, y, z, w, h, ivory, panes);
    const shade = Math.sin(x * 2.591 + y * 4.367);

    if (shade < -0.37) {
        return;
    }

    const cloth = shade > 0.657 ? 0x87_86_7e : 0x70_79_77;
    const width = (w / panes) * (0.328 + 0.378 * shade);
    builder.level(151);

    for (const s of [-1, 1]) {
        const u = x + s * (w - width) * 0.5;
        builder.box(builder.matte, cloth, u, y - 0.138 * h, z + 0.116, width, h * 0.694, 0.009);
    }

    builder.level();
};

const entry = (builder, x, z, timber) => {
    const {box, matte, metal} = builder;
    const width = timber ? 2.387 : 2.748;
    const door = timber ? 0x52_47_3a : 0x36_37_32;
    const floor = timber ? 0.454 : 0.298;
    const height = floor + 2.256;
    box(matte, door, x, floor + 1.123, z + 0.071, 1.396, 2.246, 0.133);
    const trim = timber ? 0x75_61_50 : 0x4c_50_4e;
    box(matte, trim, x, height, z + 0.103, 1.631, 0.126, 0.164);
    builder.level(146);

    for (const s of [-1, 1]) {
        box(matte, trim, x + s * 0.742, floor + 1.109, z + 0.112, 0.128, 2.277, 0.168);
        box(matte, trim, x, floor + 1.129 + s * 0.502, z + 0.149, 1.057, 0.807, 0.028);
        box(metal, iron, x - 0.657, floor + 1.109 + s * 0.791, z + 0.178, 0.053, 0.182, 0.058);
    }

    box(metal, zinc, x + 0.576, floor + 1.163, z + 0.175, 0.047, 0.287, 0.091);
    box(metal, iron, x, height + 0.086, z + 1.47, 0.324, 0.084, 0.255);
    box(builder.lamp, builder.light(0xff_e8_c4), x, height + 0.008, z + 1.47, 0.271, 0.087, 0.211);
    builder.level();
    box(metal, zinc, x, height + 0.242, z + 0.934, width + 0.243, 0.134, 2.266, 0, 0.152);
    box(matte, dark, x, height + 0.066, z + 2.021, width + 0.196, 0.158, 0.149);

    for (const s of [-1, 1]) {
        const edge = x + s * (width / 2 - 0.154);

        box(
            timber ? matte : builder.brick,
            timber ? boards : brick,
            edge,
            height / 2 - 0.113,
            z + 1.79,
            0.34,
            height + 0.255,
            0.363,
        );

        box(
            matte,
            timber ? boards : dark,
            edge,
            height + 0.021,
            z + 0.959,
            0.282,
            0.195,
            2.131,
            0,
            0.142,
        );
    }

    buildStoop(builder, x, z + 0.015, width - 0.45, floor, timber ? 3 : 2, 0.148, 1.515);
};

// за торговым рядом видны светлый шифер и слуховые окна в деревянном торце
export const buildRailway2 = (builder, building) => {
    const {w, l, height: h} = building;
    const {box, metal, matte, pose} = builder;

    walls(builder, building, true, (width, side, end) => {
        const positions = end
            ? [-4.112, -1.651, 2.719]
            : [-7.954, -5.24, -2.83, 2.816, 5.291, 7.931];

        for (const y of [2.081, 5.099]) {
            for (const x of positions) {
                buildHouseWindow(builder, x, y, 0.049, 1.259, 1.512, 3);
            }
        }

        for (const s of [-1, 1]) {
            box(matte, dark, s * (width / 2 - 0.109), 3.493, 0.059, 0.251, h - 0.337, 0.141);
        }

        box(matte, 0x55_41_36, 0, 3.519, 0.041, width, 0.137, 0.152);

        if (end) {
            buildCountryWindow(builder, 0, 7.543, 0.044, 0.736, 0.915, slate);
        } else if (side > 0) {
            entry(builder, 0, 0, true);
            buildCountryWindow(builder, 0, 4.417, 0.053, 1.349, 1.239, slate);
        } else {
            for (const y of [2.081, 5.099]) {
                buildHouseWindow(builder, 0, y, 0.04, 1.294, 1.51);
            }
        }
    });

    pose(0, 0, 0, PI / 2, () =>
        gabled(builder, 0, h, w / 2, l, w, 2.673, dark, 0xb6_b4_aa, slate, 0.412),
    );

    for (const s of [-1, 1]) {
        box(builder.brick, brick, s * 4.696, h + 1.711, -s * 0.817, 0.724, 2.869, 0.646);
        box(metal, iron, s * 4.696, h + 3.261, -s * 0.817, 0.938, 0.119, 0.839);
    }
};

const lowerGrille = (builder, x) => {
    const {box, metal, level} = builder;
    level(126);

    for (let i = -3; i <= 3; i++) {
        box(metal, iron, x + 0.154 * i, 2.095, 0.243, 0.031, 1.827, 0.034);
    }

    for (const y of [1.32, 1.955, 2.886]) {
        box(metal, iron, x, y, 0.252, 1.166, 0.039, 0.039);
    }

    level();
};

export const buildRailway4 = (builder, building) => {
    const {w, l, height: h} = building;
    const {box, matte} = builder;

    walls(builder, building, false, (width, side, end) => {
        const front = !end && side > 0;

        const row = end
            ? [-3.319, 2.57]
            : [-14.045, -11.428, -3.885, -1.301, 1.301, 3.885, 11.428, 14.045];

        for (const x of row) {
            for (const y of [2.108, 5.289]) {
                buildHouseWindow(builder, x, y, 0.023, 1.08, 1.61);
            }

            if (front) {
                lowerGrille(builder, x);
            }
        }

        if (end) {
            return;
        }

        for (const x of railway4Doors) {
            if (front) {
                entry(builder, x, 0, false);
                buildCountryWindow(builder, x, 4.523, 0.039, 1.052, 1.692, slate);

                for (const k of [-1, 1]) {
                    box(matte, 0x8c_49_35, x + 1.658 * k, 3.698, 0.061, 0.262, 6.177, 0.172);
                }
            } else {
                for (const y of [2.108, 5.289]) {
                    buildHouseWindow(builder, x, y, 0.035, 1.302, 1.605);
                }
            }
        }

        for (const s of [-1, 1]) {
            buildRainPipe(builder, s * (width * 0.5 - 0.537), h - 0.037);
        }
    });

    buildHippedRoof(builder, w, l, h, {
        hip: 5.668,
        lift: 2.434,
        tint: 0x8c_90_8c,
        flues: 3,
        flue: brick,
        guards: false,
    });
};
