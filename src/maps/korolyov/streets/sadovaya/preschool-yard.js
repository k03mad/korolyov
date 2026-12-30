import {buildPlaygroundArbour, buildSpringRider} from '../50-letiya-vlksm/youth-playground.js';

import {
    sadovayaPreschoolWalls,
    sadovayaPreschoolShelters,
    sadovayaPreschoolToys,
} from './preschool-plan.js';

const {PI} = Math;

const iron = 0x5c_66_64,
    sill = 0xb3_a9_9a;

// cast concrete diamonds along the top of each garden wall
const panel = (builder, d, col, paint) => {
    const {box, concrete, matte} = builder;
    box(concrete, col, 0, 0.458, 0, d, 1.416, 0.153);
    box(concrete, col, -d * 0.5, 0.828, 0, 0.183, 2.267, 0.237);
    box(concrete, sill, 0, 1.171, 0, d, 0.137, 0.183);
    box(concrete, sill, 0, 1.844, 0, d, 0.144, 0.186);

    if (paint) {
        for (const s of [-1, 1]) {
            box(builder.plaster, 0xc9_a1_4d, 0, 0.93, s * 0.081, d * 0.607, 0.173, 0.02);
        }
    }

    const k = Math.round(d / 0.563);
    const step = (d - 0.073) / k;
    const dl = Math.hypot(step, 0.582);
    const a = Math.atan2(0.582, step);
    builder.level(186);

    for (const s of [-1, 1]) {
        for (let i = 0; i < k; i++) {
            box(concrete, col, (i + 0.5 - 0.5 * k) * step, 1.514, 0, dl, 0.107, 0.099, 0, 0, s * a);
        }
    }

    box(matte, 0xa1_98_8b, -d * 0.5, 1.985, 0, 0.247, 0.131, 0.296);
    box(concrete, 0x94_87_74, 0, 0.301, 0, d - 0.161, 0.146, 0.204);
    builder.level(479);
};

const lattice = (builder, [x, z, u, v]) => {
    const d = Math.hypot(u - x, v - z);
    const n = Math.max(1, Math.round(d / 2.888));
    const a = Math.atan2(v - z, u - x);
    const seed = Math.floor(d);

    for (let i = 0; i < n; i++) {
        const c = x + ((u - x) * (i + 0.5)) / n,
            s = z + ((v - z) * (i + 0.5)) / n;

        const gray = (i + seed) % 7 === 0 ? 0xcf_cb_c2 : 0xbd_b9_b2;

        builder.pose(c, builder.ground(c, s), s, a, () =>
            panel(builder, d / n, gray, (i + seed) % 6 === 1),
        );
    }
};

export const buildPreschoolPlayShelter = (builder, tint) => {
    const {box, metal, matte} = builder;
    box(builder.concrete, 0x92_92_92, 0, 0.088, 0, 7.212, 0.302, 4.132);
    box(builder.plaster, tint, 0, 1.38, -1.875, 7.031, 2.514, 0.116);

    for (let i = -1; i <= 1; i++) {
        box(metal, 0xf2_ee_e5, i * 3.514, 1.314, 1.857, 0.156, 2.856, 0.164);
        box(metal, tint, i * 3.514, 0.532, 1.857, 0.174, 1.067, 0.181);
        box(metal, iron, i * 3.514, 1.337, -1.863, 0.136, 2.963, 0.155);
    }

    for (const s of [-1, 1]) {
        box(matte, tint, s * 3.515, 0.956, 0, 0.105, 1.509, 3.911);

        for (let i = 0; i < 5; i++) {
            const colour = i % 2 ? tint : 0xe9_c7_55;
            box(metal, colour, s * (1.788 + i * 0.337), 0.569, 1.859, 0.309, 0.716, 0.11);
        }
    }

    const cover = metal;
    box(cover, tint, 0, 2.68, 0, 7.736, 0.214, 4.517, 0, -0.065);
    box(metal, 0xe9_cf_9d, 0, 2.797, 2.218, 7.742, 0.074, 0.044);
};

export const buildSadovayaPreschoolYard = builder => {
    builder.level(479);

    for (const side of sadovayaPreschoolWalls) {
        lattice(builder, side);
    }

    const {box, metal, level, ground} = builder;
    level(276);

    for (const [x, z, a, tint] of sadovayaPreschoolShelters) {
        builder.pose(x, ground(x, z), z, a, () => buildPreschoolPlayShelter(builder, tint));
    }

    level(222);

    for (const [i, [x, z, a]] of sadovayaPreschoolToys.entries()) {
        if (i === 0 || i === 3) {
            builder.pose(x, ground(x, z), z, a, () => buildPlaygroundArbour(builder), 0.93);
        } else {
            builder.pose(x, ground(x, z), z, a, () =>
                buildSpringRider(builder, 0.121 * Math.sin(i), i % 2),
            );
        }
    }

    // enamel number to the right of the gate
    const plate = builder.graphic('ясли', 388, 198, (ctx, w, h) => {
        ctx.fillStyle = '#135786';
        ctx.fillRect(0, 0, w, h);
        ctx.lineWidth = 4;
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#ffffff';
        ctx.strokeRect(7, 7, w - 14, h - 14);
        ctx.textAlign = 'center';
        ctx.font = '600 35px Arial';
        ctx.fillText('САДОВАЯ УЛИЦА', 194, 67);
        ctx.font = '900 96px Arial';
        ctx.fillText('5А', 194, 161);
    });

    const x = -5.443;
    const z = -59.717;
    const y = ground(x, z);
    box(metal, iron, x, y + 1.489, z - 0.228, 1.066, 0.548, 0.123, -0.02);
    builder.panel(plate, 0xff_ff_ff, x, y + 1.489, z - 0.296, 1.05, 0.531, PI - 0.02);
    level();
};
