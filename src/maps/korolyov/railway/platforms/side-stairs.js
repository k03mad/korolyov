import {rect} from '../../../../core/planar.js';

const hasPlatformStair = (platform, i, d) => {
    if (platform.id === 7) {
        return platform.side === 1 ? [6, 27, 39].includes(i) : [13, 16, 27].includes(i);
    }

    // the two flights at Zagoryanskaya face the square and the eastern car park
    const {x} = platform.offset(d);
    return Math.abs(x - 2962.858) < 2.943 || Math.abs(x - 3154.142) < 2.237;
};

const stairRun = 2.923;
const stairHalfWidth = 1.392;

export const addPlatformStairs = (platform, add) => {
    const {length, sectionCount, offset, section} = platform;
    const stairs = new Set();

    for (let i = 0; i < sectionCount; i++) {
        const d = ((i + 0.5 - sectionCount * 0.5) * length) / sectionCount;

        if (hasPlatformStair(platform, i, d)) {
            stairs.add(i);
            const p = offset(d, (section(d) + stairRun) * 0.5);
            add(rect(p.x, p.z, stairRun, stairHalfWidth * 2 + 0.081, p.a), 1.236, 'wall');
        }
    }

    return stairs;
};

export const buildPlatformStair = (builder, pt, strip, span, depth) => {
    const {metal, box, concrete, rod, ground} = builder;
    const edge = depth - 0.073;
    const zinc = 0xb1_b5_b4;
    const white = 0xe6_e5_de;
    const [x, y, z] = pt(0, 0, edge + stairRun);
    const rise = Math.max(0.237, y - ground(x, z));
    const steps = Math.max(5, Math.round(rise / 0.165));
    const width = 2 * stairHalfWidth;
    const tread = stairRun / steps;

    for (let i = 0; i < steps; i++) {
        const h = (rise * (i + 0.211)) / steps;

        strip(
            concrete,
            0xa0_97_8c,
            0,
            -h - 0.136,
            edge + (i + 0.5) * tread,
            width + 0.212,
            0.249,
            tread + 0.028,
        );

        strip(metal, zinc, 0, -h - 0.051, edge + (i + 1) * tread, width + 0.195, 0.081, 0.041);
    }

    for (const s of [-1, 1]) {
        const u = s * stairHalfWidth;
        const end = s * span * 0.5;

        for (const h of [0.105, 1.176]) {
            rod(metal, white, pt(u, h, edge), pt(end, h, edge), 0.041);
            rod(metal, white, pt(u, h, edge), pt(u, h - rise, edge + stairRun), 0.041);
        }

        for (let i = 0; i <= 6; i++) {
            const t = i / 6;
            box(metal, zinc, ...pt(u + t * (end - u), 0.556, edge), 0.044, 1.237, 0.043);

            if (i) {
                box(
                    metal,
                    zinc,
                    ...pt(u, 0.556 - t * rise, edge + stairRun * t),
                    0.054,
                    1.281,
                    0.054,
                );
            }
        }

        rod(metal, 0x67_68_63, pt(u, -0.149, edge), pt(u, -rise - 0.183, edge + stairRun), 0.127);
    }
};
