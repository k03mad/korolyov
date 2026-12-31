import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';

const iron = 0x5d_56_51;
const concrete = 0xa7_99_86;

const screens = [
    0x9c_a7_a9, 0x59_74_74, 0x88_8f_66, 0xe6_e1_d7, 0x4c_79_a5, 0x91_84_79, 0x8e_50_47, 0xc3_b9_9f,
];

// only the door leaf projects over the pavement, the flower rail stays by the sill
export const buildWindowBalcony = (builder, x, y, side, style) => {
    const {metal, box, level, pose} = builder;
    const door = x + side * 0.748;
    const sill = x - side * 0.406;
    const tint = screens[style % screens.length];
    const enclosed = style % 11 === 5;
    const open = style % 7 === 0;
    const depth = enclosed ? 0.756 : 0.498;
    const w = enclosed ? 1.373 : 0.961;
    const mid = enclosed ? door - 0.176 * side : door;
    level(283);
    box(builder.concrete, concrete, mid, y + 0.017, depth * 0.5, w + 0.084, 0.123, depth + 0.087);
    box(metal, iron, sill, y + 0.729, 0.152, 1.596, 0.084, 0.307);
    box(metal, iron, sill, y + 0.984, 0.279, 1.591, 0.039, 0.037);

    for (const s of [-1, 1]) {
        const edge = mid + s * (w * 0.5 - 0.026);
        box(metal, iron, edge, y + 0.581, depth, 0.037, 1.042, 0.045);
        box(metal, iron, edge, y + 1.071, depth * 0.5, 0.047, 0.047, depth + 0.032);
    }

    box(metal, iron, mid, y + 1.073, depth, w, 0.045, 0.052);

    if (enclosed) {
        const panels = {
            base: y + 0.076,
            h: 2.552,
            height: 1.524,
            tile: wallFinish.metal,
            color: 0xdf_db_cb,
            seed: style * 0.713,
        };

        buildElevation(builder, {
            ...panels,
            x: mid,
            z: depth,
            w,
            width: w - 0.071,
            kind: wallStyle.retrofit,
        });

        for (const s of [-1, 1]) {
            pose(mid + s * w * 0.5, 0, depth * 0.5, -s * Math.PI * 0.5, () => {
                buildElevation(builder, {
                    ...panels,
                    w: depth,
                    width: depth - 0.058,
                    kind: wallStyle.return,
                });
            });
        }

        box(metal, iron, mid, y + 2.663, depth * 0.5, w + 0.139, 0.081, depth + 0.137);
    } else {
        box(builder.matte, 0xe5_e1_d6, door, y + 0.469, 0.053, 0.772, 0.894, 0.071);
        box(builder.matte, 0xc7_c0_b3, door, y + 0.469, 0.101, 0.621, 0.653, 0.026);
    }

    if (!open || enclosed) {
        box(metal, tint, mid, y + 0.517, depth + 0.021, w - 0.044, 0.835, 0.051);

        for (const s of [-1, 1]) {
            box(
                metal,
                tint,
                mid + s * (w * 0.5 - 0.023),
                y + 0.519,
                depth * 0.5,
                0.044,
                0.836,
                depth - 0.058,
            );
        }
    }

    level(102);

    for (let k = 0; k < 6; k++) {
        box(
            metal,
            open && !enclosed ? iron : tint,
            mid + (k - 2.5) * 0.151,
            y + 0.566,
            depth + 0.053,
            0.031,
            0.914,
            0.026,
        );

        if (k % 2 === 0) {
            box(metal, iron, sill + (k - 2) * 0.377, y + 0.861, 0.278, 0.027, 0.257, 0.038);
        }
    }

    if (open && !enclosed) {
        for (const s of [-1, 1]) {
            box(
                metal,
                iron,
                mid + s * (w * 0.5 - 0.021),
                y + 0.576,
                depth * 0.534,
                0.029,
                0.972,
                0.031,
            );
        }
    }

    if (style % 9 === 1) {
        box(builder.matte, 0x90_50_3c, sill, y + 0.838, 0.146, 0.891, 0.162, 0.213);
        box(builder.matte, 0x47_63_2e, sill, y + 0.949, 0.145, 0.847, 0.114, 0.193);
    }

    level();
};
