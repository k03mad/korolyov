import {streetPart} from '../../../../city/furniture/fixture-parts.js';
import {buildCrossingCabin} from '../../districts/zagoryansky/crossing-cabin.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

const {PI} = Math;
const bone = 0xe7_e5_d9;
const graphite = 0x32_35_3a;
const red = 0xc1_30_2b;
const zinc = 0x92_99_96;
const iron = 0x56_5e_66;
const ink = 0x29_35_40;

// one prefabricated watch cabin per site, on the surveyed footprints beside the tracks
const gatehouse = (builder, building, key) => {
    const {box, pose, rod, drum, panel, concrete, metal, matte, light, lamp, glass, level, ground} =
        builder;

    const gap = building.l * 0.5,
        half = building.w * 0.5,
        short = key === 1;

    const h = short ? 2.894 : 3.076;
    const blue = 0x5a_6c_85;
    let siding;

    if (short) {
        siding = 0xd1_d2_d2;
    } else {
        siding = key === 0 ? 0xc2_c0_bc : 0xc2_c5_bd;
    }

    const trim = short ? red : blue;
    box(concrete || matte, 0x89_7f_74, 0, 0.056, 0, building.w + 0.133, 1.065, building.l + 0.146);
    box(matte, siding, 0, 0.5 * h + 0.224, 0, building.w, h - 0.434, building.l);
    box(matte, blue, 0, 0.512, 0, building.w + 0.021, 0.453, building.l + 0.021);
    box(metal, trim, 0, 0.795, 0, building.w + 0.063, 0.102, building.l + 0.063);
    box(matte, graphite, 0, h - 0.049, 0, building.w + 0.123, 0.159, building.l + 0.143);
    const top = short ? 0x65_7a_8b : 0x7d_7e_7b;
    const roofH = short ? 1.184 : 1.291;
    const pitch = Math.atan(roofH / gap);

    for (const s of [-1, 1]) {
        const length = (gap + 0.327) / Math.cos(pitch);

        box(
            metal,
            top,
            0,
            h + roofH - length * 0.5 * Math.sin(pitch),
            s * (gap + 0.327) * 0.5,
            building.w + 0.622,
            0.123,
            length,
            0,
            pitch * s,
        );

        box(metal, blue, 0, h - 0.172, s * (gap + 0.322), building.w + 0.626, 0.204, 0.095);
    }

    box(metal, blue, 0, h + roofH + 0.041, 0, building.w + 0.761, 0.161, 0.283);
    box(metal, zinc, -half * 0.48, h + roofH + 0.34, 0.354, 0.322, 1.007, 0.39);
    box(metal, graphite, -half * 0.48, h + roofH + 0.828, 0.354, 0.472, 0.123, 0.548);

    const windowAt = (u, v, span, panes) => {
        const sill = 1.179,
            windowAtTop = 2.588;

        box(
            matte,
            ink,
            u,
            (windowAtTop + sill) * 0.5,
            v + 0.024,
            span + 0.115,
            windowAtTop - sill + 0.131,
            0.122,
        );

        box(
            glass,
            0x4c_66_75,
            u,
            (windowAtTop + sill) * 0.5,
            v + 0.095,
            span,
            windowAtTop - sill,
            0.051,
        );

        for (let i = 0; i <= panes; i++) {
            box(
                metal,
                bone,
                u + span * (i / panes - 0.5),
                (windowAtTop + sill) * 0.5,
                v + 0.119,
                0.068,
                windowAtTop - sill + 0.1,
                0.112,
            );
        }

        for (const y of [sill, windowAtTop, windowAtTop - 0.312]) {
            box(metal, bone, u, y, v + 0.154, span + 0.084, 0.061, 0.099);
        }

        box(metal, zinc, u, sill - 0.067, v + 0.145, span + 0.217, 0.076, 0.304, 0, 0.123);
        box(metal, blue, u, windowAtTop + 0.128, v + 0.15, span + 0.212, 0.141, 0.315);
    };

    for (const s of [-1, 1]) {
        pose(s * half, 0, 0, -s * PI * 0.5, () => {
            const n = 19;

            for (let j = 0; j < n; j++) {
                const span = building.l / n;

                box(
                    matte,
                    siding,
                    (j - (n - 1) * 0.5) * span,
                    h + 0.5 * roofH * (1 - Math.abs(j - 9) / 9) - 0.117,
                    0.012,
                    span + 0.012,
                    0.214 + roofH * (1 - Math.abs(j - 9) / 9),
                    0.088,
                );
            }

            windowAt(0, 0, short ? 2.344 : 3.182, short ? 3 : 4);

            for (const sign of [-1, 1]) {
                box(
                    metal,
                    blue,
                    sign * (gap + 0.238) * 0.5,
                    h + roofH * 0.5 - 0.056,
                    0.172,
                    (gap + 0.233) / Math.cos(pitch),
                    0.193,
                    0.123,
                    0,
                    0,
                    -sign * pitch,
                );

                drum(metal, blue, sign * gap * 0.947, h * 0.5, 0.087, 0.068, h, 0.068, 7);
            }
        });
    }

    windowAt(-0.364, gap, building.w * 0.589, 5);
    box(metal, ink, 0.604 * half, 1.342, -gap - 0.041, 1.226, 2.526, 0.117);
    box(metal, blue, 0.604 * half, 1.342, -gap - 0.109, 1.076, 2.329, 0.039);
    box(metal, zinc, 0.604 * half, 2.662, -gap - 0.472, 1.661, 0.097, 1.158, 0, -0.139);
    box(metal, ink, -1.147, 1.782, -gap - 0.094, 0.707, 0.382, 0.251);

    for (let i = 0; i < 4; i++) {
        box(metal, blue, -1.145, 1.697 + 0.06 * i, -gap - 0.228, 0.638, 0.029, 0.037);
    }

    const lightX = half - 0.638;
    box(metal, ink, lightX, 2.732, gap + 0.121, 0.402, 0.228, 0.247, 0, 0.229);
    box(lamp, light(0xff_e6_b4, 0.783), lightX, 2.691, gap + 0.237, 0.338, 0.163, 0.043, 0, 0.229);
    level(172);
    const n = Math.floor(building.w / 0.347);

    for (let i = 1; i < n; i++) {
        box(matte, 0x9f_9e_99, building.w * (i / n - 0.5), 1.81, gap + 0.007, 0.018, 2.253, 0.021);
    }

    for (let i = 0; i < 5; i++) {
        const u = (i - 2) * 0.503;

        rod(
            metal,
            graphite,
            [u, ground(u, gap + 0.805), gap + 0.805],
            [u, 1.013, gap + 0.805],
            0.063,
            0.063,
            6,
        );
    }

    box(metal, zinc, 0, 1.033, gap + 0.805, 2.131, 0.068, 0.071);
    const sign = builder.letters('ПОСТ');
    box(matte, blue, half - 0.606, 2.144, gap + 0.058, 0.791, 0.331, 0.074);
    panel(sign, bone, half - 0.606, 2.139, gap + 0.103, 0.669, 0.226);

    for (const s of [-1, 1]) {
        const x = half * s;
        box(metal, bone, x, 1.882, gap, 0.073, 2.211, 0.102);
        box(metal, bone, x, 1.882, -gap, 0.073, 2.211, 0.102);
    }
};

