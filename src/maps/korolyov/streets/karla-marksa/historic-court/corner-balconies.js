import {
    buildCastRailing,
    buildIronBalcony,
} from '../../../../../city/architecture/corner-houses.js';
import {buildGlassRibbon} from '../../../../../city/architecture/curtain-wall.js';

const iron = 0x49_36_30;
const cream = 0xee_e7_d8;
const wine = 0x76_32_32;
const half = Math.PI * 0.5;

const buildGlazing = (builder, x, z, w, y, h, frame, sill, hasRail = false) => {
    const {box, metal} = builder;
    const r = w * 0.5;
    const n = Math.max(2, Math.round(w / (hasRail ? 0.617 : 0.816)));
    box(metal, sill, x, y + 0.55, z - 0.036, w, 1.128, 0.14);

    buildGlassRibbon(
        builder,
        [
            [x - r, z],
            [x + r, z],
        ],
        y + 1.052,
        y + h,
        {
            n,
            rows: 1,
            split: hasRail,
            home: true,
            tint: frame,
            seed: 0.451 + x * 0.006,
        },
    );

    box(metal, frame, x, y + h - 0.03, z, w + 0.071, 0.082, 0.135);
    box(metal, frame, x, y + 1.069, z + 0.038, w + 0.088, 0.097, 0.135);

    for (const s of [-1, 1]) {
        box(metal, frame, x + s * r, y + h * 0.5, z, 0.077, h, 0.135);
    }

    if (hasRail) {
        buildCastRailing(builder, x, z + 0.128, y, w, sill === 0x82_8e_66 ? 0x59_6d_4b : wine);
    } else {
        builder.level(138);

        for (let i = 1; i < 7; i++) {
            box(metal, sill, x, y + 0.148 * i, z + 0.038, w, 0.043, 0.039);
        }

        builder.level();
    }

    builder.level(195);

    for (let i = 1; i < n; i++) {
        box(
            metal,
            frame,
            x + w * (i / n - 0.5),
            y + (h + 1.069) * 0.5,
            z + 0.029,
            0.048,
            h - 1.071,
            0.066,
        );
    }

    builder.level();
};

// две остеклённые лоджии с угловой стойкой выходят одновременно на улицу и торец
export const getInsetBay = edge => ({
    dir: edge === 3 || edge === 5 ? -1 : 1,
    span: edge === 0 || edge === 3 ? 3.194 : 5.261,
});

export const buildInsetBay = (builder, b, edge, w, color, y, base, plinth) => {
    const {box, plaster} = builder;
    const {dir, span} = getInsetBay(edge);
    const end = edge === 0 || edge === 3;
    const isGreen = b.id === 2433;
    const isPink = b.id === 2431;
    const isTimber = b.id === 2483;
    const x = dir * (w - span) * 0.5;
    const h = b.height - y;
    const z = 0.192;
    const lowerPanel = isGreen ? 0x82_8e_66 : 0xa8_7a_62;
    const topPanel = isPink ? 0x9f_80_5b : 0x9b_48_38;
    const upperPanel = isGreen ? 0x8e_ab_b6 : topPanel;

    buildGlazing(
        builder,
        x,
        z,
        span - 0.425,
        0.511,
        y - 0.516,
        isGreen || isTimber ? 0x70_46_37 : cream,
        isTimber ? iron : lowerPanel,
        true,
    );

    buildGlazing(
        builder,
        x,
        z,
        span - 0.425,
        y,
        h - 0.131,
        isPink || isTimber ? 0xce_af_84 : cream,
        isTimber ? iron : upperPanel,
        !isGreen && !isTimber,
    );

    if (isTimber) {
        for (const floor of [0.511, y]) {
            box(builder.matte, iron, x, floor + 2.982, z + 0.083, span - 0.354, 0.849, 0.092);
            box(builder.matte, iron, x, floor + 1.093, z + 0.101, span - 0.347, 0.107, 0.116);
            box(builder.matte, 0x68_49_37, x, floor + 1.199, z + 0.106, span - 0.381, 0.087, 0.114);
            builder.level(174);
            const n = end ? 7 : 12;
            const tint = floor < y ? iron : 0xc2_a0_77;

            for (let i = 1; i < n; i++) {
                box(
                    builder.metal,
                    tint,
                    x + (span - 0.413) * (i / n - 0.5),
                    floor + 1.87,
                    z + 0.097,
                    0.031,
                    1.356,
                    0.054,
                );
            }

            for (let i = 1; i < 4; i++) {
                box(
                    builder.metal,
                    tint,
                    x,
                    floor + 1.16 + 0.355 * i,
                    z + 0.105,
                    span - 0.4,
                    0.032,
                    0.054,
                );
            }

            builder.level();
        }
    }

    for (const s of [-1, 1]) {
        const u = x + s * (span * 0.5 - 0.116);
        const pw = s === dir ? 0.57 : 0.379;
        box(plaster, color, u, (b.height + base) * 0.5, 0.135, pw, b.height - base, 0.401);
        box(builder.concrete, plinth, u, base - 0.778, 0.135, pw + 0.013, 1.556, 0.413);
        box(plaster, cream, u, y - 0.19, 0.192, pw + 0.15, 0.241, 0.494);

        for (const v of [y - 0.484, y + 0.047]) {
            box(plaster, color, u, v, 0.214, pw + 0.197, 0.102, 0.473);
        }
    }

    box(plaster, cream, x, y - 0.119, 0.191, span + 0.27, 0.196, 0.359);
    box(plaster, color, x, b.height - 0.152, 0.207, span + 0.335, 0.27, 0.469);

    if (!end && (isPink || isGreen)) {
        const width = span * (isPink ? 0.385 : 0.348);
        const u = x - (span - width) * 0.5 + 0.203;
        const t = isGreen ? 0.513 : y;
        const shade = isGreen ? 0x81_8e_67 : 0xc2_a5_7c;
        box(builder.matte, shade, u, t + 2.116, z + 0.058, width, 1.973, 0.058);
        builder.level(181);

        for (let j = 1; j < 11; j++) {
            box(
                builder.matte,
                shade,
                u + (j / 11 - 0.5) * width,
                t + 2.117,
                z + 0.093,
                0.031,
                1.953,
                0.026,
            );
        }

        builder.level();
    }
};

