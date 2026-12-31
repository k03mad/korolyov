import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {
    buildCladding,
    buildAirConditioner,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {buildClinicEntrance} from './clinic-entrance.js';

const {PI} = Math;
const ivory = 0xe9_da_b5;
const edge = 0xaa_94_76;
const cocoa = 0x78_54_4b;
const frame = 0x4c_3c_34;
const floor = 1.714;
const eave = 9.437;
const green = 0x00_8c_66;

const clinicWindow = (builder, x, y, z, basement = false) => {
    const {box, metal} = builder;
    const h = basement ? 0.864 : 1.817;
    const w = basement ? 1.235 : 1.482;
    box(metal, frame, x, y, z, w, h, 0.131);
    box(builder.glass, 0x68_78_79, x, y, z + 0.073, w - 0.134, h - 0.141, 0.065);
    box(metal, frame, x, y - h / 2, z + 0.098, w + 0.136, 0.068, 0.174);

    if (basement) {
        for (let i = -2; i <= 2; i++) {
            box(metal, frame, x + i * 0.215, y, z + 0.125, 0.029, h, 0.041);
        }
    } else {
        box(metal, frame, x, y - 0.19, z + 0.119, 0.071, h - 0.427, 0.042);
        box(metal, frame, x, y + 0.479, z + 0.121, w, 0.074, 0.046);
    }
};

const steppedCrown = (builder, width, depth) => {
    for (let i = 0; i < 3; i++) {
        const w = width - i * 2.345;
        const y = eave + i * 0.571;
        builder.box(builder.matte, ivory, 0, y + 0.282, -depth / 2, w, 0.604, depth);

        builder.box(
            builder.metal,
            frame,
            0,
            y + 0.589,
            -depth / 2,
            w + 0.061,
            0.079,
            depth + 0.172,
        );

        buildCladding(builder, 0, 0.041, w, y, y + 0.551, ivory, 0.726, 0.641, edge);
    }

    clinicWindow(builder, 0, 9.715, 0.073, true);
};

const tiledWall = (builder, w) => {
    buildCladding(builder, 0, 0.022, w, -0.831, floor, cocoa, 0.663, 0.657, 0x64_43_3b);
    buildCladding(builder, 0, 0.029, w, floor, eave, ivory, 0.683, 0.681, edge);
};

const pharmacy = builder => {
    const {box, metal} = builder;

    buildChannelLetters(
        builder,
        'АПТЕКА',
        -0.964,
        5.342,
        0.216,
        5.644,
        0.804,
        green,
        0x18_67_57,
        0.178,
    );

    const cross = builder.light(0x18_ee_ae, 0.746);

    for (const s of [-1, 1]) {
        const w = s > 0 ? 1.073 : 0.394;
        const h = s > 0 ? 0.394 : 1.073;
        box(metal, green, 3.148, 5.408, 0.212, w, h, 0.318);
        box(builder.lamp, cross, 3.148, 5.408, 0.391, w - 0.066, h - 0.061, 0.038);
    }
};

const sideWing = (builder, w, front, street) => {
    const {box, matte} = builder;
    box(matte, ivory, 0, eave / 2, -0.286, w, eave, 0.531);
    tiledWall(builder, w);
    steppedCrown(builder, w, 0.815);

    for (const x of [-1.884, 1.882]) {
        clinicWindow(builder, x, 0.684, 0.081, true);
        clinicWindow(builder, x, 3.432, 0.098);
        clinicWindow(builder, x, 7.114, 0.099);
    }

    if (front && street) {
        pharmacy(builder);
        buildAirConditioner(builder, 0.618, 0.671, 0.135);
    } else {
        buildAirConditioner(builder, -0.74, 0.724, 0.145);
    }
};

export const buildFamilyClinic = (builder, b) => {
    const {w, l} = b;
    const {box, matte, metal, pose} = builder;
    const wing = 8.875;
    const span = w - 2 * wing;
    box(matte, ivory, 0, eave / 2, 0, w - 0.086, eave, l - 0.093);

    buildHippedRoof(builder, w, l, eave, {
        hip: 7.047,
        lift: 1.743,
        tint: 0x61_4b_43,
        guards: false,
        flues: 2,
    });

    for (const s of [-1, 1]) {
        pose(0, 0, (s * l) / 2, s > 0 ? 0 : PI, () => {
            tiledWall(builder, span + 0.091);

            for (const x of [-7.227, -4.565, -1.272, 1.217, 4.939, 7.794]) {
                clinicWindow(builder, x, 3.445, 0.082);
                clinicWindow(builder, x, 7.115, 0.084);
            }

            for (const t of [-1, 1]) {
                const x = (t * (w - wing)) / 2;
                pose(x, 0, 0.495, 0, () => sideWing(builder, wing, t === -s, s < 0));
                buildRainPipe(builder, t * (span / 2 - 0.269), eave, 0.214);
            }

            box(metal, frame, 0, eave - 0.047, 0.174, span, 0.133, 0.451);
            buildAirConditioner(builder, -4.445, 5.698, 0.049);
            buildAirConditioner(builder, 6.693, 5.618, 0.039);
            box(matte, 0x9f_76_3e, 0, 1.474, 0.147, span, 0.933, 0.141);
        });
    }

    for (const t of [-1, 1]) {
        pose((t * w) / 2, 0, 0, (-t * PI) / 2, () => {
            tiledWall(builder, l + 0.979);

            for (const s of [-1, 1]) {
                clinicWindow(builder, 6.599 * s, 3.443, 0.114);
                clinicWindow(builder, 6.599 * s, 7.117, 0.109);
                clinicWindow(builder, 6.599 * s, 0.664, 0.106, true);
            }

            if (t > 0) {
                buildClinicEntrance(builder);
            } else {
                buildCladding(
                    builder,
                    0,
                    0.142,
                    8.298,
                    eave - 0.133,
                    10.367,
                    ivory,
                    0.692,
                    0.683,
                    edge,
                );

                box(metal, frame, 0, 10.385, 0.027, 8.358, 0.101, 0.483);

                for (const x of [-2.814, 2.813]) {
                    clinicWindow(builder, x, 3.428, 0.109);
                    clinicWindow(builder, x, 7.114, 0.116);
                }

                box(metal, frame, 0, 2.874, 0.121, 1.687, 2.475, 0.157);
                box(metal, frame, 0, 4.361, 1.113, 3.275, 0.138, 2.425, 0, 0.109);

                for (let i = 0; i < 10; i++) {
                    const high = 1.714 * (1 - i / 10);

                    box(
                        builder.granite,
                        0x95_83_78,
                        0,
                        high * 0.5,
                        0.836 + i * 0.307,
                        2.541,
                        high,
                        1.479,
                    );
                }
            }
        });
    }
};