const summerHouse = (builder, building) => {
    const {box, matte, metal, level, pose} = builder;
    const half = building.w * 0.5;
    const gap = building.l * 0.5;
    const roof = 3.581;
    const h = 3.786;
    const green = 0x37_79_69;
    box(matte, 0x80_74_67, 0, 0.18, 0, building.w + 0.22, 1.447, building.l + 0.19);
    box(matte, 0x89_65_4b, 0, 2.091, 0, building.w, 3.319, building.l);
    const tilt = Math.atan(roof / gap);

    for (const s of [-1, 1]) {
        const span = (gap + 0.61) / Math.cos(tilt);

        box(
            metal,
            green,
            0,
            h + roof - span * 0.5 * Math.sin(tilt),
            s * (0.61 + gap) * 0.5,
            building.w + 1.184,
            0.176,
            span,
            0,
            tilt * s,
        );

        box(metal, 0x25_60_52, 0, h - 0.246, s * (gap + 0.616), building.w + 1.14, 0.296, 0.127);

        pose(s * half, 0, 0, -s * PI * 0.5, () => {
            for (let j = 0; j < 20; j++) {
                const dy = roof / 20;

                box(
                    matte,
                    j % 2 ? 0x92_6f_57 : 0x74_51_3b,
                    0,
                    h + (j - 0.54) * dy,
                    0,
                    (1 - j / 20) * building.l,
                    dy + 0.056,
                    0.142,
                );
            }

            box(matte, bone, 0, h + 1, 0.091, 1.221, 1.77, 0.117);
            box(builder.glass, 0x37_46_45, 0, h + 1, 0.159, 0.966, 1.525, 0.039);
        });

        for (let i = 0; i < 5; i++) {
            const x = (i - 2) * 2.591;
            box(matte, bone, x, 2.004, gap * s, 1.69, 1.961, 0.129);
            box(builder.glass, 0x37_46_45, x, 2.004, (gap + 0.084) * s, 1.48, 1.739, 0.065);
            box(matte, bone, x, 2.004, (gap + 0.125) * s, 0.079, 1.74, 0.06);
        }
    }

    box(metal, graphite, -3.42, h + roof - 0.09, 0.413, 0.18, 2.523, 0.183);
    level(269);

    for (let j = 0; j < 14; j++) {
        box(
            matte,
            0x65_47_30,
            0,
            0.785 + 0.211 * j,
            0,
            building.w + 0.015,
            0.035,
            building.l + 0.018,
        );
    }
};

