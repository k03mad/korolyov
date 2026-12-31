import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';

import {buildGymnasiumCourt} from './gymnasium-court.js';
import {buildGymnasiumEntrance, buildGymnasiumGate} from './gymnasium-entrance.js';
import {gymnasiumEntrance, gymnasiumExits, gymnasiumPitch} from './gymnasium-plan.js';

const cream = 0xe7_d5_9e;
const wine = 0x9e_34_32;
const sill = 0xde_df_dc;
const grey = 0x44_48_4a;
const charcoal = 0x3a_33_31;
const floor = 3.292;
const rise = 1.955;
const lowWing = 9.224;

const windows = (builder, x, w, n, y, h, rows, seed, aperture = 2.09) => {
    const {box, metal} = builder;
    const step = w / n;
    const width = step - 0.856;

    buildElevation(builder, {
        x,
        z: 0.078,
        w,
        base: y,
        n,
        h,
        rows,
        width,
        height: aperture,
        tile: wallFinish.fluted,
        kind: wallStyle.classroom,
        color: cream,
        seed,
    });

    for (let i = 0; i < rows; i++) {
        const bottom = y + i * h + 0.79;

        for (let j = 0; j < n; j++) {
            const mid = x + step * (j + 0.5 - n * 0.5);

            box(
                builder.corrugated,
                wine,
                mid - step * 0.5,
                bottom + aperture * 0.5,
                0.087,
                0.812,
                aperture + 0.083,
                0.088,
            );

            builder.level(268);
            box(metal, sill, mid, bottom - 0.043, 0.104, width + 0.113, 0.076, 0.263);
            builder.level();
        }
    }
};

const trimWall = (builder, w, top, plinth) => {
    const {box, metal} = builder;
    box(builder.corrugated, cream, 0, (top + plinth) * 0.5, -0.059, w + 0.02, top - plinth, 0.205);

    box(
        builder.corrugated,
        charcoal,
        0,
        plinth * 0.5 - 0.584,
        0.022,
        w + 0.075,
        plinth + 1.173,
        0.086,
    );

    box(metal, 0x95_9b_91, 0, top - 0.038, 0.025, w + 0.252, 0.172, 0.31);
    box(metal, 0x68_52_47, 0, plinth, 0.083, w + 0.105, 0.068, 0.146);
};

const buildFrontWing = (builder, i, w) => {
    trimWall(builder, w, lowWing, 1.311);

    if (i === 4) {
        const center = gymnasiumEntrance - 0.385;
        const span = 5.813;
        // the smaller office window and two doors interrupt the long glazing band
        windows(builder, center + span * 0.5, 12 * span, 12, rise + floor, floor, 1, 1.124);
        windows(builder, center - 4.5 * span, 3 * span, 3, rise, floor, 1, 1.745, 2.369);
        windows(builder, center + 4 * span, 6 * span, 6, rise, floor, 1, 1.964, 2.133);
        windows(builder, center - 1.383 * span, 5.208, 1, rise + 0.512, 2.684, 1, 3.396, 1.307);

        for (const x of [center - 2.23 * span, center + 6.516 * span]) {
            builder.box(builder.corrugated, wine, x, 5.123, 0.091, 0.849, 5.684, 0.113);
        }
    } else if (i === 0 || i === 2) {
        windows(builder, 0, w - 2.146, i === 0 ? 5 : 4, rise, floor, 2, 1.731 + i);
    } else if (i !== 1) {
        windows(builder, 0, w - 1.724, 2, rise, floor, 2, 5.046 + i);
    }
};

