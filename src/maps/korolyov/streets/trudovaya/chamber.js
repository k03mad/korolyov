import {
    buildGlassRibbon,
    buildGlassRoof,
    ellipse,
} from '../../../../city/architecture/curtain-wall.js';

import {buildChamberEntry, buildChamberParking} from './chamber-entry.js';
import {chamberAxis, chamberFlank, forecourtAxis, lobby} from './chamber-plan.js';

const wall = 0xca_c6_bf;
const stone = 0x5c_59_5a;
const slab = 0xe6_e3_db;
const zinc = 0xa9_b0_b8;
const enamel = 0xdf_eb_ef;
const top = 12.442;
const soffit = 3.664;
const crown = 13.964;
const {PI} = Math;

const cladding = (builder, w, h = top) => {
    const {box, metal, matte, level} = builder;
    box(matte, wall, 0, h * 0.5 - 0.288, -0.132, w + 0.046, h + 0.558, 0.264);
    box(matte, stone, 0, -0.011, 0.033, w + 0.042, 1.128, 0.104);
    level(153);
    const n = Math.max(1, Math.round(w / 0.968));

    for (let i = 1; i < n; i++) {
        box(
            metal,
            0xb0_ad_a8,
            (i / n - 0.5) * w,
            (h + 0.532) * 0.5,
            0.004,
            0.015,
            h - 0.535,
            0.017,
        );
    }

    for (let y = 1.415; y < h; y += 0.852) {
        box(metal, 0xb5_b3_ad, 0, y, 0.008, w, 0.019, 0.018);
    }

    level();
};

const windows = (builder, w, x, y, n = 4, h = 1.677) => {
    const {box, metal, glass, matte} = builder;
    box(matte, 0x95_91_89, x, y, 0.04, w + 0.192, h + 0.185, 0.049);
    box(metal, slab, x, y, 0.084, w + 0.079, h + 0.083, 0.084);
    box(glass, 0x57_69_72, x, y, 0.147, w - 0.08, h - 0.083, 0.059);

    for (let i = 1; i < n; i++) {
        box(metal, slab, x + (i / n - 0.5) * w, y, 0.179, 0.078, h - 0.037, 0.073);
    }

    box(metal, slab, x, y - h * 0.5, 0.135, w + 0.145, 0.085, 0.244);
};

const buildSideDoor = builder => {
    const {box, metal, matte, concrete, rod} = builder;
    box(matte, stone, 0, 1.473, 0.094, 1.511, 2.351, 0.195);
    box(metal, 0xa9_a7_9e, 0, 1.463, 0.213, 1.412, 2.266, 0.057);
    box(metal, 0x55_58_58, 0.557, 1.39, 0.278, 0.05, 0.334, 0.059);
    box(concrete, 0xa7_9f_96, 0, 0.017, 0.679, 2.897, 0.617, 1.319);
    box(concrete, 0xbb_b6_ab, 0, -0.088, 1.491, 2.905, 0.484, 0.359);
    box(metal, zinc, 0, 2.831, 0.994, 3.966, 0.127, 2.049, 0, 0.051);

    for (const s of [-1, 1]) {
        rod(metal, stone, [s * 1.534, 2.351, 0], [s * 1.534, 2.755, 1.746], 0.071);
    }
};

