import {buildDriverDoor} from './cab.js';
import {buildDemikhovo, ED_SEAM} from './demikhovo.js';
import {drawTrainMarkings} from './materials.js';
import {buildTrainAirConditioner, buildTrainChassis, buildTrainLink} from './running-gear.js';
import {buildIvolga, buildEp2dm, IVOLGA_SEAM, EP2_DM_SEAM} from './streamlined.js';

const {PI} = Math;
const shadow = 0x15_19_1f;
const black = 0x19_23_31;
const iron = 0x3e_45_4d;
const chrome = 0xb3_ba_bf;
const white = 0xe7_eb_ee;
const red = 0xda_28_28;
const orange = 0xe9_77_25;
const yellow = 0xe5_9a_33;
const blue = 0x18_55_96;
const grey = 0x6a_74_7d;
const steel = 0x91_9a_a1;
const silver = 0xc4_c8_cb;
const rail = 0x7d_84_8a;
const warm = 0xaf_25_30;
const ivEdging = 0xbd_1b_37;
const glassTint = 0x8c_9c_a6;

// longitudinal distances from centre, using the same datum for the recess and both sliding leaves
export const doorStations = (model, cab) => {
    if (model.type === 'ivolga') {
        return cab ? [1.164, 8.199] : [-7.706, 0, 7.706];
    }

    const end = (cab ? model.cab : model.trailer) * 0.5;
    return [cab ? (model.type === 'ep' ? 6.277 : 4.768) - end : 1.689 - end, end - 1.689];
};

const shell = (builder, start, end, cab, iv, ep) => {
    const {
        paint: m,
        box,
        skin,
        level,
        model: {width, roof},
    } = builder;

    const d = end - start;
    const z = (end + start) * 0.5;
    const r = width * 0.5;
    let top;

    if (iv) {
        top = 3.608;
    } else {
        top = ep ? 3.615 : 3.629;
    }

    let low;

    if (iv) {
        low = 1.267;
    } else {
        low = ep ? 1.411 : 1.654;
    }

    const body = iv || ep ? white : silver;
    let base;

    if (iv) {
        base = blue;
    } else {
        base = ep ? steel : grey;
    }

    let cap;

    if (iv) {
        cap = 0x51_5e_6b;
    } else {
        cap = ep ? 0x67_69_6b : 0x75_6f_6b;
    }

    // bevels over the underframe, flat-sided window bays and a rolled roof edge
    const roll = [
        [r, 1.311],
        [r, low],
        [r, top],
        [r - 0.035, roof - 0.363],
        [r - 0.131, roof - 0.196],
        [r - 0.262, roof - 0.086],
        [r - 0.533, roof - 0.016],
        [0, roof],
    ];

    for (const s of [-1, 1]) {
        const q = (u, list) => list.map(([x, y]) => [s * x, y, u]);
        const panel = (col, list) => skin(m, col, [q(start, list), q(end, list)], s < 0);

        panel(base, [
            [r - 0.246, 0.984],
            [r - 0.074, 1.032],
            [r, 1.188],
            [r, low],
        ]);

        panel(body, [
            [r, low],
            [r, top],
        ]);

        panel(cap, roll.slice(2));

        if (!cab || s === 1) {
            buildTrainLink(builder, end * s, s, iv);
        }
    }

    if (!iv) {
        level(287);

        for (const s of [-1, 1]) {
            const x = s * 1.381;
            box(m, rail, x, roof - 0.075, z, 0.137, 0.107, d - 0.212);
            box(m, steel, s * 0.962, roof + 0.071, z, 0.121, 0.137, d - 0.351);

            for (let j = 0; j < 4; j++) {
                box(
                    m,
                    iron,
                    1.667 * s,
                    roof - 0.196,
                    start + (j + 0.53) * d * 0.249,
                    0.135,
                    0.187,
                    1.009,
                );
            }
        }

        level();
    }

    const pos = cab ? [-2.747, 6.928] : [-6.141, 1.066];

    for (const [i, t] of pos.entries()) {
        let cabOffset;

        if (iv) {
            cabOffset = 4.128;
        } else {
            cabOffset = i ? 2.798 : 3.329;
        }

        buildTrainAirConditioner(builder, t, cabOffset, iv);
    }
};

