import {forEachFootprintEdge} from '../../buildings/footprints.js';
import {createSiteFrame, bolshevoHallFrame} from '../../landmarks/site-frames.js';

const {PI} = Math;
const ochre = 0xca_b0_92;
const dark = 0x38_3c_3d;
const steel = 0x57_61_6a;
const limestone = 0xff_f4_df;
const iron = 0x34_38_3b;

const window = builder => {
    const {box, orb, matte, metal} = builder;

    return (x, y, z, width, height, a, paint, n = 2, bow = 0.073) => {
        const at = (u, v, d) => [
            x + u * Math.cos(a) - d * Math.sin(a),
            y + v,
            z + u * Math.sin(a) + d * Math.cos(a),
        ];

        const material = builder.glass;
        const glass = 0x2e_41_4a;
        const v = height * 0.5;
        box(matte, 0x23_1e_19, x, y, z, width + 0.194, height + 0.215, 0.162, a);
        orb(matte, paint, ...at(0, v, 0.032), width * 0.574, width * bow + 0.153, 0.089, 12, a);
        orb(material, glass, ...at(0, v, 0.128), width * 0.489, width * bow, 0.089, 12, a);
        box(material, glass, ...at(0, 0, 0.108), width, height, 0.102, a);
        box(matte, paint, ...at(0, -v - 0.124, 0.112), width + 0.386, 0.145, 0.322, a);

        for (let i = 0; i <= n; i++) {
            const left = i / n - 0.5;
            const extra = bow * width * Math.sqrt(Math.max(0, 1 - 4 * left * left));

            box(
                metal,
                paint,
                ...at(left * width, extra * 0.5, 0.204),
                0.065,
                height + extra + 0.062,
                0.088,
                a,
            );
        }

        for (const dy of [-v, v * 0.37]) {
            box(metal, paint, ...at(0, dy, 0.199), width + 0.095, 0.091, 0.092, a);
        }
    };
};

