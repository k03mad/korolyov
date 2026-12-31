import {buildBalconies} from '../../../../city/architecture/apartments/fixtures.js';
import {
    wallStyle,
    wallFinish,
    buildElevation,
} from '../../../../city/architecture/apartments/walls.js';

export const FLOOR_HEIGHT = 2.946;
export const FIRST_FLOOR = 0.739;
export const GALLERY_BASE = FIRST_FLOOR + FLOOR_HEIGHT * 2;

const white = 0xe6_e3_dc;
const khaki = 0x83_88_59;
const grey = 0xb7_b9_b6;
const blue = 0x95_ad_b9;
const dark = 0x51_47_3b;
const walnut = 0x77_57_40;
const green = 0x54_70_64;
const iron = 0x42_40_39;

// the two runs of balcony glazing above each entrance were fitted by different owners
const finishes = [
    [white, grey, white, 0, blue, grey, white],
    [grey, white, white, walnut, white, green, grey],
    [white, white, grey, 0, grey, white, white],
    [white, walnut, blue, grey, white, grey, 0],
    [blue, white, white, grey, 0, white, white],
    [grey, dark, white, white, grey, grey, walnut],
    [khaki, khaki, white, white, grey, 0, white],
    [white, grey, grey, dark, 0, white, blue],
];

const buildOpenBalcony = (builder, x, w, y, depth, color, laundry) => {
    const {box, metal, matte} = builder;
    box(matte, 0x98_95_8e, x, y, depth * 0.53, w + 0.114, 0.156, depth + 0.193);
    box(metal, iron, x, y + 1.142, depth, w + 0.056, 0.069, 0.073);

    for (const dir of [-1, 1]) {
        const end = x + dir * w * 0.5;
        box(metal, iron, end, y + 1.142, depth * 0.5, 0.05, 0.058, depth);
        box(metal, color, end, y + 0.541, depth * 0.5, 0.044, 0.926, depth);
    }

    const panels = Math.round(w / 0.39);

    for (let i = 0; i < panels; i++) {
        const u = x + w * ((i + 0.5) / panels - 0.5);
        box(metal, color, u, y + 0.539, depth, w / panels + 0.011, 0.926, 0.043);
        builder.level(126);
        box(metal, iron, u + (w / panels) * 0.5, y + 0.604, depth + 0.032, 0.029, 1.063, 0.043);
        builder.level();
    }

    if (laundry) {
        builder.level(162);
        box(metal, iron, x, y + 1.731, depth - 0.093, w, 0.022, 0.021);
        box(matte, 0xbb_c7_ce, x + 0.216, y + 1.269, depth - 0.062, 1.413, 0.949, 0.036);
        box(matte, 0xdf_d7_c6, x + 0.216, y + 0.875, depth - 0.038, 1.416, 0.125, 0.02);
        builder.level();
    }
};

export const buildTowerBalconies = (builder, id, face, w) => {
    const long = face % 2 === 0;
    const entrance = face === (id % 2 === 0 ? 0 : 2);
    const joined = id < 2618 && entrance;
    const step = w / (long ? 9 : 4);
    const depth = joined ? 1.187 : 1.021;
    let width = 3.251;
    let offset = step * 0.562;

    if (joined) {
        width = 5.233;
        offset = width * 0.5;
    } else if (long) {
        width = 3.735;
        offset = step * (entrance ? 1.387 : 2.107);
    }

    for (const side of [-1, 1]) {
        const x = side * offset;
        const row = 2 * (id - 2616) + (side > 0 ? 1 : 0);
        const colors = finishes[entrance ? row : (row + face + 3) % finishes.length];
        let first = 0;

        for (let i = 0; i < 7; i++) {
            const color = colors[i];
            const base = GALLERY_BASE + i * FLOOR_HEIGHT;
            const laundry = entrance && id === 2619 && side < 0 && i === 0;

            if (!color || laundry) {
                buildOpenBalcony(builder, x, width, base, depth + 0.068, color || grey, laundry);
                first = i + 1;
                continue;
            }

            // share the side lights and mullions of adjacent enclosed floors
            if (!colors[i + 1]) {
                buildBalconies(builder, {
                    x,
                    w: width,
                    z: 0.063,
                    n: joined ? 2 : 1,
                    base: GALLERY_BASE + first * FLOOR_HEIGHT,
                    h: FLOOR_HEIGHT,
                    rows: i - first + 1,
                    depth,
                    color: white,
                    kind: wallStyle.balcony,
                    seed: x * 2.746 + id * 0.546 + i,
                });

                first = i + 1;
            }

            const wood = color === dark || color === walnut;
            const z = depth + 0.104;

            buildElevation(builder, {
                x,
                z,
                w: width - 0.042,
                base: base + 0.057,
                h: 0.967,
                width: 0,
                height: 0,
                tile: i % 3 === 0 ? wallFinish.rib : wallFinish.fluted,
                color: wood ? grey : color,
            });

            builder.level(183);

            for (const dir of [-1, 1]) {
                builder.box(
                    builder.metal,
                    wood ? color : grey,
                    x + dir * (width * 0.5 - 0.024),
                    base + 1.462,
                    z,
                    0.056,
                    FLOOR_HEIGHT,
                    0.058,
                );
            }

            if (wood) {
                for (let j = 1; j < 4; j++) {
                    builder.box(
                        builder.metal,
                        color,
                        x + width * (j / 4 - 0.5),
                        base + 1.934,
                        z,
                        0.057,
                        1.884,
                        0.054,
                    );
                }
            }

            builder.box(
                builder.metal,
                wood ? color : 0x79_76_70,
                x,
                base + 1.038,
                z,
                width,
                0.061,
                0.071,
            );

            builder.level();
        }

        builder.box(
            builder.metal,
            0x9d_9b_94,
            x,
            GALLERY_BASE + 7 * FLOOR_HEIGHT,
            depth * 0.55,
            width + 0.09,
            0.112,
            depth + 0.183,
        );
    }
};
