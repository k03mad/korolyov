import {getPavilionGlass} from './pavilion-glass.js';

export const GABLE_STEEL_COLOR = 0x2a_54_54;
export const GABLE_TRIM_COLOR = 0xde_db_cf;
export const GABLE_PANEL_COLOR = 0xb6_bc_b9;
export const GABLE_SHADOW_COLOR = 0x43_4d_52;
export const GABLE_CRIMSON_COLOR = 0xc3_34_38;
const {PI} = Math;

// profiled sheets and folded metal flashing on the long roofs and their projecting cross gables
export const buildGabledRoof = (
    builder,
    w,
    d,
    eave,
    peak,
    roof = 0x89_6a_54,
    trim = GABLE_TRIM_COLOR,
    ends = true,
    cross = {},
) => {
    const {box, metal, matte, skin, level} = builder;
    const rise = peak - eave;
    const len = Math.hypot(rise, d * 0.5);
    const tilt = Math.atan2(rise, d * 0.5);
    const tint = roof;
    const rib = roof;

    for (const s of [-1, 1]) {
        const cut = cross[s];

        const strip = (x, width, left = 1) => {
            const h = peak - rise * 0.5 * left,
                v = s * d * 0.25 * left;

            box(matte, 0x92_8e_81, x, h - 0.062, v, width, 0.111, len * left, 0, s * tilt);
            box(metal, tint, x, h + 0.039, v, width, 0.087, len * left + 0.043, 0, s * tilt);

            if (left === 1) {
                box(metal, trim, x, eave - 0.024, s * d * 0.5, width + 0.08, 0.183, 0.081);
            }
        };

        if (cut) {
            const [x, r, depth] = cut;

            for (const k of [-1, 1]) {
                const width = w * 0.5 - k * x - r;
                strip(x + k * (r + width * 0.5), width);
            }

            strip(x, r * 2, depth);
        } else {
            strip(0, w);
        }

        for (const k of [-1, 1]) {
            box(
                metal,
                trim,
                k * w * 0.5,
                eave + rise * 0.5,
                s * d * 0.25,
                0.138,
                0.237,
                len + 0.104,
                0,
                s * tilt,
            );
        }

        if (ends) {
            const x = s * (w * 0.5 - 0.673);
            const h = eave + 0.005;

            skin(matte, GABLE_TRIM_COLOR, [
                [
                    [x, h - 0.209, -d * 0.5],
                    [x, h - 0.209, d * 0.5],
                ],
                [
                    [x, peak, -0.001],
                    [x, peak, 0.001],
                ],
            ]);
        }

        level(137);
        const n = Math.ceil(w / 0.242);

        for (let i = 1; i < n; i++) {
            const u = w * (i / n - 0.5);
            const part = cut && Math.abs(u - cut[0]) < cut[1] ? cut[2] : 1;

            box(
                metal,
                rib,
                u,
                peak - rise * 0.5 * part + 0.093,
                s * d * 0.25 * part,
                0.027,
                0.039,
                len * part - 0.107,
                0,
                s * tilt,
            );
        }

        level();
    }

    box(metal, trim, 0, peak + 0.088, 0, w + 0.089, 0.113, 0.171);
};

export const buildGabledPortico = (
    builder,
    x,
    back,
    z,
    width,
    eave,
    peak,
    tone = 0x82_5c_43,
    trim = GABLE_TRIM_COLOR,
    posts = [],
) => {
    const {box, metal, rod, matte, light, lamp} = builder;

    builder.pose(x, 0, (z + back) * 0.5, PI * 0.5, () =>
        buildGabledRoof(builder, z - back, width, eave, peak, tone, trim, false),
    );

    const n = width * 0.5 - 0.211,
        rise = peak - eave;

    const under = t => peak - 0.241 - (rise * Math.abs(t)) / (width * 0.5);

    for (const u of posts) {
        box(metal, GABLE_STEEL_COLOR, x + u, under(u) * 0.5, z - 0.356, 0.173, under(u), 0.196);
    }

    for (const side of [-1, 1]) {
        const u = n * side;

        rod(
            metal,
            GABLE_STEEL_COLOR,
            [x, peak - 0.187, z - 0.262],
            [x + u, eave - 0.241, z - 0.262],
            0.159,
            0.162,
        );

        rod(
            metal,
            GABLE_STEEL_COLOR,
            [x + u, eave - 0.248, z - 0.299],
            [x + u * 0.363, under(u * 0.363), z - 0.299],
            0.064,
        );

        rod(
            metal,
            GABLE_STEEL_COLOR,
            [x + u * 0.59, eave - 0.254, z - 0.329],
            [x + u * 0.59, under(u * 0.59), z - 0.329],
            0.061,
        );

        rod(
            metal,
            GABLE_STEEL_COLOR,
            [x + u * 0.714, eave - 0.251, z - 0.314],
            [x + u * 0.714, under(u * 0.714), back + 0.293],
            0.076,
        );

        box(metal, GABLE_SHADOW_COLOR, x + u * 0.511, eave - 0.184, z - 0.762, 1.552, 0.146, 0.271);

        box(
            lamp,
            light(0xff_ff_d6, 1.09),
            x + u * 0.511,
            eave - 0.253,
            z - 0.762,
            1.423,
            0.059,
            0.19,
        );
    }

    box(metal, GABLE_STEEL_COLOR, x, eave - 0.259, z - 0.293, width - 0.294, 0.113, 0.134);
    box(metal, GABLE_STEEL_COLOR, x, (peak + eave) * 0.5 - 0.237, z - 0.301, 0.077, rise, 0.075);
    box(matte, GABLE_TRIM_COLOR, x, eave - 0.259, z - 0.221, width - 0.317, 0.037, 0.023);
};

