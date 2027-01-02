import {
    buildGabledRoof,
    buildWallMountedAcUnit,
} from '../../../../../city/architecture/gabled-facades.js';
import {buildYardBins} from '../../../../../city/furniture/covered-bins.js';

import {officeBollards} from './office-lane.js';

const {PI} = Math;
const iron = 0x44_46_47;
const cream = 0xe0_e1_d5;
const pewter = 0x9a_a3_a4;
const ash = 0x72_7a_7c;
const silver = 0xc0_c8_c6;
const skirting = 0x68_75_81;
const glass = 0x57_5f_5c;
const signs = [-1, 1];

const buildOfficeWindow = (builder, x, wide, hasBars) => {
    const {box, metal, matte, level} = builder;
    const w = wide ? 1.435 : 1.168;
    box(matte, iron, x, 1.793, 0.039, w + 0.151, 1.966, 0.093);
    box(metal, cream, x, 1.793, 0.096, w, 1.859, 0.07);
    box(matte, glass, x, 1.791, 0.144, w - 0.108, 1.728, 0.043);
    box(metal, cream, x, 2.214, 0.189, w - 0.036, 0.059, 0.063);
    box(metal, cream, x - 0.117, 1.572, 0.186, 0.072, 1.349, 0.068);
    box(metal, ash, x, 0.839, 0.127, w + 0.197, 0.065, 0.318, 0, 0.106);

    if (!hasBars) {
        return;
    }

    level(139);

    for (let i = -4; i <= 4; i++) {
        box(metal, pewter, x + (w * i) / 8, 1.825, 0.241, 0.024, 1.984, 0.024);
    }

    for (const y of [0.915, 1.547, 2.724]) {
        box(metal, pewter, x, y, 0.237, w + 0.118, 0.029, 0.024);
    }

    level();
};

const buildDoor = (builder, x, awning = false) => {
    const {metal, concrete, box, rod} = builder;
    const h = awning ? 0.333 : 0.056;
    box(metal, ash, x, h + 1.141, 0.061, 1.148, 2.314, 0.094);
    box(metal, silver, x, h + 1.096, 0.113, 1.009, 2.181, 0.056);
    box(metal, iron, x + 0.327, h + 1.004, 0.194, 0.189, 0.042, 0.071);

    if (!awning) {
        return;
    }

    box(metal, iron, x, 2.753, 0.811, 2.182, 0.098, 1.757, 0, 0.136);
    box(concrete, ash, x, 0.082, 0.776, 2.172, 0.469, 1.531);
    box(concrete, pewter, x, 0.063, 1.76, 1.952, 0.178, 0.438);

    for (const s of signs) {
        const u = x + s * 0.969;
        rod(metal, iron, [u, 0.262, 1.547], [u, 2.619, 1.547], 0.043);
        rod(metal, iron, [u, 0.998, 1.547], [u, 0.998, 0.021], 0.046);
        rod(metal, iron, [u, 2.311, 0.032], [u, 2.627, 1.524], 0.049);
    }
};

const buildCableBox = (builder, x, z) => {
    const {box, metal} = builder;
    box(metal, 0xa2_a8_98, x, 0.885, z, 0.792, 1.941, 0.684);
    box(metal, ash, x, 1.864, z, 0.837, 0.076, 0.756);
    box(metal, 0xab_45_44, x, 0.641, z, 0.814, 0.054, 0.708);

    for (let i = 0; i < 4; i++) {
        box(metal, ash, x, 1.534 + i * 0.034, z + 0.349, 0.175, 0.015, 0.021);
    }
};

const buildSiding = (builder, width, eave) => {
    const {box, metal, level} = builder;
    box(metal, silver, 0, eave * 0.5 - 0.136, -0.096, width, eave + 0.461, 0.207);
    box(metal, skirting, 0, 0.149, 0.015, width, 0.804, 0.079);
    box(metal, ash, 0, 0.602, 0.021, width, 0.079, 0.123);

    for (const s of signs) {
        box(
            metal,
            silver,
            s * (width * 0.5 - 0.044),
            eave * 0.5,
            0.031,
            0.123,
            eave + 0.161,
            0.092,
        );
    }

    level(141);

    for (let y = 0.084; y < eave; y += 0.169) {
        box(metal, y < 0.563 ? skirting : silver, 0, y, 0.044, width, 0.031, 0.061, 0, 0.152);
    }

    level();
};