const lineSide = (builder, gate) => {
    const {f, box, pose, rod, drum, level, ground, metal, matte, lamp, light} = builder;
    const {road, key} = gate;
    const steel = 0x73_6b_60;

    // flangeways and removable rubber pads in the driving lanes, planks at the edge
    for (const path of gate.paths) {
        const {axis} = path;
        const width = road.half / Math.max(0.83, Math.abs(Math.sin(axis.a - f.a)));
        const yaw = axis.a - f.a - PI * 0.5;
        const n = Math.ceil((2 * width) / 0.814);
        const span = (2 * width) / n;
        const {x, z} = axis;

        for (let i = 0; i < n; i++) {
            const u = span * (i + 0.5) - width;
            const [x0, z0] = f.local(x + axis.s * u, z - axis.c * u);
            const y = ground(x0, z0);

            pose(x0, y, z0, yaw, () => {
                level(135);

                const tiltX =
                    ground(x0 + 0.517 * Math.cos(yaw), z0 + 0.517 * Math.sin(yaw)) -
                    ground(x0 - 0.517 * Math.cos(yaw), z0 - 0.517 * Math.sin(yaw));

                const tiltZ =
                    ground(x0 + 0.5 * Math.sin(yaw), z0 - 0.5 * Math.cos(yaw)) -
                    ground(x0 - 0.5 * Math.sin(yaw), z0 + 0.5 * Math.cos(yaw));

                pose(
                    0,
                    0,
                    0,
                    0,
                    () => {
                        for (const [v, t] of [
                            [-1.583, 1.403],
                            [0, 1.319],
                            [1.583, 1.403],
                        ]) {
                            box(
                                matte,
                                (i + key) % 4 === 0 ? 0x46_46_46 : 0x39_39_3a,
                                0,
                                0.032,
                                v,
                                span - 0.027,
                                0.039,
                                t,
                            );

                            for (let k = -2; k <= 2; k++) {
                                const a = k * (span - 0.057) * 0.2;
                                box(matte, 0x57_52_4b, a, 0.052, v, 0.036, 0.007, t - 0.071);
                            }

                            for (const sign of [-1, 1]) {
                                box(
                                    metal,
                                    steel,
                                    (span * 0.5 - 0.073) * sign,
                                    0.054,
                                    v,
                                    0.049,
                                    0.008,
                                    0.087,
                                );
                            }
                        }
                    },
                    1,
                    tiltZ,
                    tiltX,
                );
            });
        }

        level(182);

        for (const side of key === 2 ? [-Math.sign(axis.s)] : [-1, 1]) {
            const lead = key === 2 ? 8.512 : width + 1.381;

            for (let j = 0; j < 20; j++) {
                const along = axis.s * lead * side;
                const across = (j - 9.5) * 0.251;

                if (Math.abs(Math.abs(across) - 0.76) < 0.171) {
                    continue;
                }

                const [u, v] = f.local(
                    x + along + axis.c * across,
                    z - axis.c * lead * side + axis.s * across,
                );

                const y = ground(u, v);

                box(
                    matte,
                    j % 3 === 0 ? 0x92_67_4b : 0x9d_77_58,
                    u,
                    y + 0.084,
                    v,
                    2.01,
                    0.087,
                    0.239,
                    yaw,
                );
            }
        }
    }

    level(261);

    for (const [q, body] of gate.posts) {
        const [u, v] = f.local(q.x, q.z),
            y = ground(u, v);

        streetPart(
            builder,
            u,
            v,
            'bollard',
            () => {
                pose(u, y, v, q.a - f.a, () => {
                    box(matte, 0xe6_e1_d3, 0, 0.384, 0, 0.116, 0.968, 0.122);
                    box(matte, graphite, 0, 0.791, 0, 0.122, 0.177, 0.127);
                    box(matte, bone, 0, 0.888, 0, 0.114, 0.054, 0.119, 0, 0.124);
                    box(metal, red, 0, 0.782, 0.068, 0.071, 0.091, 0.022);
                    box(metal, bone, 0, 0.782, -0.068, 0.071, 0.091, 0.022);
                });
            },
            y,
            body,
        );
    }

    // track circuit cabinets, control box, lenses and lamps for the duty crew
    for (const [j, end] of gate.ends.entries()) {
        const [u, v] = f.local(end.x, end.z);
        const a = end.a - f.a;
        const y = ground(u, v);
        const off = end.right;
        level(386);

        pose(u, y, v, a, () => {
            const sign = j === 1 ? 1 : -1;
            const h = 7.787;

            const ax = off + 0.992,
                az = 1.744;

            const base =
                ground(
                    u + ax * Math.cos(a) - az * Math.sin(a),
                    v + ax * Math.sin(a) + az * Math.cos(a),
                ) - y;

            drum(matte, 0x8c_89_81, ax, h * 0.5 + base - 0.157, az, 0.161, h + 0.381, 0.098, 8);

            for (const k of [-1, 1]) {
                const ht = h + base - 0.086;

                rod(
                    metal,
                    iron,
                    [ax, ht - 0.214, az],
                    [ax + 0.167 * k, ht + 0.141, az - 0.126 * k],
                    0.053,
                );

                box(
                    metal,
                    graphite,
                    ax + 0.181 * k,
                    ht + 0.171,
                    az - 0.136 * k,
                    0.351,
                    0.331,
                    0.115,
                    0,
                    -0.565,
                    0,
                );

                box(
                    lamp,
                    light(0xff_e6_c6, 0.826),
                    ax + 0.181 * k,
                    ht + 0.115,
                    az - 0.136 * k + 0.062,
                    0.309,
                    0.274,
                    0.047,
                    0,
                    -0.565,
                );
            }

            level(202);

            for (const s of [-1, 1]) {
                const innerV = off * s;
                box(matte, iron, innerV, 0.257, -3.117, 0.426, 0.537, 0.756);
                box(metal, zinc, innerV, 0.526, -3.117, 0.496, 0.087, 0.854, 0, 0, -0.038 * s);
                box(metal, ink, innerV, 0.611, -3.197, 0.294, 0.158, 0.437);

                rod(
                    metal,
                    graphite,
                    [innerV, 0.673, -3.172],
                    [innerV, 0.962, -3.507],
                    0.096,
                    0.096,
                    6,
                );

                rod(
                    metal,
                    graphite,
                    [innerV, 0.97, -3.43],
                    [innerV, 0.97, -3.837],
                    0.229,
                    0.229,
                    10,
                );

                rod(
                    matte,
                    0x49_2c_28,
                    [innerV, 0.97, -3.804],
                    [innerV, 0.97, -3.853],
                    0.187,
                    0.187,
                    10,
                );

                box(metal, zinc, innerV, 0.367, -2.693, 0.391, 0.174, 0.063);

                for (let l = 0; l < 4; l++) {
                    box(metal, iron, innerV, 0.322 + l * 0.031, -2.657, 0.269, 0.012, 0.023);
                }
            }

            if (key === 2 || j === 0) {
                const bx = -(off + 1.052);

                for (let i = -1; i <= 1; i++) {
                    const tx = bx - 0.652 * i;
                    box(matte, 0x76_7a_7b, tx, 0.183, -1.62, 0.639, 0.293, 0.51);

                    box(
                        metal,
                        i === -1 ? 0x89_8c_8d : 0x93_96_9a,
                        tx,
                        0.878,
                        -1.62,
                        0.645,
                        1.383,
                        0.434,
                    );

                    box(metal, iron, tx, 0.899, -1.381, 0.581, 1.164, 0.058);
                    box(metal, 0x96_9d_a1, tx, 0.899, -1.351, 0.543, 1.137, 0.028);
                    box(metal, graphite, tx + 0.172, 0.896, -1.331, 0.031, 0.141, 0.029);
                    box(metal, 0x99_98_96, tx, 1.612, -1.616, 0.721, 0.086, 0.557, 0, 0.057);
                }
            }

            if (key === 2 && sign < 0) {
                // a low hinged service gate next to the pedestrian path
                const z = 4.254;

                for (const x of [off + 1.317, off + 4.374]) {
                    drum(metal, bone, x, 0.517, z, 0.061, 1.183, 0.061, 8);

                    for (const innerY of [0.23, 0.697, 1.044]) {
                        drum(metal, red, x, innerY, z, 0.063, 0.211, 0.063, 8);
                    }
                }

                for (const innerY of [0.584, 1.043]) {
                    box(metal, bone, off + 2.848, innerY, z, 3.019, 0.063, 0.065);

                    for (let k = 0; k < 4; k++) {
                        box(metal, red, off + 1.551 + k * 0.747, innerY, z, 0.362, 0.069, 0.069);
                    }
                }
            }
        });
    }
};

// dedicated sites keep the small gate hardware out of the distant station batches
export const registerRailCrossingGatehouses = (site, cityData) => {
    for (const gate of cityData.trains.crossings) {
        const b = cityData.architecture[gate.hut],
            p = gate.centre;

        site(
            createSiteFrame(b.x, b.z, b.a + (gate.key === 1 ? 0 : PI)),
            parts =>
                gate.key === 2 ? buildCrossingCabin(parts, b) : gatehouse(parts, b, gate.key),
            638,
        );

        site(createSiteFrame(p.x, p.z, p.a), parts => lineSide(parts, gate), 393, 36);
    }

    const b = cityData.architecture[4931];
    site(createSiteFrame(b.x, b.z, b.a), p => summerHouse(p, b), 566, 14);
};
