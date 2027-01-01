import {archCentre, fenceEnd, pierSpacing, pierWidth} from './gate-plan.js';

const sides = [-1, 1];
const limestone = 0xe7_c7_ac;
const stone = 0xd4_b1_92;
const russet = 0x8c_4c_32;
const zinc = 0x75_74_70;

const drawOpening = builder => {
    const {box, plaster, skin, metal} = builder;
    const span = pierSpacing + pierWidth * 0.5;
    const radius = pierSpacing - pierWidth * 0.5;
    const base = 2.024;
    const top = 3.296;

    const arc = Array.from({length: 21}, (_, i) => {
        const a = (Math.PI * i) / 20;
        return [radius * Math.cos(a), base + radius * Math.sin(a)];
    });

    for (const s of sides) {
        box(
            plaster,
            limestone,
            s * pierSpacing,
            (top - 0.416) * 0.5,
            0,
            pierWidth,
            top + 0.416,
            0.692,
        );

        box(plaster, stone, s * pierSpacing, base - 0.023, 0, pierWidth + 0.064, 0.103, 0.771);
        box(plaster, limestone, s * pierSpacing, base + 0.048, 0, pierWidth + 0.118, 0.053, 0.822);
        const face = s * 0.346;
        const edge = arc.map(([x, y]) => [x, y, face]);
        const parapet = arc.map(([x]) => [x, top, face]);
        skin(plaster, limestone, s > 0 ? [parapet, edge] : [edge, parapet]);
        box(plaster, stone, 0, 2.66, s * 0.359, 0.197, 0.318, 0.062);
        box(plaster, limestone, 0, 2.695, s * 0.396, 0.154, 0.211, 0.039);
        box(plaster, limestone, 0, 2.84, s * 0.384, 0.249, 0.072, 0.089);
    }

    skin(
        plaster,
        stone,
        arc.map(([x, y]) => [
            [x, y, -0.346],
            [x, y, 0.346],
        ]),
    );

    box(plaster, stone, 0, 3.209, 0, 2 * span + 0.111, 0.106, 0.793);
    box(plaster, limestone, 0, 3.272, 0, 2 * span + 0.212, 0.088, 0.881);
    box(metal, zinc, 0, 3.351, 0, 2 * span + 0.227, 0.098, 0.921);
};

export const buildMarksaArchways = builder => {
    const {box, plaster, concrete, metal} = builder;

    for (const dir of sides) {
        const y = builder.ground(dir * archCentre, 0);
        builder.pose(dir * archCentre, y, 0, 0, () => drawOpening(builder));
        const gap = archCentre + pierSpacing + pierWidth * 0.5;
        const x = dir * (gap + fenceEnd) * 0.5;
        const span = fenceEnd - gap;
        const post = dir * fenceEnd;
        box(concrete, 0x90_70_60, x, y - 0.029, 0, span, 0.748, 0.371);
        box(concrete, stone, x, y + 0.311, 0, span, 0.086, 0.416);
        box(plaster, stone, post, y + 0.884, 0, 0.549, 2.249, 0.539);
        box(plaster, limestone, post, y + 2.019, 0, 0.615, 0.108, 0.624);
        box(metal, zinc, post, y + 2.101, 0, 0.637, 0.067, 0.663);

        for (const h of [0.501, 1.487, 1.678]) {
            box(metal, russet, x, y + h, 0, span, 0.036, 0.048);
        }

        for (let i = 1; i < 34; i++) {
            const u = dir * (gap + (i * span) / 34);
            box(metal, russet, u, y + 1.062, 0, 0.026, 1.435, 0.031);

            if (i % 4 === 0) {
                box(metal, russet, u, y + 1.801, 0, 0.036, 0.174, 0.041);
            }
        }
    }
};
