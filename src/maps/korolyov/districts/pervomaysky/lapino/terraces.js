import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {createSiteFrame} from '../../../landmarks/site-frames.js';

import {manor, greatTerrace, smallTerrace, zenker, terraceSpans, veteranOak} from './manor-plan.js';
import {buildLapinoManor} from './manor-ruins.js';

const limestone = 0xbe_b8_a1,
    mortar = 0x9d_96_7e;

const {PI, cos, sin} = Math;

const arch = (builder, width, index) => {
    const {box, concrete, matte} = builder;
    const r = width * 0.306;
    const y = -2.514;
    const stone = 0xaf_a8_91;

    buildElevation(builder, {
        w: width + 0.012,
        base: -4.382,
        h: 4.372,
        width: 0,
        z: 0.018,
        tile: wallFinish.flaking,
        color: 0xb4_a9_89,
        seed: 1.75 * index,
    });

    for (const s of [-1, 1]) {
        const x = s * (r + 0.158);
        box(concrete, stone, x, -3.447, 0.043, 0.323, 1.879, 0.196);
        box(concrete, mortar, x, -3.981, 0.091, 0.422, 0.737, 0.263);
        box(concrete, mortar, s * width * 0.478, -1.062, 0.106, 0.221, 0.215, 0.176);
        box(matte, 0x42_3e_32, s * width * 0.478, -1.063, 0.197, 0.158, 0.169, 0.029);
    }

    const arc = (a, d, z) => [d * cos(a), y + d * sin(a), z];

    for (let i = 0; i < 15; i++) {
        const key = i === 7;
        const face = i % 3 === 1 ? 0xb7_af_97 : stone;
        const tint = key ? limestone : face;

        const inner = r - (key ? 0.082 : 0),
            outer = r + (key ? 0.438 : 0.307);

        const j = ((i + 0.013) * PI) / 15,
            k = ((i + 0.984) * PI) / 15;

        const z = key ? 0.233 : 0.149;
        const row = (d, h) => [arc(j, d, h), arc(k, d, h)];
        builder.skin(concrete, tint, [row(outer, z), row(inner, z), row(inner, -0.012)]);
        builder.skin(concrete, tint, [row(outer, -0.012), row(outer, z)]);
    }

    const pigment = [0x98_68_37, 0x99_54_37, 0x83_58_49][index % 3];

    for (let i = 0; i < 12; i++) {
        const x = 0.123 * (i - 5.5);

        box(
            matte,
            pigment,
            x,
            -3.131 + sin(i * 8.15 + index) * 0.103,
            0.034,
            0.049,
            0.352 + 0.118 * cos(i),
            0.013,
            0,
            0,
            sin(i * 1.22),
        );

        if (i % 3) {
            box(matte, pigment, x, -3.092, 0.04, 0.188, 0.045, 0.031, 0, 0, cos(i) * 0.42);
        }
    }
};

const parapet = (builder, small, i, w, h) => {
    const {box, concrete, matte} = builder;
    box(concrete, mortar, 0, h - 2.195, -0.279, w + 0.013, 4.427, 0.567);
    box(concrete, 0xa9_a2_88, 0, h - 0.186, 0.046, w + 0.039, 0.261, 0.271);
    const count = small ? 3 : 4;

    for (let j = 0; j < count; j++) {
        const x = ((j - (count - 1) * 0.5) * w) / count;

        box(
            concrete,
            j === i % count ? 0x9b_94_7d : limestone,
            x,
            h + 0.089 + 0.027 * sin(j + i),
            -0.167,
            w / count - 0.008,
            0.218,
            0.824,
        );

        if (!small && j % 2) {
            box(concrete, mortar, x, h - 0.191, 0.106, 0.228, 0.351, 0.254);
        }
    }

    if (!small) {
        builder.level(219);
        builder.pose(0, h, 0, 0, () => arch(builder, w, i));
        builder.level();
    } else if (i === 2) {
        box(matte, 0x3e_40_35, 0, h - 1.771, 0.023, 0.855, 1.311, 0.041);

        for (const s of [-1, 1]) {
            box(concrete, limestone, 0.519 * s, h - 1.778, 0.068, 0.189, 1.367, 0.188);
        }

        for (let j = -4; j <= 4; j++) {
            const t = (j * PI) / 9;

            box(
                concrete,
                limestone,
                0.514 * sin(t),
                h - 1.121 + 0.514 * cos(t),
                0.058,
                0.202,
                0.189,
                0.228,
                0,
                0,
                -t,
            );

            box(
                matte,
                0x3e_40_35,
                0.19 * sin(t),
                h - 1.112 + 0.19 * cos(t),
                0.029,
                0.168,
                0.423,
                0.044,
                0,
                0,
                -t,
            );
        }
    }
};

