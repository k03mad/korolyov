import {createFuelStationGraphics} from './branding.js';
import {buildFuelStationFittings} from './fittings.js';
import {buildFuelDispenser, buildFuelPriceBoard} from './pumps.js';
import {buildFuelStationShop} from './shop.js';

const {PI} = Math;
const grey = 0x8e_91_8f;
const white = 0xe6_e5_df;
const aluminium = 0xb9_bc_b9;

const getOffset = (low, side, center) => {
    if (low) {
        return 0;
    }

    return side === 0 ? -center : center;
};

// a curved glossy insert wraps around each side of the folded steel parapet
const rim = (builder, art, width, side) => {
    const {box, metal, lamp, light, level, matte} = builder;
    const {i, tone, face, logo} = art;
    const logoWidth = Math.min(0.666 * width, i === 3 ? 6.784 : 5.151);
    const inset = width * 0.5 - logoWidth * 0.5 - 0.045;
    const low = side % 2;
    const pumped = i === 0 || i === 7;
    const center = low && i === 0 ? 0 : inset;
    box(metal, i === 7 ? aluminium : white, 0, 0.446, 0.013, width + 0.041, 0.858, 0.074);

    if (pumped) {
        const profile = [
            [0.101, 0.068],
            [0.148, 0.127],
            [0.308, 0.179],
            [0.545, 0.177],
            [0.716, 0.125],
            [0.806, 0.067],
        ];

        const blue = tone;

        builder.skin(
            metal,
            blue,
            profile.map(([v, u]) => [
                [-width * 0.5, v, u],
                [width * 0.5, v, u],
            ]),
        );

        if (i === 0) {
            let x;

            if (low) {
                x = center;
            } else {
                x = side === 0 ? -center : center;
            }

            box(metal, white, x, 0.45, 0.127, logoWidth + 0.136, 0.737, 0.107);
            face(logo, x, 0.455, 0.185, logoWidth, 0.703, light(0xff_ff_ff, 0.967));
        }
    } else if (i === 1) {
        box(metal, 0x4e_aa_37, 0, 0.56, 0.122, width + 0.191, 0.671, 0.183);
        box(metal, grey, 0, 0.138, 0.119, width + 0.21, 0.217, 0.229);

        if (side === 0) {
            for (const [x, y, tint] of [
                [-0.279, 2.746, 0x16_82_4a],
                [0.159, 2.246, 0xc0_26_3c],
            ]) {
                const flame = (u, v) => [
                    x + 0.45 * Math.sin(u * 4.876 - 2.614) + v,
                    y + u * 1.832,
                    0.011,
                ];

                builder.skin(
                    metal,
                    tint,
                    Array.from({length: 11}, (_, j) => {
                        const u = j * 0.1;
                        const widthAt = 0.327 * Math.sin(Math.PI * u);
                        return [flame(u, -widthAt), flame(u, widthAt)];
                    }),
                );
            }

            box(metal, grey, 0, 1.754, 0, 0.071, 1.849, 0.076);
        }
    } else if (i === 2) {
        let shift;

        if (low) {
            shift = 0;
        } else {
            shift = side === 0 ? -inset + 0.342 : inset - 0.342;
        }

        box(metal, 0xb3_b4_b1, 0, 0.129, 0.072, width + 0.075, 0.143, 0.085);
        box(metal, tone, 0, 0.534, 0.086, width + 0.117, 0.642, 0.129);
        box(lamp, light(0xff_13_32, 1.228), 0, 0.193, 0.153, width + 0.124, 0.069, 0.056);
        box(lamp, light(0xff_f9_f2, 0.782), 0, 0.245, 0.155, width + 0.124, 0.022, 0.053);
        face(logo, shift, 0.55, 0.161, 3.396, 0.577, light(0xff_ff_ff, 0.965));
    } else if (i === 3) {
        box(metal, art.base, 0, 0.196, 0.083, width, 0.245, 0.152);
        box(lamp, light(0x27_8b_ff, 1.411), 0, 0.193, 0.162, width, 0.105, 0.023);

        if (!low || side === 1) {
            const x = low ? 0 : width * 0.5 - logoWidth * 0.5 - 0.615;
            box(metal, 0xf5_f5_ee, x, 0.762, 0.089, logoWidth + 0.12, 0.933, 0.205);
            face(logo, x, 0.761, 0.206, logoWidth, 0.891, builder.light(0xff_ff_ff));

            for (let j = 0; j < 4; j++) {
                box(
                    metal,
                    j % 2 ? 0xa2_c8_e3 : 0x04_72_b8,
                    x + logoWidth * 0.5 - 0.105 + 0.338 * j,
                    0.464,
                    0.224,
                    0.165,
                    0.193,
                    0.063,
                    0,
                    0,
                    0.471,
                );
            }
        }
    } else if (i === 5 || i === 6) {
        box(metal, tone, 0, 0.622, 0.058, width + 0.073, 0.236, 0.135);
        box(metal, tone, 0, 0.156, 0.072, width + 0.049, 0.149, 0.164);

        if (low && i === 5) {
            face(logo, 0, 0.49, 0.197, 3.257, 0.861);
        }
    } else {
        box(metal, tone, 0, 0.128, 0.071, width, 0.117, 0.109);
        face(logo, side % 2 ? 0 : -inset, 0.502, 0.087, logoWidth, 0.649);
    }

    level(228);
    const n = Math.max(2, Math.round(width / 2.661));

    for (let j = 1; j < n; j++) {
        const u = (j / n - 0.5) * width;

        if (i === 2) {
            continue;
        }

        if (i === 0 && Math.abs(u - getOffset(low, side, center)) < logoWidth * 0.5) {
            continue;
        }

        box(
            matte,
            pumped ? 0x26_37_4d : grey,
            u,
            0.457,
            pumped ? 0.178 : 0.057,
            0.021,
            0.699,
            0.019,
        );
    }

    box(metal, white, 0, 0.891, 0, width + 0.087, 0.136, 0.241);
    box(metal, grey, 0, 0.017, 0.041, width + 0.106, 0.066, 0.187);

    if (i === 0) {
        box(lamp, light(0xd5_e7_ff, 0.804), 0, 0.061, 0.113, width, 0.041, 0.087);
    }

    level();
};

