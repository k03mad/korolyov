import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';

import {FLOOR_HEIGHT, GALLERY_BASE} from './tower-balconies.js';

const iron = 0x40_3c_3c;
const white = 0xe6_e3_df;
const zinc = 0x8c_8c_83;
const cream = 0xc6_b4_9e;

const buildOpenSpan = (builder, x, w, y, z, color) => {
    const {box, metal} = builder;
    box(metal, color, x, y + 1.156, z, w + 0.023, 0.065, 0.061);
    box(metal, color, x, y + 0.201, z, w + 0.023, 0.041, 0.045);
    const count = Math.ceil(w / 0.167);
    builder.level(183);

    for (let i = 0; i <= count; i++) {
        box(
            metal,
            color,
            x + w * (i / count - 0.5),
            y + 0.666,
            z,
            i % 8 === 0 ? 0.045 : 0.023,
            1.005,
            0.028,
        );
    }

    builder.level();
};

const buildClosedSpan = (builder, x, w, y, side, row) => {
    const {metal, box} = builder;
    const shutter = (row === 0 && side < 0) || (row === 3 && side > 0 && x < 0);
    const color = row === 0 ? cream : white;
    const z = 1.054;

    builder.pose(x, y, side * z, side > 0 ? 0 : Math.PI, () => {
        box(metal, zinc, 0, 1.461, -0.068, w, 2.799, 0.113);

        buildElevation(builder, {
            w: w + 0.02,
            n: shutter ? 1 : 2,
            kind: shutter ? wallStyle.flat : wallStyle.balcony,
            h: FLOOR_HEIGHT,
            width: shutter ? 0 : w * 0.5 - 0.076,
            height: 1.824,
            color,
            tile: wallFinish.rib,
            seed: row * 0.112 + side * 0.517,
        });

        box(metal, color, 0, 0.531, 0.036, w, 1.006, 0.052);
        builder.level(152);

        for (let i = 0; i < 6; i++) {
            box(metal, zinc, 0, 0.096 + i * 0.18, 0.069, w, 0.024, 0.021);
        }

        for (const dir of [-1, 1]) {
            box(metal, white, dir * w * 0.5, 1.468, 0.05, 0.058, FLOOR_HEIGHT, 0.065);
        }

        builder.level();
    });
};

// the first two storeys stay open over the drives, with no supports at street level
const buildGalleries = (builder, w, {brick = false, clad = false} = {}) => {
    const {metal, matte, box} = builder;

    for (let i = 0; i < 7; i++) {
        const y = GALLERY_BASE + i * FLOOR_HEIGHT;
        const closed = brick && i >= 2 && i <= 4;
        box(matte, 0x93_8f_84, 0, y, 0, w, 0.179, 2.095);
        box(metal, iron, 0, y - 0.089, 0, 0.067, 0.067, 2.12);

        for (const side of [-1, 1]) {
            const z = side * 1.04;
            box(metal, iron, 0, y - 0.011, z, w, 0.229, 0.077);

            for (const dir of [-1, 1]) {
                const x = w * dir * 0.25;

                if (clad) {
                    const glazed = dir < 0 && (i === 3 || i === 6);

                    if (glazed) {
                        buildClosedSpan(builder, x, w * 0.5, y, side, i);
                    } else {
                        box(metal, 0xd7_ca_b6, x, y + 0.597, z, w * 0.5 + 0.005, 1.147, 0.083);
                        box(metal, zinc, x, y + 1.184, z, w * 0.5 + 0.016, 0.048, 0.12);
                    }
                } else if (closed || (brick && i === 0 && dir < 0)) {
                    buildClosedSpan(builder, x, w * 0.5, y, side, i);
                } else {
                    buildOpenSpan(
                        builder,
                        x,
                        w * 0.5,
                        y,
                        z,
                        !brick && side > 0 && dir > 0 && i % 2 === 0 ? white : iron,
                    );
                }
            }
        }

        if (brick && i === 0) {
            box(matte, cream, 0, y + 1.481, 0, 0.107, FLOOR_HEIGHT, 2.096);
        }
    }

    if (!brick && !clad) {
        const y = GALLERY_BASE + 0.102;
        builder.level(134);
        box(metal, 0xd4_d4_d6, 0.776, y + 0.733, -0.514, 0.824, 1.466, 0.657);
        box(metal, zinc, 0.765, y + 1.45, -0.515, 0.858, 0.067, 0.685);

        builder.pose(-1.162, y + 2 * FLOOR_HEIGHT, 0.648, -Math.PI * 0.502, () =>
            buildBicycle(builder, metal, 0x3f_44_44, false, true),
        );

        builder.level();
    }
};

export const registerGrabinaGalleries = (site, frame) => {
    site(frame(-3098.413, -1371.346, -0.013), b => buildGalleries(b, 4.217, {clad: true}), 895);
    site(frame(-3016.93, -1372.883, -0.011), b => buildGalleries(b, 2.597, {clad: true}), 895);
    site(frame(-2907.152, -1376.405, -0.01), b => buildGalleries(b, 3.319, {clad: true}), 895);
    site(frame(-2799.131, -1378.601, -0.014), b => buildGalleries(b, 8.094, {brick: true}), 895);
    site(frame(-2715.472, -1381.674, -0.011), b => buildGalleries(b, 5.691), 895);
};
