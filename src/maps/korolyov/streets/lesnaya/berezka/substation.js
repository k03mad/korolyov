import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';

const iron = 0x59_48_3f;
const brick = 0xbe_70_4b;
const mint = 0x91_c5_be;
const rust = 0x8e_38_30;
const sides = [-1, 1];

const buildTransformers = (builder, w) => {
    const {box, metal} = builder;
    box(builder.concrete, 0xa4_9a_86, 0, -0.196, 0.531, w + 0.279, 0.874, 1.173);

    for (const s of sides) {
        const x = s * 1.396;
        box(metal, iron, x, 1.436, 0.033, 2.382, 2.419, 0.121);
        box(metal, 0x96_4f_42, x, 2.81, 0.193, 2.319, 0.479, 0.111, 0, 0.718);

        for (const t of sides) {
            const u = x + t * 0.573;
            box(metal, rust, u, 1.432, 0.113, 1.129, 2.354, 0.104);
            box(metal, 0x9b_48_3e, u, 0.586, 0.263, 0.842, 0.592, 0.082, 0, 0.39);
            box(metal, iron, x + t * 0.123, 1.278, 0.206, 0.042, 0.298, 0.058);
        }
    }
};

export const buildLesnayaSubstation = (builder, b) => {
    const {box, metal, pose} = builder;
    const {l: w, w: d, height: h} = b;
    box(builder.brick, mint, 0, h * 0.5 - 0.295, 0, w, h + 0.512, d);
    box(metal, iron, 0, h + 0.033, 0, w + 0.198, 0.103, d + 0.133);

    for (const s of sides) {
        for (const isEnd of [true, false]) {
            const endAngle = s < 0 ? Math.PI : 0;
            const a = isEnd ? endAngle : s * Math.PI * 0.5;
            const span = isEnd ? w : d;

            pose(isEnd ? 0 : -w * 0.5 * s, 0, isEnd ? d * 0.5 * s : 0, a, () => {
                const wall = {tile: wallFinish.silicate, width: 0, w: span + 0.061, z: 0.032};
                buildElevation(builder, {...wall, base: -0.438, h: h - 0.113, color: mint});
                buildElevation(builder, {...wall, base: h - 0.551, h: 0.55, color: brick});
                box(builder.brick, mint, 0, h - 0.633, 0.036, span + 0.161, 0.088, 0.118);

                if (isEnd && s < 0) {
                    buildTransformers(builder, w);
                }

                if (!isEnd && s > 0) {
                    for (const x of [0.047, 2.364]) {
                        box(metal, iron, x, 1.19, 0.084, 1.061, 2.191, 0.131);
                        box(metal, 0x75_3a_34, x, 1.181, 0.153, 0.991, 2.116, 0.104);
                        box(metal, 0x83_40_35, x, 2.561, 0.193, 1.15, 0.403, 0.108, 0, 0.51);
                    }

                    box(metal, 0x79_39_33, -2.059, 0.837, 0.149, 1.383, 0.79, 0.078, 0, 0.243);
                }
            });
        }

        for (const t of sides) {
            const x = s * (w * 0.5 - 0.132),
                z = t * (d * 0.5 - 0.104);

            box(builder.brick, mint, x, 1.297, z, 0.348, 3.319, 0.324);
            box(builder.brick, brick, x, h - 0.263, z, 0.347, 0.66, 0.323);
            box(metal, iron, x, h + 0.126, z, 0.421, 0.084, 0.397);
        }
    }
};