const canopy = (builder, s, art) => {
    const {box, lamp, metal, matte, light, level, pose} = builder;
    const {x, z, a, w: width, d, cap} = s.roof;

    pose(x, cap, z, a, () => {
        box(matte, 0x9e_a3_a4, 0, 0.41, 0, width, 0.796, d);
        box(metal, grey, 0, 0.773, 0, width - 0.026, 0.078, d - 0.026);

        for (let k = 0; k < 4; k++) {
            const side = k % 2;
            const half = 0.5 * (side ? width : d);
            const innerAngle = k * PI * 0.5;

            pose(-Math.sin(innerAngle) * half, 0, Math.cos(innerAngle) * half, innerAngle, () =>
                rim(builder, art, side ? d : width, k),
            );
        }

        const nx = Math.ceil(width / 4.55),
            nz = Math.max(2, Math.round(d / 4.11));

        const color = 0xbf_c3_c5;
        const lighted = art.i === 3 ? 0xff_e6_bc : 0xee_ef_fa;
        box(matte, color, 0, -0.013, 0, width - 0.092, 0.041, d - 0.146);
        level(168);
        const strips = Math.floor(width / 0.512);

        for (let i = 1; i < strips; i++) {
            box(metal, 0x85_89_89, width * (i / strips - 0.5), -0.036, 0, 0.013, 0.012, d - 0.126);
        }

        for (let j = 1; j < nz; j++) {
            box(metal, grey, 0, -0.049, d * (j / nz - 0.5), width, 0.031, 0.038);
        }

        level(252);

        for (let i = 0; i < nx; i++) {
            for (let j = 0; j < nz; j++) {
                const innerX = width * ((i + 0.5) / nx - 0.5);
                const innerZ = d * ((j + 0.5) / nz - 0.5);
                box(metal, grey, innerX, -0.057, innerZ, 0.621, 0.081, 0.518);
                box(metal, white, innerX, -0.099, innerZ, 0.538, 0.036, 0.467);
                box(lamp, light(lighted, 0.757), innerX, -0.128, innerZ, 0.472, 0.027, 0.378);
            }
        }

        level();
    });

    // short glazed walkway across to the kiosk on Sovetskaya
    if (s.index === 8) {
        box(metal, aluminium, -0.527, 4.039, 1.669, 9.12, 0.586, 6.17);
        box(matte, white, -0.527, 3.756, 1.669, 9.17, 0.071, 6.19);
    }

    if (s.index === 9) {
        // raised round crown over the last bay on Legostaeva
        for (const [r, h, y, color] of [
            [4.663, 0.717, 5.654, white],
            [4.681, 0.215, 5.946, art.tone],
            [4.597, 1.071, 6.561, 0x34_4c_6d],
            [4.701, 0.138, 6.19, white],
            [4.751, 0.672, 7.346, art.tone],
            [4.78, 0.142, 7.72, aluminium],
        ]) {
            builder.drum(metal, color, 8.52, y, 1.34, r, h, r, 32);
        }

        level(220);

        for (let i = 0; i < 20; i++) {
            const canopyAngle = (i * PI) / 10;

            box(
                metal,
                aluminium,
                8.52 - 4.595 * Math.sin(canopyAngle),
                6.635,
                1.34 + 4.595 * Math.cos(canopyAngle),
                0.089,
                1.021,
                0.067,
                canopyAngle,
            );
        }

        level();
        box(metal, white, 8.58, 4.973, 1.34, 8.094, 0.596, 7.46);
        box(metal, art.tone, 8.58, 4.804, 1.34, 8.14, 0.167, 7.511);
    }
};

export const registerFuelStations = (site, data) => {
    for (const s of data.stations) {
        site(
            s.f,
            p => {
                const art = createFuelStationGraphics(p, s);
                canopy(p, s, art);
                s.pumps.forEach((v, k) => buildFuelDispenser(p, s, art, v, k));
                buildFuelPriceBoard(p, s, art);
                buildFuelStationShop(p, s, art);
                buildFuelStationFittings(p, s, art);
            },
            671,
            39,
        );
    }
};