const hall = builder => {
    const {box, metal, matte, cream, granite, level, light, lamp} = builder;
    const side = 22.663;
    const d = 10.283;
    const top = 9.953;
    const open = window(builder);
    const base = 0xe0_cd_bd;
    const walnut = 0x46_37_33;

    for (const s of [-1, 1]) {
        const a = s > 0 ? 0 : PI;
        box(cream, base, 0, top * 0.487, s * d, side * 2 + 0.181, top + 0.849, 0.242);
        box(granite, 0xb5_a4_97, 0, 0.364, s * (d + 0.099), side * 2 + 0.26, 1.278, 0.338);

        for (const y of [5.027, 9.797]) {
            box(cream, limestone, 0, y, s * (d + 0.19), side * 2 + 0.547, 0.361, 0.626);
            box(metal, steel, 0, y + 0.183, s * (d + 0.25), side * 2 + 0.692, 0.107, 0.641);
            level(231);

            for (let j = 0; j < 68; j++) {
                box(
                    matte,
                    limestone,
                    (j - 33.5) * 0.666,
                    y - 0.327,
                    s * (d + 0.263),
                    0.346,
                    0.369,
                    0.376,
                );
            }

            level();
        }

        for (const x of [-22.16, -15.08, -7.583, 0, 7.583, 15.08, 22.16]) {
            box(matte, limestone, x, 5.095, s * (d + 0.11), 0.675, 9.326, 0.416);
        }

        level(353);

        for (let j = 0; j < 12; j++) {
            const x = (j - 5.5) * 3.736;
            open(x, 7.428, s * (d + 0.181), 1.797, 2.733, a, walnut);

            if (s > 0 && Math.abs(x) < 3) {
                continue;
            }

            open(x, 2.628, s * (d + 0.184), 1.679, 2.247, a, walnut);
        }

        level();
        box(cream, base, s * side, top * 0.469, 0, 0.263, top + 1.516, d * 2 + 0.159);

        for (const y of [5.027, 9.797]) {
            box(matte, limestone, s * (side + 0.112), y, 0, 0.602, 0.427, d * 2 + 0.514);
        }

        for (let j = -2; j <= 2; j++) {
            for (let k = 0; k < 2; k++) {
                open(
                    s * (side + 0.132),
                    2.623 + 4.8 * k,
                    j * 3.956,
                    1.644,
                    2.442,
                    -s * PI * 0.5,
                    walnut,
                );
            }
        }
    }

    box(matte, steel, 0, top + 0.053, 0, 45.983, 0.375, 21.111);
    // projecting stair tower with paired pilasters and tall round-headed windows
    const u = -13.399;
    box(cream, base, u, 13.284, 0.746, 10.392, 7.073, 13.985);
    box(matte, limestone, u, 10.703, 0.746, 10.838, 0.386, 14.436);
    box(matte, limestone, u, 16.827, 0.746, 11.027, 0.509, 14.555);
    box(matte, dark, u, 17.093, 0.746, 11.28, 0.197, 14.846);

    for (const s of [-1, 1]) {
        for (const v of [-1, 1]) {
            const x = u + 4.893 * s,
                z = 0.746 + 6.675 * v;

            box(matte, limestone, x, 13.848, z, 0.762, 8.107, 0.883);
            box(matte, base, x, 17.829, z, 0.907, 0.233, 0.962);
        }

        for (const x of [-2.129, 2.129]) {
            open(
                u + x,
                13.047,
                0.746 + 7.035 * s,
                1.756,
                2.781,
                s === 1 ? 0 : PI,
                walnut,
                2,
                0.491,
            );
        }

        for (const v of [-3.789, 0, 3.789]) {
            open(u + 5.265 * s, 13.023, 0.746 + v, 1.775, 2.798, -s * PI * 0.5, walnut, 2, 0.497);
        }
    }

    for (const h of [5.609, 9.318]) {
        box(matte, ochre, 0, h, d + 0.149, side * 1.956, 0.151, 0.117);
    }

    for (const s of [-1, 1]) {
        box(metal, walnut, s * 1.174, 2.298, d + 0.291, 2.311, 3.489, 0.389);
        box(builder.glass, 0x24_36_49, s * 1.174, 2.494, d + 0.496, 2.064, 2.461, 0.089);
        box(matte, walnut, s * 1.174, 2.43, d + 0.584, 0.091, 2.489, 0.094);
        box(metal, iron, s * 2.844, 2.391, d + 3.031, 0.127, 4.104, 0.126);
        box(matte, steel, s * 1.548, 4.463, d + 1.478, 3.297, 0.166, 3.677, 0, 0, -s * 0.198);

        builder.rod(
            metal,
            light(0x73_68_55, 0.778),
            [s * 1.877, 4.841, d + 0.417],
            [s * 3.094, 7.391, d + 2.013],
            0.056,
        );

        const flagX = s * 3.615;

        for (let i = 0; i < 3; i++) {
            box(
                matte,
                [0xd4_38_2b, 0x17_44_99, 0xee_e7_db][i],
                flagX,
                6.646 + i * 0.332,
                d + 2.01,
                1.28,
                0.348,
                0.061,
                s * 0.168,
                0.122,
                s * 0.164,
            );
        }

        box(lamp, light(0xff_da_ae, 0.543), s * 1.28, 4.302, d + 1.928, 1.896, 0.078, 0.139);
    }

    for (let i = 0; i < 3; i++) {
        box(granite, 0xf2_e5_d6, 0, 0.287 + 0.132 * i, d + 1.637, 6.092, 0.232, 3.773 - i * 0.354);
    }

    const name = 'ДК «БОЛШЕВО»';
    box(metal, 0x64_54_49, 0, 4.298, d + 3.316, 5.476, 0.59, 0.131);
    builder.panel(builder.letters(name), light(limestone), 0, 4.304, d + 3.391, 4.521, 0.392);
};

const spinner = builder => {
    const {box, matte, brick, metal, drum, rod} = builder;
    const port = window(builder);
    const slate = 0x42_4e_5b;
    const masonry = 0xe0_af_a4;
    box(brick, masonry, 0, 15.731, 0, 6.759, 14.211, 6.779);

    for (const h of [10.462, 14.705, 18.999, 22.758]) {
        box(brick, 0xa4_76_63, 0, h, 0, 7.23, 0.259, 7.21);
        box(matte, 0x71_4c_41, 0, h + 0.164, 0, 7.34, 0.116, 7.31);
    }

    for (const s of [-1, 1]) {
        for (const d of [-1, 1]) {
            box(matte, 0x7d_46_37, s * 3.211, 16.317, d * 3.21, 0.558, 13.114, 0.563);
        }
    }

    for (let i = 0; i < 4; i++) {
        const a = PI * 0.5 * i,
            c = Math.cos(a),
            s = Math.sin(a);

        for (let j = 0; j < 3; j++) {
            const n = i % 2 ? 2 : 1;

            for (let k = 0; k < n; k++) {
                const u = (k + 0.5 - n * 0.5) * 2.535;

                port(
                    c * u - s * 3.402,
                    12.67 + j * 4.143,
                    s * u + c * 3.402,
                    n === 2 ? 1.646 : 2.537,
                    j === 2 ? 1.782 : 2.851,
                    a,
                    limestone,
                    n === 2 ? 2 : 3,
                    0.081,
                );
            }
        }

        const at = (u, h, z) => [c * u - s * z, h, s * u + c * z];

        for (let j = -4; j <= 4; j++) {
            rod(metal, 0x69_6e_73, at(0.808 * j, 23.01, 3.669), at(0.031 * j, 27.783, 0.13), 0.052);
        }
    }

    drum(metal, slate, 0, 25.421, 0, 5.284, 5.091, 0.102, 4, PI * 0.25);
    drum(metal, dark, 0, 28.207, 0, 0.063, 1.279, 0.044, 6);
};

