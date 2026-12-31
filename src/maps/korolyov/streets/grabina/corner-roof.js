import {arch} from '../../../../city/architecture/vaulted-porch.js';

const iron = 0x74_70_68;
const tin = 0x9c_9b_94;
const cream = 0xe9_de_c8;

// the corner of each house has two attic windows, one on each slope
export const buildRoundDormer = (builder, x, height) => {
    const {box, plaster, metal, drum, pose} = builder;

    pose(x, height + 0.391, -1.204, 0, () => {
        box(plaster, cream, 0, 0.624, -0.893, 3.984, 1.323, 1.837);

        arch(builder, 0, 1.228, 0.073, 1.478, 0.108, {
            rise: 0.566,
            rim: cream,
            fill: cream,
            top: iron,
            width: 0.138,
        });

        arch(builder, 0, 1.228, -0.002, 1.478, 1.881, {
            rise: 0.566,
            rim: cream,
            fill: 0,
            top: iron,
            width: 0.138,
        });

        for (const s of [-1, 1]) {
            box(plaster, 0xc9_b7_98, s * 1.776, 1.219, -0.881, 0.697, 0.238, 2.073);
            box(metal, iron, s * 1.776, 1.372, -0.884, 0.829, 0.089, 2.12);
        }

        pose(
            0,
            0.953,
            0.034,
            0,
            () => {
                drum(plaster, 0xfb_f4_df, 0, 0.055, 0, 0.447, 0.156, 0.434, 24);
                drum(builder.matte, 0x3e_42_47, 0, 0.157, 0, 0.329, 0.065, 0.33, 24);
            },
            1,
            Math.PI * 0.5,
        );

        builder.level(175);

        for (let i = -2; i <= 2; i++) {
            box(
                metal,
                iron,
                0,
                0.953 + i * 0.108,
                0.243,
                Math.sqrt(0.103 - (i * 0.108) ** 2) * 2,
                0.029,
                0.062,
            );
        }

        builder.level();
    });
};

export const buildCornerRoof = (builder, building) => {
    const {metal, rod, box} = builder;
    const ring = building.loops[0];
    const y = building.height + 0.028;
    // index zero is the rearmost inside corner of the west wing
    const start = building.id === 2628 ? 0 : 1;

    const p = Array.from({length: 8}, (_, i) => {
        const j = ((i + start) % 8) * 2;
        return builder.f.local(ring[j] * 0.1, ring[j + 1] * 0.1);
    });

    const left = (p[7][0] + p[0][0]) * 0.5;
    const right = (p[3][0] + p[4][0]) * 0.5;
    const z = (p[1][1] + p[6][1]) * 0.5;
    const h = y + 2.408;
    const west = [left, h, p[0][1] + 6.869];
    const east = [right, h, p[3][1] + 6.969];
    const a = [left, h, z];
    const b = [right, h, z];
    const apex = [west, a, b, east, east, b, a, west];

    const eaves = p.map(([x, v], i) => [
        x + (i === 0 || i === 1 || i === 4 || i === 5 ? 0.606 : -0.606),
        y,
        v + (i === 5 || i === 6 ? 0.617 : -0.617),
    ]);

    for (let i = 0; i < 8; i++) {
        const j = (i + 1) % 8;

        builder.skin(metal, tin, [
            [eaves[j], eaves[i]],
            [apex[j], apex[i]],
        ]);

        rod(metal, iron, eaves[i], eaves[j], 0.135, 0.164);
        rod(metal, 0xb6_b4_ae, eaves[i], apex[i], 0.076, 0.106);

        if (apex[i] !== apex[j]) {
            rod(metal, iron, apex[i], apex[j], 0.124, 0.147);
        }
    }

    for (const [i, x] of [-25.161, -15.86, -9.434, -1.761, 5.723, 12.41, 23.01].entries()) {
        const v = z + (i % 2 ? 2.218 : -1.678);
        const top = h + (i % 3) * 0.147;
        box(builder.brick, 0xb9_a1_7f, x, top - 1.11, v, 0.617, 2.228, 0.983);
        box(builder.matte, 0x44_46_45, x, top + 0.086, v, 0.537, 0.171, 0.873);
        box(metal, iron, x, top + 0.202, v, 0.86, 0.11, 1.19);
    }
};
