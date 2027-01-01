import {buildGarageDoors} from '../../../../../city/architecture/garage-doors.js';

const steel = 0x87_95_a1;
const trim = 0x40_38_39;

export const buildVillaGarage = (builder, b) => {
    const {box, metal, concrete} = builder;
    const {w: d, l: w, height: h} = b;
    box(concrete, 0x64_63_5d, 0, -0.139, 0, w + 0.124, 0.439, d + 0.104);
    box(metal, steel, 0, h * 0.5, 0, w, h, d);
    box(metal, trim, 0, h + 0.016, 0, w + 0.165, 0.133, d + 0.171);
    box(metal, 0x68_67_6a, 0, h + 0.112, 0, w + 0.076, 0.247, d + 0.096, 0, -0.024);

    builder.pose(0, builder.ground(0, d * 0.5) + 0.013, d * 0.5, 0, () => {
        buildGarageDoors(builder, w - 0.23, h - 0.131, steel, 1);
    });

    for (const s of [-1, 1]) {
        for (const z of [-d * 0.5, d * 0.5]) {
            box(metal, trim, w * 0.5 * s, h * 0.5, z, 0.091, h, 0.108);
        }
    }

    builder.level(168);

    for (let i = 0; i < 18; i++) {
        const x = (i - 8.5) * 0.178;
        box(metal, 0x69_79_84, x, h * 0.489, d * 0.5 + 0.144, 0.049, h - 0.177, 0.034);
    }

    for (const s of [-1, 1]) {
        for (let i = 0; i < 34; i++) {
            box(
                metal,
                0x74_80_87,
                w * 0.5 * s,
                h * 0.5,
                (i - 16.5) * 0.179,
                0.053,
                h - 0.077,
                0.054,
            );
        }
    }

    builder.level();
};
