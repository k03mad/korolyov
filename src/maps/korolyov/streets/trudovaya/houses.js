import {buildWindowGrille} from '../../../../city/architecture/apartments/compact-panel-block.js';
import {
    addAddressPlate,
    buildRainPipe,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildHippedRoof,
    buildLowRiseBalcony,
} from '../../../../city/architecture/low-rise-houses.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

import {buildResidenceDoor} from './entrances.js';
import {
    buildClinicWindows,
    buildLibrary,
    buildPublicOffices,
    buildVetClinic,
    buildVetArrow,
} from './grabina-services.js';
import {stairs, grabinaStairs, vent, police, court, clinic} from './houses-plan.js';
import {playOrigin} from './playground-plan.js';
import {buildPlayground} from './playground.js';

const sill = 0.725;
const storey = 3.045;
const top = sill + storey * 5;
const brick = 0xd2_c1_a0;
const zinc = 0x77_79_74;
const gas = 0xbd_93_42;
const sides = [-1, 1];

const wall = {
    tile: wallFinish.silicate,
    h: storey,
    color: brick,
    base: sill,
    height: 1.591,
    width: 1.364,
    rows: 5,
};

const bands = (builder, w, base, isTrudovaya, hasLanding) => {
    const {box, matte, metal} = builder;
    const paint = isTrudovaya ? 0x9e_56_59 : 0x9d_70_79;
    box(matte, paint, 0, (base + sill) * 0.5 - 0.276, 0.038, w + 0.041, sill - base + 0.559, 0.137);
    box(matte, paint, 0, sill - 0.086, 0.124, w + 0.096, 0.191, 0.203);
    box(metal, gas, 0, sill + storey - 0.171, 0.101, w + 0.058, 0.061, 0.097);

    for (const y of [sill + 3 * storey, top - 0.286, top - 0.104]) {
        const span = hasLanding && y < top - 1 ? (w - 2.44) * 0.5 : w;

        for (const x of span === w ? [0] : [-(w - span) * 0.5, (w - span) * 0.5]) {
            box(matte, 0xb7_9d_77, x, y, 0.057, span + 0.145, 0.139, 0.161);
            box(matte, 0x98_7c_58, x, y - 0.069, 0.081, span + 0.174, 0.068, 0.192);
        }
    }
};

const windows = (builder, w, n, hasGrille, doors = []) => {
    for (let i = 0; i < n; i++) {
        const span = w / n,
            x = span * (i - (n - 1) * 0.5);

        const width = i % 7 === 4 ? 1.614 : 1.339;
        const door = doors.some(u => Math.abs(u - x) < 2.359);
        const part = {...wall, w: span, x, width, seed: 0.158 * i};
        buildElevation(builder, {...part, base: sill + storey, rows: 4});

        buildElevation(builder, {
            ...part,
            width: door ? 0 : width,
            kind: wallStyle.transom,
            rows: 1,
        });

        if (!door && hasGrille(i)) {
            buildWindowGrille(builder, x, width, sill + storey * 0.5);
        }
    }
};

const buildFront = (builder, b, w, y) => {
    const isTrudovaya = b.id === 2590;

    windows(
        builder,
        w,
        isTrudovaya ? 21 : 23,
        i => (isTrudovaya ? i % 5 === 1 || i > 17 : i % 4 !== 1),
        isTrudovaya ? [] : [police, court],
    );

    addAddressPlate(builder, b.street, b.number, w * 0.5 - 1.947, 3.994);

    for (const s of sides) {
        buildRainPipe(builder, s * w * 0.273, top + 0.179, 0.162);
    }

    const units = isTrudovaya
        ? [
              [-27.55, 10.341],
              [-23.623, 10.306],
              [-20.516, 10.362],
              [-12.509, 10.187],
              [-5.009, 4.382],
              [4.602, 10.32],
              [12.417, 10.193],
              [25.226, 13.222],
          ]
        : [
              [-16.981, 13.866],
              [4.608, 13.996],
              [20.266, 14.119],
              [32.13, 10.327],
          ];

    for (const p of units) {
        buildCondenser(builder, ...p);
    }

    if (!isTrudovaya) {
        buildPublicOffices(builder, y);
    }
};

const buildCourtyard = (builder, w, y, isTrudovaya) => {
    buildElevation(builder, {...wall, w: 4.117, width: 0});

    buildElevation(builder, {
        ...wall,
        w: 3.941,
        z: 0.012,
        base: sill + storey * 1.584,
        rows: 3,
        width: 1.492,
        seed: 0.561,
    });

    for (const s of sides) {
        const paired = s * 3.989;

        buildElevation(builder, {
            ...wall,
            x: paired,
            w: 3.861,
            n: 2,
            width: 0.817,
            seed: s * 0.378,
        });

        const span = w * 0.5 - 5.919;
        const x = s * (5.919 + span * 0.5);
        const row = {...wall, x, w: span, n: 5, seed: 0.278 * s};
        buildElevation(builder, {...row, rows: 1, kind: wallStyle.transom});
        buildElevation(builder, {...row, base: sill + storey, rows: 4});

        for (const i of !isTrudovaya && s < 0 ? [3] : [0, 1, 3]) {
            buildWindowGrille(builder, x + ((i - 2) * span) / 5, wall.width, sill + storey * 0.5);
        }

        if (isTrudovaya) {
            const types = s === 1 ? [2, 3, 3] : [3, 3, 0];

            for (const [i, kind] of types.entries()) {
                builder.pose(paired, sill + storey * (2 + i), 0.032, 0, () => {
                    buildLowRiseBalcony(
                        builder,
                        2.77,
                        storey - 0.153,
                        kind,
                        s > 0 ? 0.121 : 0.677,
                        false,
                    );
                });
            }
        }

        buildRainPipe(builder, s * 12.281, top + 0.08, 0.133);
    }

    const {box, metal} = builder;

    for (const x of [14.523, 15.292]) {
        box(metal, 0x4a_44_38, x, 10.299, 0.105, 0.062, 13.846, 0.118);
    }

    for (let i = 0; i < 34; i++) {
        box(metal, 0x4a_44_38, 14.911, 3.472 + i * 0.397, 0.134, 0.795, 0.046, 0.065);
    }

    if (!isTrudovaya) {
        buildLibrary(builder, y);
        buildClinicWindows(builder);
    }
};

