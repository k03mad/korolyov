import {
    buildCondenser,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildClassicBay} from '../../../../../city/architecture/classical-bays.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildMarksaPlate} from '../brick-flats.js';

import {buildPairedBay} from './bay-windows.js';
import {buildHistoricFlues, buildHistoricGable} from './gables.js';
import {bayCentres, frontDoors} from './garden-plan.js';
import {buildGardenBalcony, buildHistoricPortal} from './portals.js';

const {PI} = Math;
const ivory = 0xe6_e0_d1;
const steel = 0x65_62_5e;
const sides = [-1, 1];
const base = 0.48;

const streetWindows = [
    -13.976, -11.194, -8.412, -5.616, -3.684, -1.152, 1.152, 3.684, 5.616, 8.412, 11.194, 13.976,
];

const courtWindows = [
    -14.246,
    -12.535,
    frontDoors[0],
    -7.821,
    -4.892,
    -2.253,
    0.283,
    2.673,
    frontDoors[1],
    8.147,
    11.238,
    13.92,
];

const buildCourse = (builder, b, w, wall, isEnd = false) => {
    const {box, metal, plaster, concrete} = builder;
    const {height: top, id} = b;
    const isBrick = id === 2436;

    box(
        concrete,
        id === 2438 ? 0x68_53_46 : 0x9d_47_35,
        0,
        base - 0.668,
        -0.02,
        w + 0.045,
        1.336,
        0.116,
    );

    box(
        concrete,
        id === 2438 ? 0x57_4c_42 : 0x90_44_35,
        0,
        base - 0.082,
        0.047,
        w + 0.111,
        0.086,
        0.165,
    );

    box(plaster, isBrick ? 0xa9_8a_64 : 0xe6_db_c4, 0, top - 0.197, 0.056, w + 0.263, 0.217, 0.211);
    box(metal, steel, 0, top - 0.032, 0.099, w + 0.306, 0.068, 0.302);

    if (id === 2438) {
        box(plaster, 0xcd_bb_93, 0, base + wall.h, 0.057, w + 0.118, 0.133, 0.195);
        box(metal, 0xa9_8d_53, 0, base + wall.h - 0.114, 0.151, w + 0.198, 0.056, 0.084);
    }

    if (id === 2437) {
        for (const dir of sides) {
            for (let i = 0; i < 15; i++) {
                const length = i % 2 === 0 ? 0.329 : 0.543;

                box(
                    plaster,
                    0xe8_d4_b2,
                    dir * (w - length) * 0.5,
                    base + 0.213 + i * 0.457,
                    0.011,
                    length + 0.012,
                    0.451,
                    0.113,
                );
            }
        }
    }

    if (!isEnd || id === 2438) {
        buildRainPipe(builder, -w * 0.5 + 0.267, top, 0.185);
    }
};

const buildWindowRow = (builder, b, w, wall, xs, rear = false, isEnd = false) => {
    const {box, metal} = builder;
    const {id} = b;
    const hasBays = id === 2438 && !rear && !isEnd;
    const isBrick = id === 2436;
    const patch = {tile: wallFinish.whitewash, color: 0xbf_ba_ac};

    const strip = (x, width, aperture, door = false) => {
        const face = {...wall, x, w: width, width: aperture};

        if (isBrick && (isEnd || Math.abs(x) > 11.981)) {
            buildElevation(builder, {...face, ...patch});
            buildElevation(builder, {...face, base: base + wall.h});
        } else if (door) {
            buildElevation(builder, {...face, width: 0});
            buildElevation(builder, {...face, base: base + wall.h});
        } else {
            buildElevation(builder, {...face, rows: 2});
        }
    };

    let edge = -w * 0.5;

    for (const x of xs) {
        const isBay = hasBays && bayCentres.includes(x);
        const isDoor = rear && frontDoors.includes(x);
        const length = isBay ? 3.238 : 1.689;
        const aperture = isDoor ? 1.372 : 1.273;
        const left = x - length * 0.5;

        if (left > edge) {
            strip((edge + left) * 0.5, left - edge, 0);
        }

        strip(x, length, isBay ? 0 : aperture, isDoor);
        edge = x + length * 0.5;

        if (isBay) {
            buildPairedBay(builder, x, wall, b.height);
            continue;
        }

        builder.level(218);

        for (let i = isDoor ? 1 : 0; i < 2; i++) {
            const y = base + 0.791 + wall.h * i;
            box(metal, 0xb6_ad_98, x, y - 0.038, 0.077, aperture + 0.213, 0.086, 0.178);

            if (id === 2438 || (!i && x < -0.65)) {
                box(metal, ivory, x, y + 1.217, 0.052, aperture, 0.046, 0.048);
            }
        }

        builder.level();
    }

    if (edge < w * 0.5) {
        strip((edge + w * 0.5) * 0.5, w * 0.5 - edge, 0);
    }
};

