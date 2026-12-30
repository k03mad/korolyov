import {createSiteFrame} from '../../landmarks/site-frames.js';

const grey = 0x8a_89_85;
const slate = 0x62_66_64;
const oxide = 0x52_4f_4d;
const wire = 0x41_3b_39;

const gantry = (builder, structure) => {
    const {f, ground, box, rod, drum, matte, metal, level, panel, letters} = builder;
    const {left, right, cap, cables} = structure;

    const a = left - f.z,
        b = right - f.z,
        h = cap - builder.y;

    const depth = b - a + 1.272,
        mid = (a + b) * 0.5;

    for (const z of [a, b]) {
        const y = ground(0, z);
        const base = y + 0.451;
        drum(matte, grey, 0, (y + h) * 0.5 - 0.17, z, 0.237, h - y + 0.542, 0.168, 9);
        drum(matte, 0x64_63_60, 0, base - 0.193, z, 0.274, 0.617, 0.259, 10);
        drum(matte, 0x69_69_64, 0, base + 0.231, z, 0.251, 0.434, 0.247, 10);
        box(metal, oxide, 0, h - 0.065, z, 0.611, 0.163, 0.656);
        box(metal, slate, 0, h + 0.572, z, 0.318, 1.219, 0.296);

        for (const dy of [-0.245, -0.847]) {
            drum(metal, oxide, 0, h + dy, z, 0.222, 0.095, 0.224, 8);
        }

        level(209);
        box(metal, 0xf1_df_9b, -0.209, y + 2.436, z, 0.03, 0.379, 0.226);
        box(metal, 0x38_40_43, -0.232, y + 2.436, z, 0.032, 0.136, 0.174);

        panel(
            letters(String(Math.round(-f.x) % 97)),
            0xff_ff_ff,
            -0.25,
            y + 2.436,
            z,
            0.157,
            0.119,
            -Math.PI * 0.5,
        );

        level();
    }

    const spanCount = Math.round(depth / 0.896),
        step = depth / spanCount;

    for (const u of [-0.24, 0.24]) {
        for (const dh of [0.044, 1.126]) {
            box(metal, slate, u, h + dh, mid, 0.089, 0.092, depth);
        }

        level(444);

        for (let i = 0; i < spanCount; i++) {
            const v = a - 0.636 + i * step;

            rod(
                metal,
                i % 2 ? grey : slate,
                [u, h + 0.054 + (i % 2) * 1.056, v],
                [u, h + 1.11 - (i % 2) * 1.056, v + step],
                0.058,
            );
        }

        level(277);
        box(metal, slate, u, h + 1.815, mid, 0.033, 0.049, depth);

        for (let i = 0; i <= spanCount; i += 2) {
            const v = a - 0.636 + i * step;
            box(metal, grey, u, h + 1.478, v, 0.037, 0.811, 0.045);

            if (u > 0) {
                box(metal, slate, 0, h + 1.116, v, 0.49, 0.066, 0.049);
            }
        }

        level();
    }

    for (const {z, y} of cables) {
        const v = z - f.z;
        const t = y - builder.y + 7.186;
        box(metal, slate, 0, h + 0.058, v, 0.852, 0.13, 0.115);
        box(metal, wire, 0, (t + h) * 0.5, v, 0.073, h - t + 0.191, 0.076);
        const s = v < mid ? -1 : 1;
        const bracket = v + s * 1.471;
        box(metal, slate, 0, h - 0.875, bracket, 0.077, 1.879, 0.075);
        rod(metal, slate, [0, h - 0.01, bracket + s * 0.733], [0, h - 1.534, bracket], 0.058);
        rod(metal, wire, [0, h - 1.631, bracket], [0, t - 0.847, v], 0.057);
        level(229);

        for (let j = 0; j < 5; j++) {
            drum(metal, 0x5d_3d_35, 0, h - 0.517 - j * 0.116, v, 0.127, 0.067, 0.093, 8);
            const off = bracket - s * (0.157 + 0.098 * j);

            rod(
                metal,
                0x5d_3d_35,
                [0, h - 1.679 - j * 0.03, off],
                [0, h - 1.691 - j * 0.03, off - s * 0.048],
                0.178,
                0.178,
                8,
            );
        }

        level();
    }
};

export const registerCatenaryGantries = (site, cityData) => {
    for (const q of cityData.trains.portals) {
        site(createSiteFrame(q.x, q.z), p => gantry(p, q), 546, 21);
    }
};