const point = (x, y, z) => [x, y, z, x * 0.148, z * 0.148];

// segments fan back towards the old basin and meet over the natural slope
const terrace = (builder, small) => {
    const {pose, box, concrete} = builder;
    const h = small ? 1.267 : 0.039;
    const spans = terraceSpans(small);
    const rim = [];

    for (const [i, [x, z, a, w]] of spans.entries()) {
        pose(x, 0, z, a, () => parapet(builder, small, i, w, h));
        const edge = s => point(x + cos(a) * s * w * 0.5, h - 0.084, z + sin(a) * s * w * 0.5);

        if (i === 0) {
            rim.push(edge(1));
        }

        rim.push(edge(-1));
    }

    // the worn earth continues behind the basin to the path
    const radius = small ? 2.387 : 6.53;
    const start = Math.atan2(rim.at(-1)[2], rim.at(-1)[0]);
    const tip = Math.hypot(rim[0][0], rim[0][2]);

    for (let i = 1; i < 20; i++) {
        const a = start + ((PI - start) * i) / 10;
        const d = radius + (tip - radius) * Math.max(0, 1 - Math.min(i, 20 - i) * 0.334);
        rim.push(point(d * cos(a), h - 0.163 - 0.047 * sin(i * 1.191), d * sin(a)));
    }

    rim.push(rim[0]);

    const middle = rim.map(([x, , z]) => {
        const k = radius / Math.hypot(x, z);
        return point(x * k, h - 0.127, z * k);
    });

    const earth = 0x5f_72_40;
    const apron = rim.slice(spans.length);
    builder.skin(concrete, earth, [rim.map(() => point(0, h - 0.126, 0)), middle, rim]);

    builder.skin(concrete, earth, [
        apron,
        apron.map(([x, , z]) => point(x - 4.628, h - 3.891, z * 1.253)),
    ]);

    const r = small ? 1.011 : 4.162;

    for (let i = 0; i < 16; i++) {
        const t = (i * PI) / 8;
        const u = ((i + 1) * PI) / 8;
        const basinPoint = (a, d, y) => [d * cos(a), h + y, d * sin(a)];
        const basinRim = (d, y) => [basinPoint(u, d, y), basinPoint(t, d, y)];
        builder.skin(concrete, 0x92_8e_73, [basinRim(0, 0.014), basinRim(r, 0.012)]);

        box(
            concrete,
            i % 3 === 1 ? mortar : limestone,
            r * cos(t),
            h - 0.266 + sin(i * 7.53) * 0.033,
            r * sin(t),
            r * 0.396,
            1.106,
            small ? 0.241 : 0.431,
            t + PI * 0.5,
        );
    }
};

const remains = builder => {
    for (const s of [-1, 1]) {
        builder.box(builder.brick, 0x7f_6d_5f, s * 4.549, -0.148, 0, 0.395, 0.984, 11.67);

        for (let i = -2; i <= 2; i++) {
            const h = 0.863 + 0.365 * sin(i * 1.576 + s);

            builder.box(
                builder.brick,
                0x7d_69_5b,
                i * 1.816,
                h * 0.5 - 0.641,
                5.732 * s,
                1.821,
                h,
                0.396,
            );
        }
    }
};

const oak = builder => {
    const {box, matte} = builder;

    for (let j = 0; j < 7; j++) {
        const t = (2 * PI * j) / 7;

        builder.pose(0, 0, 0, t, () => {
            box(matte, 0x4a_3e_34, 0.482, 1.758, 0, 0.526, 4.712, 0.547, 0, 0, 0.09);

            box(
                matte,
                0x54_45_38,
                1.616,
                5.723 + sin(j) * 0.61,
                0,
                0.447,
                5.918,
                0.428,
                0,
                0,
                -0.477,
            );

            box(matte, 0x55_44_35, 0.971, 0.224, 0, 2.142, 0.522, 0.563, 0, 0, -0.377);
        });
    }
};

export const registerLapinoManor = site => {
    site(createSiteFrame(...manor), buildLapinoManor, 1289, 18);
    site(createSiteFrame(...greatTerrace), builder => terrace(builder, false), 685, 17);
    site(createSiteFrame(...smallTerrace), builder => terrace(builder, true), 538, 8);
    site(createSiteFrame(...zenker), remains, 299, 8);
    site(createSiteFrame(...veteranOak), oak, 355, 11);
};
