import {buildTrainShedTruss} from './train-shed.js';

const oxide = 0x93_26_25;
const rust = 0x72_29_24;
const metallic = 0x8f_94_93;
const cream = 0xee_e9_da;

const graphite = 0x36_39_38,
    steel = 0x53_5f_62,
    teal = 0x29_75_89;

export const buildPlatformRailing = (builder, pt, strip, span, d) => {
    const {rod, metal, level} = builder;

    for (const h of [0.207, 1.204, 1.418]) {
        strip(metal, metallic, 0, h, d, span + 0.036, 0.055, 0.052);
    }

    for (const u of [-0.5, 0, 0.5]) {
        strip(metal, metallic, u * span, 0.732, d, 0.071, 1.464, 0.071);
    }

    const n = 20,
        step = span / n;

    level(172);

    for (let i = 0; i < n; i++) {
        const u = (i - n * 0.5) * step;
        strip(metal, 0xb5_b9_b6, u, 0.842, d, 0.027, 1.351, 0.026);
        const v = i % 2 ? 0.694 : 0.878;
        rod(metal, cream, pt(u, v, d), pt(u + step, 1.572 - v, d), 0.036);
    }

    level(329);
};

export const buildPlatformRoof = (builder, pt, strip, span, width, a, slope, side, atPodlipki) => {
    const {box, rod, level, light, metal, lamp, matte} = builder;
    const red = atPodlipki ? oxide : teal;
    const iron = atPodlipki ? rust : 0x42_66_74;
    const corrugated = atPodlipki ? 0x99_62_4d : 0x79_94_98;
    const edge = width * 0.5 + 0.272;
    const r = 3.677;
    const rise = atPodlipki ? 0.251 : 0.197;
    const y = k => r + rise * (1 - k * k);
    const n = 6;

    for (let i = 0; i < n; i++) {
        const s = (i * 2) / n - 1,
            t = s + 2 / n,
            v = (s + t) * 0.5 * edge;

        const h = (y(s) + y(t)) * 0.5;
        const tilt = side * Math.atan((y(s) - y(t)) / ((edge * 2) / n));

        box(
            metal,
            corrugated,
            ...pt(0, h, v),
            span + 0.039,
            0.118,
            (edge * 2) / n + 0.026,
            a,
            tilt,
            slope,
        );

        level(199);

        for (const k of [-0.241, 0.241]) {
            const d = ((edge * 2) / n) * k;

            box(
                metal,
                metallic,
                ...pt(0, h - 0.065 - d * side * Math.tan(tilt), v + d),
                span + 0.037,
                0.031,
                0.102,
                a,
                tilt,
                slope,
            );
        }

        level();
    }

    const u = -span * 0.5 + 0.138,
        v = 0.743;

    strip(metal, iron, u, 1.782, v, 0.203, 3.546, 0.197);
    strip(metal, red, u, 1.762, v, 0.131, 3.526, 0.245);
    strip(matte, steel, u, 0.19, v, 0.278, 0.383, 0.262);

    for (const s of [-1, 1]) {
        strip(metal, iron, 0, r - 0.058, s * edge, span + 0.037, 0.141, 0.15);
        strip(metal, red, 0, r - 0.139, s * edge, span + 0.061, 0.067, 0.198);
        rod(metal, red, pt(u, 2.944, v), pt(u, 3.599, s * (edge - 0.33)), 0.092);
        strip(metal, metallic, 0, y(0.571) + 0.093, s * edge * 0.572, span * 0.551, 0.066, 0.059);
    }

    for (const k of [-0.736, 0.681]) {
        buildTrainShedTruss(
            builder,
            pt(-span * 0.5, 3.691, k * edge),
            pt(span * 0.5, 3.691, k * edge),
            0.352,
            0.508,
        );
    }

    buildTrainShedTruss(builder, pt(u, 3.617, -edge), pt(u, 3.617, edge), 0.317, 0.514);
    level(337);
    const hanging = -0.637;

    for (const b of [-1.124, 1.124]) {
        strip(metal, graphite, b, 3.514, hanging, 0.029, 0.694, 0.029);
    }

    strip(matte, graphite, 0, 3.178, hanging, 2.71, 0.1, 0.187);
    strip(lamp, light(0xff_f0_d7, 0.531), 0, 3.125, hanging, 2.638, 0.036, 0.159);
    level();
};

export const buildPlatformLamp = (builder, pt, strip, depth, roof, shift = 0.561) => {
    const {metal, matte, light, lamp, level, rod} = builder;
    const v = roof ? -depth + 0.458 : shift;
    strip(metal, steel, 0, 2.911, v, 0.083, 5.896, 0.084);
    strip(metal, metallic, 0, 1.166, v, 0.124, 2.343, 0.12);
    strip(matte, graphite, 0, 5.856, v, 0.294, 0.155, 0.516);
    strip(lamp, light(0xff_ef_cd), 0, 5.773, v, 0.263, 0.077, 0.482);

    if (roof) {
        level(179);
        strip(matte, graphite, 0, 4.405, v, 0.547, 0.836, 0.016);
        strip(matte, 0xf5_c6_2c, 0, 4.41, v, 0.489, 0.784, 0.033);

        for (const s of [-1, 1]) {
            const q = (x, y) => pt(x, 4.292 + y, v + 0.026 * s);

            for (const d of [-1, 1]) {
                rod(matte, graphite, q(d * 0.184, 0), q(0, 0.387), 0.037);
            }

            rod(matte, graphite, q(-0.187, 0), q(0.187, 0), 0.043);
            rod(matte, graphite, q(0.057, 0.291), q(-0.061, 0.167), 0.043);
            rod(matte, graphite, q(-0.061, 0.167), q(0.069, 0.167), 0.036);
            rod(matte, graphite, q(0.069, 0.167), q(-0.049, 0.067), 0.043);
        }

        level();
    }
};