const buildWing = (builder, w, door, isTrudovaya) => {
    const {x, n} = door;
    buildElevation(builder, {...wall, w, width: 0});

    buildElevation(builder, {
        ...wall,
        x,
        w: 3.307,
        n: 2,
        rows: 4,
        base: sill + storey,
        width: 0.904,
        z: 0.014,
    });

    if (isTrudovaya) {
        for (let i = 2; i < 5; i++) {
            const kind = i === 3 ? 3 : 2;

            builder.pose(x, sill + storey * i, 0.005, 0, () =>
                buildLowRiseBalcony(builder, 2.734, storey - 0.15, kind, 0.211 * i),
            );
        }
    }

    const s = n === 1 ? -1 : 1;
    const stain = w * 0.5 - Math.abs(x) - 1.289;

    builder.box(
        builder.matte,
        0xc0_9d_80,
        x + s * (1.121 + stain * 0.5),
        1.389,
        0.026,
        stain,
        1.296,
        0.022,
    );
};

const buildCellar = (builder, y) => {
    const {box, matte, metal} = builder;
    box(matte, 0x69_40_36, 2.315, y + 0.241, 0.889, 4.048, 0.608, 1.779);
    box(metal, 0x72_43_35, 2.315, y + 0.864, 0.917, 4.258, 0.133, 2.096, 0, 0.434);

    for (let i = 0; i <= 6; i++) {
        box(metal, 0x52_32_2c, 0.275 + i * 0.684, y + 0.939, 0.93, 0.043, 0.069, 2.113, 0, 0.434);
    }
};

const buildHips = (builder, b, isTrudovaya) => {
    const roof = {hip: 5.927, lift: 1.763, tint: zinc, flues: 5};
    const depth = isTrudovaya ? 15.322 : 11.138;

    builder.pose(0, 0, (b.l - depth) * 0.5, 0, () =>
        buildHippedRoof(builder, b.w, depth, top + 0.239, roof),
    );

    const wings = isTrudovaya
        ? [
              [-28.021, 11.311, 20.01],
              [27.393, 12.113, 19.812],
          ]
        : [
              [-28.468, 13.605, 18.506],
              [28.467, 13.618, 20.108],
          ];

    for (const [x, w, l] of wings) {
        builder.pose(x, 0, (b.l - l) * 0.5, Math.PI * 0.5, () => {
            buildHippedRoof(builder, l, w, top + 0.258, {...roof, flues: 1, guards: false});
        });
    }
};

const buildHouse = (builder, b) => {
    const isTrudovaya = b.id === 2590;
    const doors = isTrudovaya ? stairs : grabinaStairs;

    tracedWalls(builder, b, top, brick, (i, w, y) => {
        const door = doors.find(d => d.edge === i);
        bands(builder, w, y, isTrudovaya, door?.n === 2);

        if (door) {
            if (door.n === 2) {
                buildCourtyard(builder, w, y, isTrudovaya);
            } else {
                buildWing(builder, w, door, isTrudovaya);

                if (!isTrudovaya && door.n === 1) {
                    buildVetArrow(builder, w * 0.5 - 0.978);
                }
            }

            buildResidenceDoor(builder, door, y, isTrudovaya);
        } else if (i === (isTrudovaya ? 3 : 5)) {
            buildFront(builder, b, w, y);
        } else {
            const narrow = w < 10;
            const hasClinic = !isTrudovaya && i === 2;

            windows(
                builder,
                w,
                narrow ? 2 : 5,
                k => !narrow && k % 2 === 0,
                hasClinic ? [clinic] : [],
            );

            if (hasClinic) {
                buildVetClinic(builder, y);
            }

            if (!isTrudovaya && i === 4) {
                buildCellar(builder, y);
            }

            if (isTrudovaya && i === 2) {
                buildCondenser(builder, -7.314, 13.215);
            }
        }

        if (w > 10) {
            buildRainPipe(builder, w * 0.5 - 0.231, top + 0.119, 0.163);
        }
    });

    buildHips(builder, b, isTrudovaya);
};

const buildVent = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0xa9_8e_63, 0, 0.671, 0, 1.249, 1.779, 1.261);
    box(matte, 0x9a_91_80, 0, 1.563, 0, 1.304, 0.096, 1.29);

    for (let i = 0; i < 4; i++) {
        builder.pose(0, 0, 0, i * Math.PI * 0.5, () => {
            box(metal, 0x47_43_38, 0, 0.757, 0.637, 0.778, 0.967, 0.035);

            for (let j = 0; j < 9; j++) {
                box(metal, 0x92_88_72, 0, 0.337 + j * 0.106, 0.701, 0.791, 0.036, 0.174, 0, 0.379);
            }
        });
    }
};

export const registerTrudovayaHouses = (block, site, frame, {architecture}) => {
    block(2590, buildHouse, 0, 1107);
    block(2277, buildHouse, 0, 1094);
    site(frame(...playOrigin), buildPlayground, 338, 14);
    const {x, z, a} = architecture[2590];
    site(frame(...frame(x, z, a).at(...vent), a), buildVent, 234, 3);
};
