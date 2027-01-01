import {playTower, playHut, swing} from './matrosova-plan.js';

const blue = 0x22_80_c1;
const navy = 0x25_59_93;
const orange = 0xee_63_2e;
const cream = 0xdc_cd_b2;
const steel = 0x74_74_6f;
const yellow = 0xec_bd_34;

// у горки два спуска, открытый к качелям и закрытый к дому 3
const buildSlideTube = builder => {
    const {skin, matte} = builder;
    const rings = [];
    const lip = [];

    for (let i = 0; i < 21; i++) {
        const t = i / 20;
        const z = 0.643 + t * 3.017;
        const slope = (2.036 * Math.sin(Math.PI * t)) / 3.017;
        const c = 1 / Math.hypot(1, slope);
        const y = 2.016 - 1.355 * (t - Math.sin(t * 2 * Math.PI) / (2 * Math.PI));
        const angle = Math.PI * (1 - 0.541 * Math.max(0, (t - 0.73) / 0.27));
        const radius = i % 5 ? 0.53 : 0.57;

        const ring = (r, shift) =>
            Array.from({length: 21}, (_, j) => {
                const a = (j / 10 - 1) * angle;
                const dy = -r * Math.cos(a);
                return [r * Math.sin(a), y + dy * c + shift, z + dy * c * slope];
            });

        rings.push(ring(radius, 0));
        lip.push(ring(radius - 0.038, 0.004).toReversed());
    }

    skin(matte, orange, rings);
    skin(matte, 0xca_4a_23, lip);
    skin(matte, orange, [rings.at(-1), lip.at(-1).toReversed()]);

    for (const j of [0, 20]) {
        skin(matte, orange, [rings.map(q => q[j]), lip.map(q => q[20 - j])]);
    }
};

const buildSlides = builder => {
    const {box, metal, matte, drum, rod, skin, level} = builder;

    for (const x of [-0.612, 0.612]) {
        for (const z of [-0.609, 0.609]) {
            drum(metal, cream, x, 1.523, z, 0.062, 3.535, 0.062, 8);
        }

        box(matte, cream, x, 2.104, 0, 0.033, 1.182, 1.142);
    }

    box(matte, steel, 0, 1.482, 0, 1.426, 0.125, 1.426);
    drum(matte, blue, 0, 3.614, 0, 1.225, 0.749, 0.117, 4);
    box(matte, blue, 0, 3.251, 0, 1.683, 0.148, 1.69);
    box(matte, blue, 0, 2.125, 0.611, 1.164, 1.192, 0.113);

    for (const dir of [-1, 1]) {
        rod(metal, cream, [dir * 0.521, 1.434, -0.729], [dir * 0.521, 0.097, -2.564], 0.087, 0.125);
        rod(metal, cream, [dir * 0.521, 2.186, -0.729], [dir * 0.521, 0.835, -2.591], 0.064, 0.067);
    }

    level(183);

    for (let i = 0; i < 9; i++) {
        const y = 1.437 - i * 0.166,
            z = -0.744 - i * 0.219;

        box(matte, steel, 0, y, z, 1.054, 0.078, 0.247);

        for (const dir of [-1, 1]) {
            box(metal, cream, dir * 0.527, y + 0.37, z, 0.036, 0.794, 0.034);
        }
    }

    const skids = [-0.399, -0.331, 0.331, 0.399].map((z, j) => {
        const rim = j === 0 || j === 3;

        return Array.from({length: 19}, (_, i) => {
            const t = i / 18;
            const y = 1.541 - 1.354 * (t - Math.sin(t * 2 * Math.PI) / (2 * Math.PI));
            return [-0.548 - 3.601 * t, y + (rim ? 0.182 : 0), z];
        });
    });

    skin(matte, blue, skids);
    skin(matte, blue, skids.toReversed());

    for (const z of [-0.462, 0.462]) {
        box(matte, blue, -0.708, 2.013, z, 0.192, 0.996, 0.239);
    }

    drum(metal, steel, -3.672, 0.046, 0, 0.073, 0.486, 0.072, 7);
    level();
    buildSlideTube(builder);
};

const buildDoubleSwing = builder => {
    const {box, metal, rod} = builder;
    box(metal, yellow, 0, 2.484, 0, 3.686, 0.089, 0.093);

    for (const dir of [-1, 1]) {
        box(metal, navy, dir * 1.873, 1.205, 0, 0.104, 2.884, 0.105);
        const x = dir * 0.905;
        box(metal, yellow, x, 0.502, 0, 0.616, 0.112, 0.421);
        box(metal, yellow, x, 0.654, 0.199, 0.623, 0.314, 0.062);

        for (const side of [-1, 1]) {
            rod(
                metal,
                steel,
                [x + side * 0.262, 0.516, 0.024],
                [x + side * 0.285, 2.475, 0],
                0.024,
                0.026,
            );
        }
    }
};

const buildBlueHut = builder => {
    const {box, metal} = builder;

    for (const dir of [-1, 1]) {
        for (const z of [-0.657, 0.657]) {
            box(metal, navy, dir * 0.738, 0.727, z, 0.034, 1.531, 0.033);
        }

        box(metal, blue, dir * 0.446, 1.598, 0, 1.036, 0.068, 1.611, 0, 0, -dir * 0.436);
        box(metal, navy, dir * 0.744, 0.423, 0, 0.042, 0.034, 1.345);

        for (let k = 0; k < 6; k++) {
            box(metal, navy, dir * 0.73, 0.253, -0.568 + k * 0.221, 0.027, 0.41, 0.026);
        }
    }

    box(metal, blue, 0, 0.322, 0.44, 1.447, 0.066, 0.329);
};

export const buildMatrosovaPlayground = builder => {
    for (const [[x, z], build] of [
        [playTower, buildSlides],
        [swing, buildDoubleSwing],
        [playHut, buildBlueHut],
    ]) {
        builder.pose(x, builder.ground(x, z) - 0.023, z, 0, () => build(builder));
    }
};