export const buildFramedGlazing = (
    builder,
    x,
    z,
    w,
    lo,
    hi,
    n,
    frames = 1,
    col = GABLE_PANEL_COLOR,
) => {
    const {metal, box} = builder;
    builder.panel(getPavilionGlass(builder.w), 0xb3_ca_d0, x, (lo + hi) * 0.5, z, w, hi - lo);

    for (let i = 0; i <= n; i++) {
        box(metal, col, x + w * (i / n - 0.5), (hi + lo) * 0.5, z, 0.065, hi - lo + 0.055, 0.118);
    }

    for (let i = 0; i <= frames + 1; i++) {
        box(metal, col, x, lo + ((hi - lo) * i) / (frames + 1), z, w + 0.067, 0.061, 0.116);
    }
};

export const buildGlazedEntryDoors = (builder, x, z, w, base, n = 4, h = 2.322) => {
    const {metal, matte, lamp, box, level, light} = builder;
    const pane = w / n;
    buildFramedGlazing(builder, x, z, w, base + 0.618, base + h, n, 0, GABLE_TRIM_COLOR);
    box(metal, 0x85_8e_91, x, base + 0.321, z, w, 0.662, 0.077);
    box(metal, GABLE_CRIMSON_COLOR, x, base + 0.776, z, w, 0.057, 0.091);
    box(matte, GABLE_SHADOW_COLOR, x, base + h + 0.047, z, w + 0.142, 0.122, 0.163);

    for (let i = 0; i < n; i++) {
        const u = x + pane * (i + 0.5 - n * 0.5);
        box(metal, GABLE_PANEL_COLOR, u + pane * 0.5, base + h * 0.5, z + 0.021, 0.056, h, 0.137);
        level(105);
        const v = u + pane * (i % 2 ? -0.345 : 0.345);
        box(metal, GABLE_SHADOW_COLOR, v, base + 1.062, z + 0.13, 0.039, 0.488, 0.041);

        for (const y of [0.839, 1.291]) {
            box(metal, 0x81_84_82, v, base + y, z + 0.091, 0.041, 0.045, 0.112);
        }

        builder.orb(matte, 0xff_db_4d, u, base + 1.537, z + 0.016, 0.076, 0.076, 0.017, 9);
        level();
    }

    box(lamp, light(0xe4_f6_df), x, base + h + 0.108, z - 0.12, w * 0.737, 0.041, 0.093);
};

export const buildStationTravelSign = (builder, x, y, z, w, title, sub = '', h = 0.624) => {
    const {box, matte, light, level, panel: print, letters} = builder;
    box(matte, 0x29_2c_2d, x, y, z, w, h, 0.102);
    box(matte, GABLE_CRIMSON_COLOR, x, y - h * 0.447, z + 0.049, w, h * 0.086, 0.027);
    level(182);
    const front = z + 0.064;

    print(
        letters(title),
        light(0xff_fd_f1, 0.821),
        x,
        y + (sub ? 0.145 : 0.023) * h,
        front,
        w * 0.882,
        h * (sub ? 0.416 : 0.573),
    );

    if (sub) {
        print(
            letters(sub),
            light(0xf6_f2_e8, 0.738),
            x,
            y - 0.195 * h,
            front,
            w * 0.845,
            h * 0.214,
        );
    }

    level();
};

export const buildWallMountedAcUnit = (builder, x, y, z) => {
    const {box, metal, matte, rod, level} = builder;
    level(173);
    box(matte, 0xe5_e2_ce, x, y, z + 0.242, 0.804, 0.564, 0.38);
    const u = x - 0.129;
    builder.orb(metal, 0x4f_56_54, u, y, z + 0.439, 0.232, 0.237, 0.019, 10);
    builder.orb(metal, GABLE_PANEL_COLOR, u, y, z + 0.454, 0.046, 0.048, 0.021, 8);

    for (let i = -3; i <= 3; i++) {
        box(
            metal,
            GABLE_PANEL_COLOR,
            u,
            y + 0.057 * i,
            z + 0.465,
            0.43 - i * i * 0.014,
            0.013,
            0.012,
        );
    }

    for (const s of [-1, 1]) {
        rod(
            metal,
            GABLE_SHADOW_COLOR,
            [x + s * 0.246, y - 0.302, z + 0.432],
            [x + s * 0.246, y - 0.451, z],
            0.04,
        );
    }

    box(matte, 0x75_89_93, x + 0.219, y + 0.163, z + 0.446, 0.126, 0.055, 0.017);
    level();
};