export const buildRailwayOffice = (builder, {w, l, id}) => {
    const isByPlatform = id === 5812;
    const eave = isByPlatform ? 3.313 : 3.806;
    const peak = isByPlatform ? 4.499 : 5.023;
    const {box, metal, pose} = builder;
    const roof = isByPlatform ? 0xad_5d_36 : 0x50_62_72;

    if (isByPlatform) {
        for (const [x, z, h] of officeBollards) {
            const y = builder.ground(x, z) - 0.069;

            const post = (lo, hi, r, tint) =>
                builder.rod(metal, tint, [x, y + lo, z], [x, y + hi, z], r);

            post(-0.167, h, 0.044, 0xb0_4e_2b);
            builder.level(97);
            post(h - 0.179, h - 0.092, 0.046, cream);
            post(0, 0.068, 0.084, iron);
            builder.level();
        }
    }

    buildGabledRoof(
        builder,
        w + 0.581,
        l + 0.471,
        eave,
        peak,
        roof,
        isByPlatform ? 0x9c_63_4a : 0x4b_60_78,
        false,
    );

    for (const s of signs) {
        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildSiding(builder, l, eave);

            builder.skin(metal, silver, [
                [
                    [-l * 0.5, eave - 0.142, 0],
                    [l * 0.5, eave - 0.142, 0],
                ],
                [
                    [-0.006, peak - 0.071, 0],
                    [0.006, peak - 0.071, 0],
                ],
            ]);

            box(metal, pewter, 0, eave - 0.051, 0.049, l + 0.034, 0.103, 0.089);

            if (isByPlatform) {
                if (s === 1) {
                    buildOfficeWindow(builder, -1.725, false, false);
                    buildDoor(builder, 2.439);
                }
            } else {
                for (const u of [-2.397, -0.533, 2.483]) {
                    buildOfficeWindow(builder, -u, false, true);
                }

                buildDoor(builder, -1.12, s === 1);

                if (s === 1) {
                    buildCableBox(builder, -3.76, 0.509);
                    buildCableBox(builder, 3.407, 0.697);
                    buildWallMountedAcUnit(builder, -3.407, 2.716, 0.013);
                }
            }
        });

        pose(0, 0, s * l * 0.5, s < 0 ? PI : 0, () => {
            buildSiding(builder, w, eave);

            if (s === 1) {
                return;
            }

            if (isByPlatform) {
                for (const x of [-3.951, -0.019, 3.918]) {
                    buildOfficeWindow(builder, x, true, false);
                }
            } else {
                for (const x of [-1.813, 2.433]) {
                    buildOfficeWindow(builder, x, false, true);
                }

                for (const x of [-0.358, 3.582]) {
                    buildWallMountedAcUnit(builder, x, 2.589, 0.104);
                }

                box(metal, pewter, 0, 3.561, 0.094, w + 0.061, 0.569, 0.261);
            }
        });
    }
};

export const buildOfficeBins = builder => {
    buildYardBins(builder);
    const {box, metal} = builder;
    const green = 0x38_64_47;
    const rust = 0x70_5e_50;
    box(metal, green, 5.317, 0.732, 1.076, 4.114, 1.648, 0.09);
    box(metal, green, 7.36, 0.743, 0.108, 0.094, 1.654, 2.035);
    box(metal, rust, 5.313, 0.294, 0.093, 2.988, 0.575, 1.688);

    for (const s of signs) {
        box(metal, rust, 5.313 + s * 1.621, 0.648, 0.093, 0.126, 1.151, 1.801, 0, 0, -s * 0.309);
        box(metal, 0x55_70_60, 5.323, 0.717, 0.091 + s * 0.843, 3.407, 0.964, 0.091);
        box(metal, rust, 5.321, 1.166, 0.091 + s * 0.843, 3.722, 0.128, 0.174);
    }
};