const mill = (builder, building) => {
    const {box, brick, metal, matte, level, light, panel, letters} = builder;
    const windowAt = window(builder);
    const office = building.id === 9183;
    const shade = 0xe3_b7_a3;
    const h = building.height;

    forEachFootprintEdge(building.loops[0], (x, z, u, v, length, c, s) => {
        if (length < 2) {
            return;
        }

        const a = Math.atan2(-s, -c);

        const at = (l, y, d) => [
            (x + u) * 0.5 - building.x - c * l + s * d,
            y,
            (z + v) * 0.5 - building.z - s * l - c * d,
        ];

        const strip = (m, col, l, y, d, b, stripHeight, w) =>
            box(m, col, ...at(l, y, d), b, stripHeight, w, a);

        const front = s < -0.67;
        const main = office && front && length > 31;
        strip(metal, steel, 0, h + 0.102, 0, length + 0.24, 0.226, 0.418);

        if ((!office && s > 0.61) || length < 4.2) {
            return;
        }

        strip(brick, shade, 0, h * 0.48, 0.051, length + 0.082, h * 1.096, 0.172);
        strip(matte, 0x7b_58_4a, 0, h - 0.291, 0.085, length + 0.216, 0.288, 0.387);
        strip(matte, 0x71_52_49, 0, h * 0.529, 0.151, length + 0.177, 0.136, 0.328);
        strip(matte, 0x9b_76_62, 0, h * 0.489, 0.161, length + 0.089, 0.077, 0.326);
        strip(builder.granite, 0xbf_b5_ac, 0, 0.441, 0.122, length + 0.12, 1.267, 0.286);
        const n = Math.max(1, Math.round(length / 4.207));
        const step = length / n;
        level(364);

        for (let i = 0; i < n; i++) {
            const r = (i + 0.5 - n * 0.5) * step;
            strip(matte, 0x81_4b_38, r - step * 0.5, 5.14, 0.176, 0.436, h - 0.445, 0.189);
            strip(matte, 0xaa_65_4e, r - step * 0.5, 9.441, 0.246, 0.712, 0.432, 0.167);

            if (!front && !office) {
                continue;
            }

            const post = main && Math.abs(r) < 3.83;

            if (post) {
                strip(metal, dark, r, 2.284, 0.208, step - 0.532, 4.412, 0.223);
                strip(builder.glass, 0x28_37_45, r, 2.784, 0.341, step - 0.821, 2.761, 0.139);
                strip(metal, iron, r, 2.784, 0.499, 0.114, 3.227, 0.128);
                strip(metal, iron, r, 2.368, 0.511, step - 0.844, 0.119, 0.162);
            } else if (office || i % 3 !== 1) {
                windowAt(...at(r, 3.257, 0.209), 1.806, 2.419, a, 0xca_c0_b4);
            }

            windowAt(
                ...at(r, 7.452, 0.202),
                office ? 2.176 : 2.377,
                2.774,
                a,
                0xd1_c9_b8,
                office ? 2 : 3,
            );
        }

        if (main) {
            strip(metal, iron, 0, 4.619, 1.414, 10.81, 0.236, 2.586);
            strip(metal, 0x45_37_31, 0, 5.167, 1.049, 13.271, 1.243, 0.185);
            strip(builder.lamp, light(0xff_e6_d3), 0, 4.441, 1.953, 8.314, 0.069, 0.209);

            panel(
                letters('ПЕРВОМАЙСКИЙ'),
                light(limestone),
                ...at(0, 5.19, 1.157),
                11.427,
                0.886,
                a,
            );

            strip(brick, shade, 0, 10.329, 0.236, 6.239, 2.994, 0.857);
            strip(matte, 0x80_49_3a, 0, 11.947, 0.256, 6.533, 0.332, 1.152);

            for (const d of [-1, 1]) {
                strip(matte, 0x91_50_3e, d * 2.983, 10.161, 0.612, 0.673, 4.371, 0.574);
                strip(matte, 0x78_41_32, d * 2.983, 12.389, 0.622, 0.897, 0.254, 0.821);
            }

            panel(
                letters('1 9 1 1'),
                light(0xd9_c6_99, 0.751),
                ...at(0, 10.675, 0.699),
                3.928,
                1.38,
                a,
            );
        }

        level();
    });
};