const entrance = (builder, x, iv, ep) => {
    const {paint: m, box, rod, level} = builder;
    const w = builder.model.door;
    let trim;

    if (iv) {
        trim = black;
    } else {
        trim = ep ? orange : red;
    }

    box(m, trim, x, 2.435, 0.019, w + 0.194, 2.491, 0.033);
    box(m, shadow, x, 2.431, 0.04, w + 0.07, 2.402, 0.021);

    drawTrainMarkings(
        builder,
        builder.saloon,
        12 + Number(x > 0),
        x,
        2.43,
        0.054,
        w - 0.021,
        2.308,
    );

    box(m, chrome, x, 1.211, 0.062, w + 0.107, 0.084, 0.144);
    level(108);

    for (const u of [-1, 1]) {
        const edge = x + u * (w * 0.5 - 0.122);
        rod(m, iv ? chrome : yellow, [edge, 1.393, 0.079], [edge, 3.327, 0.079], 0.032, 0.03, 6);
        box(m, steel, x + u * (w * 0.5 + 0.068), 2.441, 0.062, 0.032, 2.34, 0.028);
    }

    box(m, yellow, x, 1.269, 0.093, w, 0.022, 0.069);

    if (!iv) {
        for (let i = 0; i < 2; i++) {
            box(m, iron, x, 1.064 - i * 0.153, -0.078, 0.973, 0.077, 0.279);
        }

        box(m, grey, x, 0.841, -0.065, w + 0.116, 0.486, 0.109);
        box(m, chrome, x, 0.61, -0.04, w + 0.157, 0.057, 0.147);
    }

    level();
};

export const buildDoorLeaf = builder => {
    const {
        paint: m,
        box,
        level,
        model: {type, door},
    } = builder;

    const iv = type === 'ivolga';
    const ep = type === 'ep';
    const w = door * 0.5 - 0.009;

    let frame;

    if (iv) {
        frame = black;
    } else {
        frame = ep ? orange : red;
    }

    let h;

    if (iv) {
        h = 1.647;
    } else {
        h = ep ? 1.117 : 0.982;
    }

    const y = iv ? 2.6 : 2.759;
    box(m, frame, 0, 2.458, 0, w, 2.433, 0.047);
    box(m, shadow, 0, y, 0.027, w - 0.121, h + 0.084, 0.022);

    drawTrainMarkings(
        builder,
        builder.saloon,
        iv ? 14 : 15,
        0,
        y,
        0.041,
        w - 0.177,
        h,
        0,
        iv ? 0x67_76_88 : glassTint,
    );

    level(108);
    box(m, iv ? iron : chrome, 0, 1.267, 0.034, w - 0.024, 0.058, 0.024);
    let boxColor;

    if (iv) {
        boxColor = blue;
    } else {
        boxColor = ep ? iron : warm;
    }

    box(m, boxColor, 0, 1.531, 0.033, 0.171, 0.071, 0.02);
    box(m, chrome, 0, 1.534, 0.045, 0.121, 0.038, 0.012);

    if (iv) {
        box(m, 0x69_71_7d, 0.023, 1.981, 0.039, 0.139, 0.166, 0.023);
        builder.rod(m, 0x93_bd_65, [0.023, 1.981, 0.049], [0.023, 1.981, 0.054], 0.103, 0.103, 9);
        box(m, iron, 0, 3.608, 0.026, w, 0.042, 0.034);
    }

    level();
};

// the dark glass sits inside a rounded gasket, with seats behind the moving reflection
const pane = (builder, index, x, y, w, h, tint, upper = false, iv = false) => {
    const {paint: m, box, level, skin} = builder;

    const a = w * 0.5,
        b = h * 0.5,
        r = Math.min(a * 0.4, 0.116);

    const corners = [
        [-b, r],
        [-b + 0.03, r * 0.28],
        [-b + r, 0],
        [b - r, 0],
        [b - 0.03, r * 0.28],
        [b, r],
    ];

    skin(
        m,
        shadow,
        corners.map(([v, u]) => [
            [x - a + u, y + v, 0.039],
            [x + a - u, y + v, 0.039],
        ]),
    );

    drawTrainMarkings(builder, builder.saloon, index, x, y, 0.048, w - 0.128, h - 0.128, 0, tint);
    level(287);

    if (upper) {
        box(m, black, x, y + b * 0.319, 0.056, w - 0.052, 0.055, 0.038);
    }

    if (!iv) {
        box(m, chrome, x, y - b - 0.017, 0.018, w + 0.047, 0.037, 0.078);
    }

    level(108);

    for (const s of [-1, 1]) {
        box(m, iv ? iron : steel, x + a * s, y, 0.039, 0.022, h - 0.158, 0.046);
    }

    level();
};

const panorama = (p, s, starts, ends, panes, offset, iv) => {
    const span = (ends - starts) / panes;

    for (let i = 0; i < panes; i++) {
        const id = (i + offset + (s > 0 ? 1 : 0)) % 4;
        const x = -s * (starts + (i + 0.5) * span);

        pane(
            p,
            id + (iv ? 0 : 4),
            x,
            iv ? 2.812 : 2.833,
            span - (iv ? 0.022 : 0.413),
            iv ? 1.152 : 1.027,
            iv ? 0x9c_a9_bf : 0xb8_c3_c4,
            !iv,
            iv,
        );
    }
};

