import {
    buildCondenser,
    buildPlinth,
    buildEntrance,
    addAddressPlate,
    buildTowerRoof,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';

import {getPorticoPositions} from './arcade-plan.js';
import {buildAvenueRetailWings} from './retail-wings.js';

const {PI} = Math,
    street = 'проспект Королёва';

const iron = 0x5c_63_66;
const stone = 0xbb_b5_ab;

const colors = {
    1: [0xff_f9_ea, 0x84_2f_3c, 0x9e_43_47, 0x84_36_34, wallFinish.rib],
    3: [0xe6_e0_d4, 0x82_7b_71, 0xe3_db_c6, 0x98_87_72, wallFinish.chip],
    5: [0xf8_ef_e3, 0x77_73_73, 0xe6_dd_c9, 0xac_84_67, wallFinish.chip],
    7: [0xf3_ed_dd, 0x73_3e_3d, 0xca_c5_9e, 0x93_46_35, wallFinish.rib],
    9: [0xff_f9_f0, 0x67_34_37, 0xb6_aa_a3, 0xa0_41_32, wallFinish.rib],
    11: [0xfa_f2_d5, 0xe1_b5_54, 0xc4_ad_70, 0xb1_7a_52, wallFinish.rib],
};

// recessed glazing with a single painted spandrel spanning the pair of adjacent flats
const loggia = (builder, x, w, z, stock, seed) => {
    const {base, h, rows, accent, painted} = stock;
    const sill = base + h;
    const depth = painted ? 0.363 : 0.576;
    const top = base + h * rows;

    const wall = {
        base: sill,
        h,
        rows: rows - 1,
        seed,
        tile: painted ? wallFinish.rib : wallFinish.concrete,
        color: accent,
    };

    const chrome = painted ? accent : 0xbd_b6_a6;

    buildElevation(builder, {
        ...wall,
        x,
        z: z - depth,
        w,
        n: 2,
        width: w * 0.5 - 0.093,
        height: h - 1.144,
        kind: painted ? wallStyle.inset : wallStyle.loggia,
    });

    for (const s of [-1, 1]) {
        builder.box(
            builder.matte,
            chrome,
            x + s * (w * 0.5 - 0.047),
            (sill + top) * 0.5,
            z - depth * 0.456,
            0.11,
            top - sill,
            depth + 0.135,
        );
    }

    builder.box(
        builder.matte,
        chrome,
        x,
        top - 0.026,
        z - depth * 0.476,
        w + 0.079,
        0.156,
        depth + 0.112,
    );

    builder.box(
        builder.matte,
        chrome,
        x,
        sill + 0.444,
        z - depth * 0.513,
        w + 0.018,
        1.128,
        depth + 0.227,
    );

    builder.box(
        builder.metal,
        iron,
        x,
        sill + 1.019,
        z - depth * 0.29,
        w + 0.16,
        0.049,
        depth + 0.276,
    );

    builder.level(266);

    for (let i = 2; i < rows; i++) {
        const y = base + h * i;

        builder.box(
            builder.matte,
            chrome,
            x,
            y - 0.057,
            z - depth * 0.45,
            w + 0.118,
            0.172,
            depth + 0.097,
        );

        builder.box(
            builder.metal,
            painted ? chrome : iron,
            x,
            y + 0.042,
            z - 0.005,
            w + 0.184,
            0.049,
            0.166,
        );
    }

    builder.level();
};

// the red returns on the refurbished first block form alternating frames around groups of windows
const borders = (builder, mid, w, i, stock) => {
    const {base, h, fascia} = stock;
    const at = i === 0 || i === 5 ? 4.533 : 6.538;
    const width = i === 0 || i === 5 ? w / 3 : (w * 2) / 3;
    const stem = i === 0 || i === 5 ? 3.03 : 1.031;
    const y = base + at * h;
    const H = stem * h;

    for (const s of [-1, 1]) {
        builder.box(builder.matte, fascia, mid + s * width * 0.5, y, 0.023, 0.47, H, 0.068);

        builder.box(
            builder.matte,
            fascia,
            mid,
            y + s * H * 0.5,
            0.014,
            width + 0.443,
            0.369,
            0.073,
        );
    }
};

const apartments = (builder, w, stock) => {
    const {rows, h, base, bay, tile, color, seed, num, skirt} = stock;

    const height = h * rows,
        spacing = w / 6,
        span = 5.823;

    const glass = {tile, color, h, base, rows, kind: bay};

    for (let i = 0; i < 6; i++) {
        const first = !i,
            last = i === 5;

        const l = first ? -w * 0.5 : (i - 3) * spacing + span * 0.5;
        const r = last ? w * 0.5 : (i - 2) * spacing - span * 0.5;
        const middle = (l + r) * 0.5;
        const width = r - l;
        const id = seed + i * 0.127341;

        buildElevation(builder, {
            ...glass,
            x: middle,
            w: width,
            n: 6,
            base: base + h,
            rows: rows - 1,
            seed: id,
            width: 1.461,
        });

        const cut = last ? 0 : span;

        buildElevation(builder, {
            ...glass,
            x: middle + cut * 0.5,
            w: width + cut,
            n: last ? 6 : 8,
            rows: 1,
            seed: id + 0.006,
            color: skirt,
            tile: wallFinish.clinker,
            kind: wallStyle.flat,
        });

        if (!last) {
            loggia(builder, r + span * 0.5, span, 0, stock, id + 0.8731);
        }

        if (num === 1) {
            borders(builder, middle, width, i, stock);
        }

        if ((i + num) % 4 !== 2) {
            buildCondenser(
                builder,
                middle + width * 0.167,
                base + (2.33 + ((i * 5 + num * 3) % 6)) * h,
                0.013,
                i % 2 ? 1 : -1,
            );
        }

        if (i === 2 || i === 3) {
            buildCondenser(
                builder,
                middle - width * 0.332,
                base + (5.471 + ((num + i) % 3)) * h,
                0.017,
            );

            buildCondenser(builder, middle + width * 0.167, base + 2.442 * h, 0.036, -1);
        }
    }

    const tone = num === 1 ? 0x9b_37_35 : stock.color;

    for (const s of [-1, 1]) {
        builder.box(
            builder.matte,
            tone,
            (w * 0.5 - 0.166) * s,
            base + 0.5 * height,
            0.034,
            0.389,
            height,
            0.121,
        );
    }
};

const serviceCourt = (builder, core, stock) => {
    const {rows, h, base, bay, color, seed, num, skirt, tile} = stock;
    const [left, back, right] = core;
    const w = right - left;
    let i = 0;

    for (const u of getPorticoPositions(core)) {
        const ground = builder.ground(u, back);
        const x = (left + right) * 0.5 - u;
        const head = seed + 0.0931 * i;
        const gap = 3.12;
        const half = w / 12 - gap * 0.5;

        buildElevation(builder, {
            w: gap,
            x,
            base,
            h,
            rows: 1,
            width: 0,
            color: skirt,
            kind: wallStyle.flat,
            tile: wallFinish.clinker,
        });

        buildElevation(builder, {
            w: gap,
            x,
            base: base + h,
            h,
            rows: rows - 1,
            width: 1.653,
            height: 1.756,
            color,
            seed: head,
            kind: wallStyle.stairs,
            tile,
        });

        for (const s of [-1, 1]) {
            const mid = x + s * (gap + half) * 0.5;
            const part = {w: half, x: mid, h, n: 3, seed: head + s * 0.1837};

            buildElevation(builder, {
                ...part,
                base: base + h,
                rows: rows - 1,
                color,
                kind: bay,
                tile,
            });

            buildElevation(builder, {
                ...part,
                base,
                rows: 1,
                color: skirt,
                kind: wallStyle.flat,
                tile: wallFinish.clinker,
            });
        }

        buildEntrance(builder, x, 0.001, ground, {
            door: i % 2 ? 0x4c_49_46 : 0x68_42_3a,
            color: skirt,
            index: i + 1,
            posts: false,
        });

        if (i === 0 || i === 5) {
            addAddressPlate(builder, street, String(num), x - 2.116, base + h + 0.463);
        }

        builder.level(249);

        builder.box(
            builder.metal,
            0xb9_85_35,
            x + 0.076,
            base + h - 0.084,
            0.144,
            w / 6 + 0.025,
            0.081,
            0.094,
        );

        if (i % 2) {
            builder.box(
                builder.metal,
                0xb9_85_35,
                x + 2.817,
                base + h * 0.547,
                0.141,
                0.064,
                h,
                0.074,
            );
        }

        builder.level();

        if (i % 3 === 2) {
            buildCondenser(builder, x - 3.137, base + h * (2.416 + i * 0.935), 0.014);
        }

        i++;
    }
};

const gable = (builder, w, stock) => {
    const {rows, h, base, bay, tile, color, num, seed, skirt} = stock;
    const span = 6.98;
    const side = (w - span) * 0.5;
    const shared = {base: base + h, rows: rows - 1, h, width: 0, color, kind: bay, tile};

    buildElevation(builder, {
        w,
        n: 5,
        base,
        rows: 1,
        h,
        width: 0,
        color: skirt,
        kind: wallStyle.flat,
        tile: wallFinish.clinker,
    });

    for (const s of [-1, 1]) {
        buildElevation(builder, {
            ...shared,
            w: side,
            x: (span + side) * 0.5 * s,
            n: 1,
            seed: seed + 0.417 * s,
        });

        if (num === 1) {
            builder.box(
                builder.matte,
                stock.fascia,
                (w * 0.5 - 0.184) * s,
                base + rows * h * 0.5,
                0.031,
                0.421,
                h * rows,
                0.094,
            );
        }

        if (num === 9) {
            builder.box(
                builder.matte,
                0xca_c0_b4,
                (span + side) * 0.5 * s,
                base + 2.481 * h,
                0.043,
                side,
                2.978 * h,
                0.089,
            );
        }
    }

    loggia(builder, 0, span, 0, stock, seed + 0.498);
};

const headgear = (builder, width, depth, top, seed) => {
    buildTowerRoof(builder, width, depth, top, seed, false);

    for (let j = 0; j < 6; j++) {
        const u = ((j - 2.5) * width) / 6,
            v = -depth * 0.231;

        builder.box(builder.concrete, 0xa3_99_87, u, top + 0.571, v, 4.531, 1.282, 3.126);
        builder.box(builder.matte, 0x47_48_48, u, top + 1.224, v, 4.862, 0.147, 3.393);
        builder.box(builder.matte, iron, u - 1.126, top + 0.647, v + 1.581, 0.621, 0.482, 0.093);
        builder.level(413);

        for (const s of [-1, 1]) {
            const x = u + 5.73 * s;
            builder.box(builder.matte, stone, x, top + 0.341, 0.857, 1.771, 0.817, 1.26);
            builder.box(builder.metal, 0x35_3c_3b, x, top + 0.785, 0.857, 1.854, 0.097, 1.357);

            builder.drum(
                builder.metal,
                iron,
                x + 0.692,
                top + 0.922,
                0.328,
                0.141,
                1.051,
                0.174,
                7,
            );
        }

        if (j % 3 === 0) {
            builder.box(builder.metal, iron, u + 1.438, top + 2.557, v, 0.037, 3.963, 0.042);

            for (let k = 0; k < 6; k++) {
                builder.box(
                    builder.metal,
                    iron,
                    u + 1.431,
                    top + 4.266 - k * 0.508,
                    v,
                    0.979,
                    0.052,
                    0.044,
                    seed + 0.1 * k,
                );
            }
        }

        builder.level();
    }
};

export const buildProspektArcadeApartments = (builder, building, [, core, west, east]) => {
    const num = Number(building.number);
    const [color, accent, fascia, skirt, tile] = colors[num];
    const [left, back, right, front] = core;
    const w = right - left;
    const d = front - back;
    const x = (left + right) * 0.5;
    const z = (back + front) * 0.5;
    const rows = 9;
    const base = num === 7 || num === 9 ? 1.31 : 0.921;
    const h = 2.818;
    const top = base + rows * h;
    const painted = num !== 3 && num !== 5;
    const bay = painted ? wallStyle.flat : wallStyle.panel;

    const stock = {
        num,
        rows,
        base,
        h,
        bay,
        color,
        fascia,
        accent,
        skirt,
        seed: building.seed,
        tile,
        painted,
    };

    const cap = painted ? 1.239 : 1.091;

    const cornice = (width, doors) => {
        buildElevation(builder, {
            w: width,
            n: Math.round(width / 3.347),
            base: top,
            h: cap,
            width: 0,
            color: fascia,
            kind: doors ? wallStyle.cornice : wallStyle.flat,
            tile,
            seed: building.seed,
        });

        buildPlinth(
            builder,
            width,
            0,
            base,
            -1.16,
            num === 7 || num === 9 ? 0x92_64_57 : 0x9c_7e_72,
        );
    };

    builder.pose(x, 0, z, 0, () => headgear(builder, w, d, top + cap, building.seed));

    builder.pose(x, 0, front, 0, () => {
        cornice(w, true);
        apartments(builder, w, stock);

        for (const s of [-1, 1]) {
            addAddressPlate(
                builder,
                street,
                String(num),
                s > 0 ? w * 0.5 - 1.808 : -w * 0.5 + 1.808,
                base + h + 1.975,
                0.156,
            );
        }
    });

    builder.pose(x, 0, back, PI, () => {
        cornice(w, true);
        serviceCourt(builder, core, stock);
    });

    for (const s of [-1, 1]) {
        builder.pose(x + w * 0.5 * s, 0, z, -s * PI * 0.5, () => {
            cornice(d, false);
            gable(builder, d, stock);
        });
    }

    if (west) {
        buildAvenueRetailWings(builder, building, west, core, -1);
    }

    if (east) {
        buildAvenueRetailWings(builder, building, east, core, 1);
    }
};