const buildStreetSide = (builder, b, wall) => {
    const {id, w, height} = b;

    if (id === 2438) {
        buildMarksaPlate(builder, b.number, -w * 0.5 + 0.891);
        buildCondenser(builder, 11.283, 4.453, 0.052, 1, 0.721);
        buildRainPipe(builder, 0.005, height, 0.164);
        return;
    }

    const isBrick = id === 2436;

    for (const x of bayCentres) {
        buildHistoricGable(builder, x, height, wall, isBrick);

        buildGardenBalcony(
            builder,
            x,
            base + wall.h,
            isBrick ? 0xb7_a2_76 : ivory,
            isBrick ? 0x9b_85_6a : ivory,
            false,
        );
    }
};

const buildCourtSide = (builder, b, wall) => {
    for (const x of frontDoors) {
        buildHistoricPortal(builder, b, x);
    }

    const floor = base + wall.h;
    const isPale = b.id === 2438;

    for (const [i, x] of [-14.246, -2.253, 0.283, 13.92].entries()) {
        const isCorner = i === 0 || i === 3;

        if ((isPale && !isCorner) || (b.id === 2436 && i === 3)) {
            buildClassicBay(builder, x, floor, wall.h, 1.843, 1, 0.311, 0xc0_bb_a8);
        } else if (isPale) {
            buildGardenBalcony(builder, x, floor, ivory, 0xd4_cb_bb, true);
        } else {
            buildClassicBay(builder, x, floor, wall.h, 1.838, 0, 0.341, 0xcc_bd_a6);
        }
    }
};

export const buildHistoricHouse = (builder, b) => {
    const {w, l, height: top, id} = b;
    const isBrick = id === 2436;
    const isPale = id === 2438;
    const tile = isBrick ? wallFinish.silicate : wallFinish.stucco;
    const plaster = isPale ? 0xea_d5_9f : 0xe9_bb_80;
    const color = isBrick ? 0xc2_a5_7a : plaster;

    const wall = {
        base,
        h: (top - base) / 2,
        height: 1.739,
        tile,
        color,
        kind: wallStyle.sash,
        seed: id * 0.01281,
    };

    for (const dir of sides) {
        const rear = dir > 0;

        builder.pose(0, 0, dir * l * 0.5, rear ? 0 : PI, () => {
            buildWindowRow(builder, b, w, wall, rear ? courtWindows : streetWindows, rear);
            buildCourse(builder, b, w, wall);

            if (rear) {
                buildCourtSide(builder, b, wall);
            } else {
                buildStreetSide(builder, b, wall);
            }
        });

        builder.pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            buildWindowRow(builder, b, l, wall, [dir * 2.381], false, true);
            buildCourse(builder, b, l, wall, true);
        });
    }

    buildHippedRoof(builder, w, l, top, {
        hip: 5.771,
        lift: 2.616,
        tint: isPale ? 0x93_99_9f : 0x76_76_76,
        guards: !isBrick,
        flues: 0,
    });

    buildHistoricFlues(builder, top, isPale ? 0xd4_cf_bc : 0x9a_67_4c, !isPale);
};