const express = (builder, s, a, b, cab, doors) => {
    const {paint: m, window, box, level, skin} = builder;
    const x = v => -s * v;
    const z = x((a + b) * 0.5);
    const d = b - a;
    box(m, ivEdging, z, 3.724, -0.017, d, 0.243, 0.054);
    box(m, blue, z, 1.212, -0.002, d, 0.106, 0.019);

    if (cab) {
        const v = a + 3.516;
        box(m, black, x(a + 1.676), 2.891, 0.008, 3.352, 1.346, 0.029);

        skin(
            m,
            black,
            [
                [2.218, 0.268],
                [2.28, 0.448],
                [2.417, 0.633],
                [2.707, 0.73],
                [3.131, 0.73],
                [3.396, 0.632],
                [3.564, 0.322],
            ].map(([h, u]) => [
                [x(v - 0.213), h, 0.017],
                [x(v + u), h, 0.017],
            ]),
            s > 0,
        );

        box(window, 0x29_3f_4f, x(a + 0.248), 2.907, 0.049, 0.491, 1.043, 0.044);

        drawTrainMarkings(
            builder,
            builder.symbols,
            2,
            x(a + 1.032),
            2.939,
            0.043,
            1.067,
            0.297,
            0,
            0xe5_23_2f,
        );

        drawTrainMarkings(builder, builder.symbols, 0, x(a + 3.636), 2.824, 0.062, 0.379, 0.372);
        drawTrainMarkings(builder, builder.symbols, 3, x(a + 1.986), 3.468, 0.083, 0.792, 0.149);

        drawTrainMarkings(
            builder,
            builder.symbols,
            4,
            x(doors[0] - 1.646),
            1.811,
            0.046,
            1.163,
            0.476,
            0,
            black,
        );

        pane(builder, 2, x(doors[0] - 2.558), 2.791, 1.559, 1.046, 0x9e_b7_c2, true, true);

        const v0 = a + 0.14,
            v1 = a + 1.613;

        skin(
            m,
            white,
            [
                [3.557, 0.172],
                [3.648, 0.535],
                [3.756, 1.145],
                [3.855, 1.611],
            ].map(([h, u]) => [
                [x(v0), h, 0.024],
                [x(Math.min(v1, a + u)), h, 0.024],
            ]),
            s > 0,
        );
    } else {
        panorama(builder, s, a + 0.255, doors[0] - 1.347, 1, 2, true);
    }

    for (let i = 1; i < doors.length; i++) {
        const l = doors[i - 1] + 1.104;
        const r = doors[i] - 1.104;
        const mid = (l + r) * 0.5;
        box(m, black, x(mid), 2.813, 0.008, r - l - 0.168, 1.111, 0.039);
        panorama(builder, s, l, r, 3, i, true);
        drawTrainMarkings(builder, builder.symbols, 6, x(mid), 3.717, 0.025, r - l + 0.966, 0.186);
    }

    pane(builder, 0, x(b - 1.175), 2.835, 1.582, 1.014, 0x96_aa_bb, true, true);

    for (const v of doors) {
        const u = x(v);
        box(m, shadow, u, 3.649, 0.034, 1.592, 0.119, 0.052);
        level(108);
        box(m, 0x41_54_69, u, 3.713, 0.046, 1.947, 0.03, 0.063);

        for (const side of [-1, 1]) {
            box(m, chrome, u + side * 0.871, 1.237, 0.03, 0.146, 0.039, 0.04);
        }

        level();
    }
};