export const buildProjectedBay = (builder, x, y, w, d, h, shade, dir = 0) => {
    const {box, metal, concrete, pose} = builder;
    box(concrete, cream, x, y - 0.103, d * 0.5, w + 0.183, 0.206, d + 0.178);
    const open = shade === null;
    const antique = shade === 0x85_64_51;

    const wall = len => {
        if (open) {
            buildCastRailing(builder, 0, 0, 0, len, wine);
        } else {
            buildGlazing(builder, 0, 0, len, 0, h, antique ? 0x86_5d_40 : cream, shade, antique);
        }
    };

    pose(x, y, d, 0, () => wall(w));

    for (const s of [-1, 1]) {
        if (s !== dir) {
            pose(x + s * w * 0.5, y, d * 0.5, -s * half, () => wall(d));
        }
    }

    if (!open) {
        box(metal, 0x69_6b_66, x, y + h + 0.034, 0.5 * d, w + 0.197, 0.09, d + 0.273, 0, 0.053);
    }
};

export const buildGardenBalconies = (builder, b, edge, w, step, y) => {
    const {id, height} = b;
    const h = height - y - 0.509;
    const isBrick = id === 2432;
    const isEast = id === 2433;
    const long = edge === 5;
    const dir = long ? 1 : -1;
    const d = 1.269;
    // у примыкающих балконов внешний угол общий, у остальных остаются боковины
    const leftWing = id === 2430 || isBrick;
    const span = (long === leftWing ? step * 2.027 : step * 0.804) + d;
    const x = dir * ((w - span) * 0.5 + d + 0.043);

    const cornerPanel = id === 2430 ? 0x85_64_51 : null;
    buildProjectedBay(builder, x, y, span, d, h, isEast ? 0xe3_de_ce : cornerPanel, dir);

    for (const s of [-1, 1]) {
        const u = s * step * 0.5;

        if (long && s < 0 && (isEast || id === 2430)) {
            buildProjectedBay(
                builder,
                u,
                y,
                2.359,
                1.225,
                h - 0.087,
                isEast ? 0xd4_cb_bc : 0x7f_57_46,
            );
        } else {
            buildIronBalcony(builder, u, 1.962, y, cream, false, isBrick ? wine : iron);
        }
    }

    if (long === leftWing) {
        return;
    }

    const other = -dir * (w * 0.5 - step * 0.737);

    if (isBrick) {
        buildIronBalcony(builder, other, 2.743, y, cream, false, wine);
    } else {
        const darkWood = id === 2430 ? 0x64_47_42 : 0xc8_b2_99;
        const shade = isEast ? 0xe6_e1_d4 : darkWood;
        buildProjectedBay(builder, other, y, step * 1.223, 1.248, h - 0.107, shade);
    }
};
