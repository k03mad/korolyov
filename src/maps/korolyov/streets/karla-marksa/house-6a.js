import {
    addAddressPlate,
    buildPlinth,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

import {houseEntrances} from './station-yard-plan.js';

const {PI} = Math;
const sides = [-1, 1];
const plaster = 0xef_d6_c8;
const burgundy = 0x75_3c_3c;
const slate = 0x59_57_53;
const base = 0.532;
const floorHeight = 3.246;
const top = base + 2 * floorHeight;

const buildSlats = (builder, isOpen) => {
    const {box, metal} = builder;
    builder.level(168);

    for (const x of [-0.634, 0, 0.634]) {
        box(metal, 0xc0_bd_ae, x, 0.55, 0.124, 0.044, 0.892, 0.053);
    }

    if (!isOpen) {
        for (let j = 0; j < 7; j++) {
            box(metal, 0x89_94_90, 0, 0.199 + j * 0.114, 0.145, 1.211, 0.064, 0.138, 0, 0.29);
        }
    }

    builder.level();
};

const buildRoofWindow = (builder, x, color, isOpen) => {
    const {box, metal} = builder;

    builder.pose(x, top + 0.292, -0.78, 0, () => {
        box(builder.matte, color, 0, 0.526, -0.915, 1.64, 1.078, 1.858);
        gabled(builder, 0, 1.005, 0.046, 1.684, 2.127, 0.534, color, slate, color, 0.175);
        box(builder.glass, 0x33_3e_42, 0, 0.546, 0.052, 1.246, 0.875, 0.099);
        buildSlats(builder, isOpen);
        box(metal, 0xa0_9b_92, 0, 0.083, 0.162, 1.436, 0.047, 0.298);
    });
};

const buildDoor = (builder, x, y, color) => {
    const {box, metal, matte} = builder;

    builder.pose(x, y, 0, 0, () => {
        box(matte, 0x55_41_39, 0, 1.124, 0.045, 1.739, 2.314, 0.156);
        box(metal, 0x67_32_30, 0, 1.128, 0.128, 1.584, 2.183, 0.036);
        box(metal, slate, -0.216, 1.182, 0.156, 0.036, 2.142, 0.026);
        box(metal, 0xb7_b5_ac, -0.062, 1.108, 0.239, 0.038, 0.291, 0.045);
        box(metal, color, 0, 2.43, 0.782, 2.581, 0.119, 1.693, 0, 0.201);
        box(metal, color, 0, 2.221, 1.579, 2.594, 0.181, 0.086);
        box(builder.lamp, builder.light(0xff_f0_ce), 0, 2.393, 0.34, 0.326, 0.086, 0.165);

        for (const s of sides) {
            box(metal, burgundy, s * 1.117, 1.018, 1.406, 0.064, 2.451, 0.067);

            builder.rod(
                metal,
                burgundy,
                [s * 1.117, 2.431, 0.04],
                [s * 1.117, 2.136, 1.476],
                0.052,
            );
        }
    });
};

// выступы по краям фасада обрамляют два входа под красными козырьками
export const buildMarksa6A = (builder, b) => {
    const {box, level, metal, matte, pose} = builder;

    const d = b.l * 0.5,
        w = b.w * 0.5;

    buildHippedRoof(builder, b.w, b.l, top, {
        hip: 6.16,
        lift: 2.331,
        tint: 0x74_75_73,
        flues: 5,
        guards: false,
    });

    for (const side of sides) {
        const front = side === 1;

        pose(0, 0, d * side, front ? 0 : PI, () => {
            buildPlinth(builder, b.w, 0, base, -0.754, burgundy);

            const surface = {
                base,
                h: floorHeight,
                rows: 2,
                tile: wallFinish.stucco,
                kind: wallStyle.flat,
                color: plaster,
                seed: b.seed + 0.126 * side,
                height: 1.824,
            };

            if (front) {
                buildElevation(builder, {...surface, w: b.w, width: 0});

                for (const x of houseEntrances) {
                    const y = builder.ground(x, d + 1.6);
                    buildDoor(builder, x, y, x < 0 ? 0xb4_4d_39 : 0x7d_46_43);
                    buildRainPipe(builder, Math.sign(x) * 9.667, top, 0.302);
                }

                buildElevation(builder, {...surface, w: 12.817, z: 0.021, n: 4, width: 1.343});
                const width = w - 9.774;

                for (const s of sides) {
                    const x = s * (w - width * 0.5);
                    box(matte, plaster, x, top * 0.5 + 0.161, 0.084, width, top - 0.323, 0.164);
                    box(matte, burgundy, x, 0.161, 0.116, width, 0.739, 0.224);
                    buildElevation(builder, {...surface, x, w: width, z: 0.17, n: 3, width: 1.364});
                }

                addAddressPlate(builder, b.street, b.number, -w + 1.62, 2.813, 0.26);
                buildRoofWindow(builder, -15.103, 0x40_79_7a, false);
                buildRoofWindow(builder, -4.371, 0x99_48_42, true);
                buildRoofWindow(builder, 1.219, 0x96_44_44, false);
                buildRoofWindow(builder, 7.127, 0x61_74_74, true);
                buildRoofWindow(builder, 15.618, 0x3c_72_70, false);
            } else {
                buildElevation(builder, {...surface, w: b.w, n: 13, width: 1.364});
                buildRainPipe(builder, -6.116, top);
                buildRainPipe(builder, 6.116, top);
            }

            level(242);

            for (let i = 0; i < 34; i++) {
                box(
                    metal,
                    slate,
                    (i - 16.5) * (b.w / 34),
                    top - 0.168,
                    0.287,
                    0.098,
                    0.17,
                    0.488,
                    0,
                    0.199,
                );
            }

            level();
        });

        pose(w * side, 0, 0, -side * PI * 0.5, () => {
            buildPlinth(builder, b.l, 0, base, -0.754, burgundy);

            buildElevation(builder, {
                w: b.l,
                base,
                h: floorHeight,
                rows: 2,
                n: 4,
                width: 1.276,
                height: 1.836,
                color: plaster,
                seed: b.seed - 0.613 * side,
            });

            buildRoofWindow(builder, 0, 0x56_7f_80, false);
            level(227);

            for (let j = 0; j < 11; j++) {
                box(
                    metal,
                    slate,
                    (j - 5) * (b.l / 11),
                    top - 0.172,
                    0.248,
                    0.085,
                    0.179,
                    0.46,
                    0,
                    0.228,
                );
            }

            level();
        });
    }
};