const buildFlank = (builder, w, i) => {
    const {metal, box} = builder;
    cladding(builder, w);

    if (i === 2) {
        for (const y of [6.049, 10.073]) {
            windows(builder, 3.319, 0, y, 3);
        }

        box(metal, zinc, 0, 1.726, 0.088, 1.995, 2.258, 0.217);
        box(builder.glass, 0x55_66_70, 0, 1.744, 0.207, 1.791, 2.067, 0.046);
        box(metal, slab, 0, 1.703, 0.236, 0.093, 2.244, 0.076);
        box(builder.concrete, stone, 0, 0.159, 0.721, 2.729, 0.842, 1.427);

        for (let j = 0; j < 4; j++) {
            box(
                builder.concrete,
                wall,
                0,
                0.248 - j * 0.119,
                1.54 + j * 0.256,
                2.715,
                0.665,
                0.265,
            );
        }

        for (const s of [-1, 1]) {
            const x = s * 1.286;
            box(metal, zinc, x, 1.018, 0.723, 0.062, 0.987, 0.049);

            builder.line(
                metal,
                zinc,
                [
                    [x, 1.471, 0.043],
                    [x, 1.471, 1.308],
                    [x, 1.077, 2.316],
                    [x, 0.195, 2.316],
                ],
                0.058,
            );
        }

        box(metal, zinc, 0, 2.966, 0.791, 3.164, 0.093, 1.692, 0, 0.036);
        return;
    }

    if (i === 13) {
        // glazed bays look across the lawn to the long brick garages
        const bays = [-11.082, -5.464, 0.063, 5.646, 11.153];

        for (const x of bays) {
            box(metal, enamel, x, 4.369, 0.039, 2.558, 7.615, 0.062);

            for (const y of [2.431, 6.226]) {
                windows(builder, 2.34, x, y, 2, 2.862);
            }
        }

        box(metal, stone, 2.702, 0.042, 1.286, 2.399, 0.224, 2.54);

        for (let j = 0; j < 6; j++) {
            box(
                builder.concrete,
                0x94_8c_85,
                2.702,
                0.073 - j * 0.068,
                2.353 - j * 0.383,
                1.969,
                0.157,
                0.394,
            );
        }

        for (const s of [-1, 1]) {
            box(builder.concrete, 0x86_7c_73, 2.702 + s * 1.114, 0.344, 1.276, 0.276, 1.005, 2.526);
            box(metal, zinc, 2.702 + s * 1.114, 0.841, 1.276, 0.318, 0.041, 2.597);
        }

        box(metal, stone, 2.702, 0.566, 1.21, 2.421, 0.096, 2.704, 0, 0.441);
        windows(builder, 25.366, 0, 10.06, 22, 1.528);
        box(metal, slab, 0, 11.143, 0.132, w, 0.136, 0.438);
        return;
    }

    if (i === 15) {
        buildSideDoor(builder);
        box(metal, enamel, 0, 7.165, 0.046, 1.572, 7.584, 0.058);

        for (const y of [5.232, 9.094]) {
            windows(builder, 1.376, 0, y, 1, 2.539);
        }

        return;
    }

    if (i === 16 || i === 17 || i === 14) {
        return;
    }

    const narrow = i >= 4 && i < 12;
    const width = narrow ? w - 0.926 : w * 0.683;

    for (const y of [2.105, 6.049, 10.073]) {
        windows(builder, width, 0, y, narrow ? 1 : Math.round(width / 1.003));
    }

    if (i < 4) {
        for (const y of [3.831, 7.858]) {
            box(metal, slab, 0, y, 0.102, w + 0.069, 0.284, 0.511);
        }
    }
};

const buildEntranceWing = (builder, w, i) => {
    const {box, metal} = builder;

    if (i === 4) {
        cladding(builder, w);

        for (const y of [2.042, 6.208, 10.226]) {
            windows(builder, 3.637, 0.318, y, 4);
        }

        for (const y of [3.849, 7.846]) {
            box(metal, slab, 0, y, 0.141, w + 0.303, 0.298, 0.516);
        }

        box(metal, 0xc0_bd_b7, 0, 11.978, 0.071, w + 0.184, 0.913, 0.483);
        return;
    }

    cladding(builder, w, soffit);

    if (!i) {
        windows(builder, w - 0.242, 0, 2.055, 4, 2.698);
        box(metal, slab, 0, 2.568, 0.185, w - 0.249, 0.077, 0.082);
    }
};

const buildWalls = (builder, points, draw) => {
    for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1];
        const [u, v] = points[i];

        builder.pose((u + x) * 0.5, 0, (z + v) * 0.5, Math.atan2(v - z, u - x), () =>
            draw(builder, Math.hypot(u - x, v - z), i - 1),
        );
    }
};