const demikhovoSide = (builder, s, a, b, cab, doors, ep) => {
    const {paint: m, box, level, skin} = builder;

    const old = builder.model.type === 'ed',
        tint = old ? warm : red;

    const x = v => -s * v;
    const z = x((a + b) * 0.5);
    const d = b - a;
    const [first, second] = doors;

    if (ep) {
        box(m, 0x35_39_42, z, 3.669, -0.026, d, 0.223, 0.068);
        box(m, red, z, 3.698, 0.009, d, 0.073, 0.023);
        box(m, yellow, z, 3.768, 0.01, d, 0.037, 0.023);
        box(m, steel, z, 1.43, 0.004, d, 0.049, 0.028);
        panorama(builder, s, first + 1.031, second - 1.026, cab ? 8 : 11, 1, false);

        drawTrainMarkings(
            builder,
            builder.symbols,
            5,
            x(first + 1.447),
            1.843,
            0.045,
            0.367,
            0.334,
            0,
            0x4c_55_63,
        );

        drawTrainMarkings(
            builder,
            builder.screen,
            3,
            x((first + second) * 0.5),
            1.821,
            0.045,
            1.267,
            0.2,
        );
    } else {
        const c = first + 1.618,
            e = second - 1.711;

        box(m, red, z, 3.558, 0.005, d, 0.103, 0.015);

        if (cab) {
            box(m, tint, x((a + first) * 0.5), 2.646, 0.005, first - a, 1.974, 0.016);
        }

        for (const dir of [-1, 1]) {
            const v = dir < 0 ? first : second;
            let end;

            if (dir < 0) {
                end = cab ? first - 0.833 : a;
            } else {
                end = b;
            }

            const wedge = (h, q) => [
                [x(end), h, 0.017],
                [x(v + q * -dir), h, 0.017],
            ];

            skin(m, tint, [wedge(1.652, 2.411), wedge(3.616, 1.118)], s * dir < 0);
        }

        const n = cab ? 9 : 11,
            span = (e - c) / n;

        const centre = c + span * (cab ? 4 : 5);

        for (let i = 0; i < n; i++) {
            const u = x(c + (i + 0.5) * span);

            pane(
                builder,
                8 + ((i + (s > 0 ? 1 : 0)) % 4),
                u,
                2.824,
                span * 0.746,
                1.021,
                0xc0_ca_ca,
                true,
            );
        }

        level(287);

        for (const y of [1.341, 1.682, 1.904, 2.143, 3.426]) {
            const col = y < 1.6 ? steel : chrome;

            for (const [l, r] of [
                [a, first - 0.879],
                [first + 0.882, second - 0.881],
                [second + 0.878, b],
            ]) {
                if (r - l < 0.115) {
                    continue;
                }

                box(m, col, x((l + r) * 0.5), y, 0.042, r - l, 0.036, 0.08);
            }
        }

        box(m, steel, x(centre), 1.801, 0.094, 1.497, 0.163, 0.077);

        drawTrainMarkings(
            builder,
            builder.symbols,
            1,
            x(centre),
            2.067,
            0.095,
            0.423,
            0.127,
            0,
            red,
        );

        drawTrainMarkings(
            builder,
            builder.screen,
            3,
            x(centre),
            1.8,
            0.141,
            1.299,
            0.17,
            0,
            old ? 0xff_ff_ff : 0x55_5a_5f,
        );

        const vent = x(second - 4.248);
        box(m, iron, vent, 1.476, 0.05, 1.153, 0.294, 0.092);

        for (let i = 0; i < 5; i++) {
            box(m, steel, vent, 1.36 + i * 0.05, 0.101, 1.082, 0.025, 0.054);
        }

        for (let i = 0; i < 2; i++) {
            const u = x(a + 0.843 + i * 2.612);
            box(m, grey, u, 3.857, -0.034, 0.857, 0.238, 0.063);

            for (let j = 0; j < 4; j++) {
                box(m, iron, u, 3.769 + 0.046 * j, 0.012, 0.807, 0.029, 0.035);
            }
        }

        level();
    }
};

const getSeamWidth = (iv, ep) => {
    if (iv) {
        return IVOLGA_SEAM;
    }

    return ep ? EP2_DM_SEAM : ED_SEAM;
};

export const buildTrainBody = (builder, cab) => {
    const {model, pose} = builder;
    const iv = model.type === 'ivolga';
    const ep = model.type === 'ep';
    const length = cab ? model.cab : model.trailer;
    const nose = -length * 0.5;

    const a = cab ? nose + getSeamWidth(iv, ep) : nose + 0.263;
    const b = -nose - 0.263;
    const doors = doorStations(model, cab);
    shell(builder, a, b, cab, iv, ep);
    buildTrainChassis(builder, length, cab, iv);

    for (const s of [-1, 1]) {
        pose(s * model.width * 0.5, 0, 0, -s * PI * 0.5, () => {
            if (iv) {
                express(builder, s, a, b, cab, doors);
            } else {
                demikhovoSide(builder, s, a, b, cab, doors, ep);
            }

            for (const v of doors) {
                entrance(builder, -s * v, iv, ep);
            }
        });
    }

    if (cab) {
        pose(0, 0, nose, 0, () => {
            if (iv) {
                buildIvolga(builder);
                buildDriverDoor(builder, 1.74, IVOLGA_SEAM + 2.087, white, true);
            } else if (ep) {
                buildEp2dm(builder);
            } else {
                buildDemikhovo(builder, model.type === 'late');
            }
        });
    }
};
