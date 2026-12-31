import {getPavilionGlass} from '../../../../city/architecture/pavilion-glass.js';
import {buildCrossingRoof} from '../../../../city/infrastructure/covered-crossing.js';

import {leonidovkaSpan, leonidovkaHeight, leonidovkaSupports} from './leonidovka-plan.js';
import {
    buildFootbridgeGlassScreen,
    buildFootbridgeLight,
    buildFootbridgeStairFlight,
} from './stairs.js';

const tin = 0xac_b9_bb;
const trim = 0x70_7f_84;
const sill = 0x89_96_99;
const paving = 0xa7_93_74;
const yellow = 0xf2_cf_76;
const radius = 1.838;

// curved polycarbonate and square metal ribs continue over each landing
const vault = (builder, x, y, z, u, h, bays) => {
    const material = getPavilionGlass(builder.w);

    builder.pose((x + u) / 2, (y + h) / 2 + 1.62, z, 0, () => {
        buildCrossingRoof(builder, u - x, 0, radius, {
            cover: 0xd9_d6_c8,
            trim,
            bays,
            material,
            slope: (h - y) / (u - x),
        });
    });

    for (const s of [-1, 1]) {
        const v = z + s * radius;

        buildFootbridgeGlassScreen(
            builder,
            [x, v],
            [u, v],
            [y, h],
            [y + 1.69, h + 1.69],
            bays,
            0.27,
            1,
        );

        builder.rod(builder.metal, tin, [x, y + 1.6, v], [u, h + 1.6, v], 0.108, 0.105);
    }
};

const staircase = (builder, z) => {
    const {box, metal, matte, ground, level, rod} = builder;
    const high = leonidovkaHeight;
    const low = ground(-27.1, z) + 0.04;

    for (let i = 0; i < 3; i++) {
        const x = -27.1 + i * 8.46;
        const y = low + ((high - low) * i) / 3;
        const top = low + ((high - low) * (i + 1)) / 3;
        const u = x + 6.78;
        buildFootbridgeStairFlight(builder, x, y, z, u, top, 3.54, 18);
        vault(builder, x, y, z, u, top, 4);

        if (i < 2) {
            const out = u + 1.68;
            vault(builder, u, top, z, out, top, 1);
            box(matte, paving, u + 0.84, top - 0.155, z, 1.71, 0.31, 3.78);

            for (const sign of [-1, 1]) {
                const v = z + sign * 1.29;
                const base = ground(u + 0.84, v);
                box(metal, trim, u + 0.84, (base + top) / 2 - 0.142, v, 0.413, top - base, 0.468);
                box(matte, 0x97_91_82, u + 0.84, base + 0.184, v, 0.857, 0.52, 0.926);
            }
        }

        level(248);
        const mid = (y + top) / 2;
        buildFootbridgeLight(builder, x + 3.46, mid + 3.26, z, 1.372);

        for (const v of [z + 0.54, z + 1.18]) {
            rod(metal, sill, [x, y + 0.136, v], [u, top + 0.173, v], 0.128, 0.11);
        }

        rod(metal, yellow, [x, y + 0.147, z - 1.6], [x, y + 0.147, z + 1.6], 0.121, 0.033);
        level();
    }

    // folded platform and guide rails on the wall at the lower landing
    level(183);
    box(metal, 0xd4_d8_d5, -25.282, low + 1.441, z - 1.548, 1.137, 0.913, 0.188);

    for (const h of [0.494, 0.823]) {
        rod(
            metal,
            tin,
            [-27.03, low + h, z - 1.507],
            [-20.32, low + (high - low) / 3 + h, z - 1.507],
            0.079,
            0.083,
        );
    }

    level();
};

export const buildLeonidovkaBridge = builder => {
    const {box, ground, metal, matte, level, rod} = builder;
    const h = leonidovkaHeight;
    const middle = leonidovkaSpan / 2;
    const length = leonidovkaSpan + radius * 2;
    box(matte, paving, 0, h - 0.158, middle, radius * 2, 0.32, length);

    for (const side of [-1, 1]) {
        const x = side * 1.56;
        box(metal, trim, x, h - 0.648, middle, 0.24, 0.787, length);

        for (const y of [h - 0.321, h - 1.042]) {
            box(metal, sill, x, y, middle, 0.433, 0.094, length);
        }

        box(matte, yellow, side * 0.68, h + 0.006, middle, 0.228, 0.017, length - 1.886);
        box(metal, tin, x, h + 1.099, middle, 0.058, 0.068, length - 3.68);

        for (const z of leonidovkaSupports) {
            const base = ground(x, z);
            box(matte, 0x95_95_89, x, base + 0.178, z, 1.11, 0.634, 1.296);
            box(metal, trim, x, (h + base) / 2 - 0.391, z, 0.55, h - base - 0.668, 0.692);

            if (side > 0) {
                box(metal, sill, 0, h - 1.178, z, 3.893, 0.293, 0.866);
            }
        }
    }

    builder.pose(0, 0, middle, Math.PI / 2, () => {
        vault(builder, -middle + radius, h, 0, middle - radius, h, 29);
        level(296);

        for (let i = -5; i <= 5; i++) {
            buildFootbridgeLight(builder, i * 4.86, h + 3.26, 0, 1.725);
        }

        level();
    });

    for (const side of [-1, 1]) {
        const z = middle + side * middle;
        staircase(builder, z);
        const v = z + radius * side;
        const y = h + 3.516;
        box(metal, sill, 0, y, z, radius * 2 + 0.26, 0.185, radius * 2 + 0.241);
        buildFootbridgeGlassScreen(builder, [-radius, v], [radius, v], h, y, 3, 0.27);

        buildFootbridgeGlassScreen(
            builder,
            [radius, z - radius],
            [radius, z + radius],
            h,
            y,
            3,
            0.27,
        );

        for (const sign of [-1, 1]) {
            const u = sign * 1.46;
            rod(metal, tin, [u, ground(u, z) + 0.58, z], [-u, h - 1.226, z], 0.145, 0.172);
        }
    }
};