const barracks = (builder, building) => {
    const {box, metal, matte, level} = builder;
    const open = window(builder);
    let moss;

    if (building.id === 9632) {
        moss = 0x8e_97_6a;
    } else {
        moss = building.id === 9652 ? 0xa3_8b_64 : 0x91_a1_80;
    }

    const d = building.l * 0.5,
        h = building.height,
        n = Math.round(building.w / 3.473),
        step = building.w / n;

    const white = 0xeb_e0_cb;

    for (const s of [-1, 1]) {
        box(matte, moss, 0, h * 0.461, d * s, building.w + 0.21, h * 1.231, 0.154);
        box(matte, moss, building.w * 0.5 * s, h * 0.461, 0, 0.151, h * 1.213, building.l + 0.281);
        box(matte, 0x59_40_36, 0, 0.319, (d + 0.104) * s, building.w + 0.38, 1.65, 0.208);
        box(matte, 0x53_46_3f, 0, h, (d + 0.154) * s, building.w + 0.51, 0.212, 0.46);

        if (!building.roof) {
            box(
                metal,
                0x4c_57_56,
                0,
                h + 0.571,
                d * 0.5 * s,
                building.w + 0.42,
                0.193,
                d * 1.158,
                0,
                s * 0.231,
            );
        }

        box(
            matte,
            0x80_43_34,
            building.w * 0.31 * s,
            h + 0.838,
            d * 0.159 * s,
            0.677,
            3.315,
            0.685,
        );

        box(matte, steel, building.w * 0.31 * s, h + 2.434, d * 0.159 * s, 0.946, 0.188, 0.874);
        level(123);

        for (let y = 0.98; y < h; y += 0.178) {
            box(matte, 0x67_64_43, 0, y, s * (d + 0.073), building.w + 0.202, 0.016, 0.024);
        }

        level(267);

        for (let i = 0; i < n; i++) {
            const u = (i + 0.5 - 0.5 * n) * step;
            const entrance = i % 7 === Math.floor(n / 2) % 7;

            if (entrance) {
                box(matte, 0x79_50_44, u, 3.377, s * (d + 0.477), 2.869, h + 0.014, 1.221);
                box(metal, steel, u, h + 0.103, s * (d + 0.569), 3.288, 0.237, 1.679);
                box(matte, 0x46_3b_32, u, 1.532, s * (d + 1.138), 1.436, 2.599, 0.17);

                box(
                    metal,
                    0x60_58_54,
                    u,
                    2.891,
                    s * (d + 1.553),
                    1.907,
                    0.135,
                    1.313,
                    0,
                    s * 0.208,
                );

                open(u, 4.981, s * (d + 1.162), 1.624, 1.613, s > 0 ? 0 : PI, white, 2, 0.014);
            } else {
                for (let j = 0; j < 2; j++) {
                    open(
                        u,
                        2.16 + j * 3.091,
                        s * (d + 0.102),
                        1.403,
                        1.81,
                        s > 0 ? 0 : PI,
                        white,
                        2,
                        0.019,
                    );
                }
            }
        }

        for (let i = -1; i <= 1; i++) {
            for (let j = 0; j < 2; j++) {
                open(
                    s * (building.w * 0.5 + 0.107),
                    2.16 + j * 3.091,
                    2.731 * i,
                    1.36,
                    1.778,
                    -s * PI * 0.5,
                    white,
                    2,
                    0.019,
                );
            }
        }

        level();
    }
};

export const buildMillQuarter = (site, cityData) => {
    const house = i => cityData.architecture[i];
    site(bolshevoHallFrame, hall, 585);
    site(createSiteFrame(254.15, -3418.733, 1.565), spinner, 714);

    for (const i of [9150, 9183]) {
        const b = house(i);
        site(createSiteFrame(b.x, b.z), p => mill(p, b), 547);
    }

    for (const i of [9632, 9652, 9653]) {
        const b = house(i);
        site(createSiteFrame(b.x, b.z, b.a), p => barracks(p, b), 371);
    }
};