const buildExit = (builder, x, y) => {
    const {metal, box} = builder;
    const deck = y + 0.769;
    buildStoop(builder, x, 0.012, 2.493, deck, 5, 0.154, 0.807);
    box(metal, grey, x, deck + 1.087, 0.164, 1.683, 2.21, 0.163);
    box(metal, 0x28_2f_30, x, deck + 1.099, 0.266, 1.498, 2.156, 0.116);
    box(metal, sill, x + 0.081, deck + 1.016, 0.356, 0.051, 0.445, 0.069);
    box(builder.matte, 0x88_7f_69, x, deck + 2.344, 0.814, 2.791, 0.146, 1.854);
    box(metal, 0xd3_ad_45, x, deck + 2.357, 1.726, 2.843, 0.259, 0.175);

    for (const s of [-1, 1]) {
        builder.rod(
            metal,
            grey,
            [x + s * 1.193, deck + 1.53, 0.145],
            [x + s * 1.193, deck + 2.281, 1.572],
            0.048,
        );
    }
};

const buildRearWing = (builder, top, i, w, y) => {
    const base = 1.017;
    trimWall(builder, w, top, 0.633);

    if (i === 2) {
        const a = -w * 0.5 + 1.165;
        const b = -a;
        let left = a;

        for (const u of gymnasiumExits.toReversed()) {
            const x = -2.219 - u;
            const width = x - 1.634 - left;

            if (width > 2.986) {
                windows(
                    builder,
                    left + width * 0.5,
                    width,
                    Math.round(width / 6.102),
                    base,
                    floor,
                    4,
                    4.421 + x,
                );
            }

            windows(builder, x, 3.232, 1, base + floor * 0.55, floor, 3, x * 0.764, 1.64);
            buildExit(builder, x, y);
            left = x + 1.634;
        }

        windows(
            builder,
            (left + b) * 0.5,
            b - left,
            Math.max(1, Math.round((b - left) / 6.102)),
            base,
            floor,
            4,
            7.416,
        );
    } else if (i === 5) {
        windows(builder, 0, w - 2.158, 2, base + floor * 3, floor, 1, 7.268);
    } else if (i === 0 || i === 4) {
        windows(builder, 0, w - 1.764, i === 0 ? 6 : 4, base, floor, 4, 1.971 + i);
    } else {
        windows(builder, 1.418, 6.943, 1, base, floor, 4, i * 0.874);
        builder.box(builder.corrugated, wine, -2.047, 7.671, 0.118, 0.817, 12.815, 0.076);
    }
};

const buildGymnasium = (builder, b) => {
    const ring = b.loops[0];

    const loop = (...ids) =>
        ids.map(i => builder.f.local(ring[i * 2] * 0.1, ring[i * 2 + 1] * 0.1));

    buildArcadeShell(builder, loop(0, 1, 8, 9, 10, 11), lowWing, cream, (i, w) =>
        buildFrontWing(builder, i, w),
    );

    buildArcadeShell(builder, loop(1, 2, 7, 8), 8.948, cream, (i, w) => {
        if (i % 2 === 0) {
            trimWall(builder, w, 8.948, 1.041);
            windows(builder, 0, w - 2.146, 4, 1.165, 6.964, 1, 4.818 + i, 4.691);
        }
    });

    buildArcadeShell(builder, loop(2, 3, 4, 5, 6, 7), b.height, cream, (i, w, y) =>
        buildRearWing(builder, b.height, i, w, y),
    );

    builder.level(476);

    for (const [x, z, top] of [
        [-13.419, 21.64, lowWing],
        [-10.711, 20.176, lowWing],
        [30.114, 21.761, lowWing],
        [-16.29, -18.938, b.height],
        [-12.814, -20.879, b.height],
        [10.749, -23.631, b.height],
        [-30.713, -18.836, b.height],
        [31.716, -22.434, b.height],
    ]) {
        builder.box(builder.concrete, 0xa6_a7_a4, x, top + 0.449, z, 1.172, 0.847, 0.948);
        builder.box(builder.metal, 0x72_78_73, x, top + 0.872, z, 1.433, 0.113, 1.231);
    }

    builder.level();
    buildGymnasiumEntrance(builder);
    buildGymnasiumGate(builder);
};

export const registerGymnasium11 = (block, site, frame) => {
    block(2625, buildGymnasium);
    site(frame(...gymnasiumPitch), buildGymnasiumCourt, 364, 21);
};