const buildCurtain = (builder, arc) => {
    const {skin, metal, matte, line, level, rod} = builder;
    const edge = y => arc.map(([x, z]) => [x, y, z]);
    const strip = (a, b) => skin(metal, enamel, [edge(a), edge(b)]);

    // the front has two rows of glazing at the middle level and three at the upper level
    skin(matte, slab, [arc.map(([x]) => [x, soffit, 5.739]), edge(soffit)]);
    strip(soffit, 4.903);
    strip(7.446, 8.804);
    strip(12.705, crown);

    for (const [a, b, rows] of [
        [4.903, 7.446, 2],
        [8.804, 12.705, 3],
    ]) {
        buildGlassRibbon(builder, arc, a, b, {rows, n: 17, split: false, unit: 3, seed: a * 0.227});
    }

    for (const y of [soffit, 4.903, 7.446, 8.804, 12.705, crown]) {
        line(metal, zinc, edge(y), 0.096);
    }

    level(242);

    for (const [x, z] of arc) {
        rod(metal, slab, [x, soffit, z], [x, crown, z], 0.057, 0.091);
    }

    level();

    const back = ellipse(-2.195, 8.8, 8.345, 7.378, 0, -PI, 14)
        .slice(1, -1)
        .map(([x, z]) => [x, z + (x + 2.195) * 0.0383]);

    const cheek = [arc.at(-1), ...back, arc[0]];
    const rear = y => cheek.map(([x, z]) => [x, y, z]);
    skin(matte, wall, [rear(soffit), rear(crown)]);
    buildGlassRoof(builder, [...arc, ...back], crown, 0.097, zinc, 0x83_84_82);
};

const capPoint = (u, v) => {
    const r = Math.cos(v) * 5.427;
    return [r * Math.cos(u), 12.903 + 3.082 * Math.sin(v), r * Math.sin(u)];
};

const buildSkylight = builder => {
    const {metal, glass, drum, line, skin, level} = builder;
    const sides = 24;

    const bands = Array.from({length: 7}, (_, i) =>
        Array.from({length: sides + 1}, (unused, j) => capPoint((-j * 2 * PI) / sides, i * 0.255)),
    );

    drum(metal, zinc, 0, 12.649, 0, 5.584, 0.563, 5.573, sides);
    skin(glass, 0x86_a1_b7, bands);
    drum(metal, 0xd1_d4_d3, 0, 15.996, 0, 0.426, 0.146, 0.426, 16);
    level(344);

    for (const band of bands) {
        line(metal, zinc, band, 0.067);
    }

    for (let j = 0; j < sides; j++) {
        line(
            metal,
            slab,
            bands.map(band => band[j]),
            0.069,
        );
    }

    level();
};

const buildRoof = builder => {
    const {box, metal, matte, drum, level} = builder;
    buildGlassRoof(builder, [...chamberFlank, [6.15, 9.12]], top, 0.122, zinc);
    builder.pose(2.628, 0, -5.491, 0, () => buildSkylight(builder));

    builder.pose(-7.642, 0, 1.091, -0.096, () => {
        box(matte, wall, 0, 13.278, 0, 7.473, 1.837, 3.057);
        box(metal, zinc, 0, 14.211, 0, 7.723, 0.129, 3.196);
        level(228);

        for (const s of [-1, 1]) {
            for (const y of [14.421, 14.837]) {
                box(metal, stone, 0, y, s * 1.4, 7.363, 0.045, 0.045);
            }

            for (let i = -3; i <= 3; i++) {
                box(metal, stone, i, 14.534, s * 1.407, 0.045, 0.658, 0.046);
            }
        }

        level();
    });

    for (const [x, z] of [
        [3.675, -17.281],
        [8.396, -22.837],
        [12.234, -18.761],
        [13.539, -12.535],
        [5.782, -14.629],
        [-6.283, -4.536],
    ]) {
        drum(metal, 0x8c_95_97, x, 12.998, z, 0.38, 1.18, 0.38, 10);
        drum(metal, slab, x, 13.616, z, 0.595, 0.266, 0.214, 10);
    }
};

const buildChamber = builder => {
    buildWalls(builder, chamberFlank, buildFlank);
    buildWalls(builder, lobby, buildEntranceWing);
    buildRoof(builder);
    buildCurtain(builder, ellipse(-1.93, 1.89, 10.843, 10.843, 2.488315, 0.72994, 17));
    buildChamberEntry(builder);
};

export const registerChamber = (site, frame) => {
    site(frame(...chamberAxis), buildChamber, 1158, 41);
    site(frame(...forecourtAxis), buildChamberParking, 316, 44);
};
