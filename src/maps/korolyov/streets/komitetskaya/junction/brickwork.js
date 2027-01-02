import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildWindowGuard} from '../../../../../city/architecture/panel-house-details.js';

const {PI} = Math;
const iron = 0x5e_55_52;

// торцевые стены поднимаются выше длинных фасадов и закрывают край плоской кровли
export const buildBrickOffice = (builder, {w, l, top, brick, skirt}, draw) => {
    const {box, metal, matte, pose} = builder;
    box(matte, brick, 0, (top - 1.159) * 0.5, 0, w - 0.017, top + 0.983, l - 0.017);
    box(matte, iron, 0, top - 0.125, 0, w, 0.179, l);

    for (const dir of [-1, 1]) {
        const face = width => {
            const short = width === Math.min(w, l);
            const h = top + (short ? 0.484 : 0);

            if (short) {
                box(matte, brick, 0, top + 0.146, -0.163, width, 0.672, 0.373);
            }

            box(metal, 0x52_46_45, 0, h, 0.039, width + 0.108, 0.081, short ? 0.594 : 0.222);

            if (!short) {
                for (let j = 0; j < 3; j++) {
                    box(
                        matte,
                        0x82_4c_3e,
                        0,
                        top - 0.076 - 0.079 * j,
                        0.034 + j * 0.016,
                        width,
                        0.087,
                        0.166,
                    );
                }
            }

            draw(width, dir, short);
            box(builder.concrete, skirt, 0, -0.139, 0.028, width + 0.034, 1.08, 0.129);
        };

        pose(0, 0, dir * l * 0.5, dir === 1 ? 0 : PI, () => face(w));
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => face(l));
    }
};

// нижние и верхние окна различаются шириной и решётками
export const buildBrickFace = (
    builder,
    {
        w,
        n,
        base,
        h,
        top,
        color,
        width,
        height,
        lower = width,
        grille = 2,
        door,
        border = 0,
        seed = 1,
    },
) => {
    const {box, metal, level, pose, matte} = builder;
    const span = w - border * 2;
    const pitch = span / n;

    const section = {
        w: span,
        n,
        h,
        color,
        tile: wallFinish.silicate,
        z: 0.036,
        kind: wallStyle.flat,
        height,
        seed,
    };

    if (border) {
        for (const dir of [-1, 1]) {
            buildElevation(builder, {
                x: dir * (span + border) * 0.5,
                w: border,
                z: 0.036,
                base,
                h: top - base,
                tile: wallFinish.silicate,
                width: 0,
                color,
            });
        }
    }

    if (door === undefined) {
        buildElevation(builder, {...section, base, width: lower});
    } else {
        const row = (start, count, size) => {
            if (!count) {
                return;
            }

            const x = (start + count * 0.5 - n * 0.5) * pitch;
            buildElevation(builder, {...section, base, width: size, w: pitch * count, n: count, x});
        };

        row(0, door, lower);
        row(door, 1, 0);
        row(door + 1, n - 1 - door, lower);
    }

    buildElevation(builder, {...section, base: base + h, width, seed: seed + 0.253});
    buildElevation(builder, {...section, base: base + 2 * h, h: top - base - 2 * h, width: 0});
    box(builder.concrete, 0xa9_a4_9a, 0, (base + 0.347) * 0.5, 0.04, w + 0.03, base - 0.297, 0.085);

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5 - n * 0.5) * pitch;
        const sill = base + 0.791;
        level(176);
        box(metal, 0xd1_cd_c0, x, sill + h - 0.039, 0.11, width + 0.119, 0.068, 0.186, 0, 0.082);
        box(matte, 0xbf_b9_a9, x, sill + h + height + 0.102, 0.048, width + 0.369, 0.207, 0.061);

        if (i === door) {
            continue;
        }

        box(matte, 0xcc_c6_b8, x, sill + height + 0.102, 0.048, lower + 0.371, 0.207, 0.061);
        pose(x, sill, 0.049, 0, () => buildWindowGuard(builder, 0, 0, lower, height, grille));
    }

    level();
};
