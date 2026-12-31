import {wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

const ochre = 0xe6_b3_77;
const rust = 0xa7_4d_30;
const brown = 0x6e_3d_32;

const brickPattern = (builder, x, y, z, w, h) => {
    const {box, matte} = builder;
    const a = Math.atan2(h, w);
    const length = Math.hypot(w, h) * 0.492;

    for (const s of [-1, 1]) {
        for (const t of [-1, 1]) {
            box(
                matte,
                rust,
                x + s * w * 0.25,
                y + t * h * 0.25,
                z,
                length,
                0.119,
                0.061,
                0,
                0,
                -s * t * a,
            );
        }
    }
};

const endWall = (builder, w) => {
    const {matte, metal, box} = builder;
    box(matte, ochre, 0, 2.833, 1.914, w + 1.184, 6.826, 4.059);
    box(metal, brown, 0, 6.249, 1.925, w + 1.348, 0.147, 4.169);
    box(matte, brown, 0, 2.551, 3.985, 5.151, 5.339, 0.173);
    box(metal, 0xd7_d3_ca, 0, 2.263, 4.097, 4.424, 4.752, 0.069);
    builder.level(331);

    for (let i = 0; i < 3; i++) {
        for (const x of [-5.428, 0, 5.428]) {
            for (const f of [1, 0.72, 0.43, 0.126]) {
                brickPattern(builder, x, 8.094 + 3.174 * i, 0.148, 3.041 * f, 1.837 * f);

                if (i === 0 && x) {
                    brickPattern(builder, x, 3.472, 4.036, 3.041 * f, 1.837 * f);
                }
            }
        }
    }

    for (let i = -6; i <= 6; i++) {
        brickPattern(builder, i * 1.287, 5.784, 4.031, 0.914, 0.411);
    }

    builder.level(116);

    for (let i = 0; i < 11; i++) {
        box(metal, 0xae_ac_a7, 0, 0.172 + 0.418 * i, 4.138, 4.39, 0.036, 0.018);
    }

    builder.level();
};

export const buildTikhonravova27 = (builder, b) => {
    tracedWalls(builder, b, b.height, ochre, (i, w) => {
        if (i === 19) {
            endWall(builder, w);
            return;
        }

        const blank = w < 8.9 || i === 9;

        casements(builder, 0, 0.041, w, 5, {
            n: Math.max(1, Math.round(w / 2.117)),
            tint: ochre,
            tile: wallFinish.whiteBrick,
            width: blank ? 0 : 1.524,
            height: 1.573,
            base: 0.382,
            h: 3.021,
            cap: 0.452,
            pipe: w > 15,
            seed: 0.73,
        });
    });
};

export const buildTikhonravovaAnnex = (builder, b) => {
    const {box, metal, matte} = builder;
    const ivory = 0xd6_ce_bb;
    const slate = 0x65_77_8c;

    for (let i = 0; i < 4; i++) {
        builder.pose(0, 0, 0, i * Math.PI * 0.5, () => {
            const z = (i % 2 ? b.w : b.l) * 0.5;
            const width = i % 2 ? b.l : b.w;
            const n = Math.floor(width / 3.501);
            box(matte, ivory, 0, 3.977, z - 0.18, width, 9.183, 0.361);

            for (let j = 0; j < n; j++) {
                const x = ((j - (n - 1) * 0.5) * width) / n;
                box(matte, slate, x, 4.442, z + 0.044, 2.493, 5.571, 0.108);

                for (const y of [2.431, 6.426]) {
                    box(metal, ivory, x, y, z + 0.095, 2.49, 1.821, 0.119);
                    box(builder.glass, 0x47_5d_71, x, y, z + 0.185, 2.373, 1.634, 0.079);
                    box(metal, ivory, x, y, z + 0.244, 0.08, 1.734, 0.064);
                }
            }
        });
    }

    for (const s of [-1, 1]) {
        box(
            metal,
            0x97_41_39,
            0,
            9.409,
            b.l * 0.25 * s,
            b.w + 0.857,
            0.259,
            b.l * 0.5 + 0.649,
            0,
            s * 0.184,
        );
    }

    box(matte, ivory, 0, 8.921, 0, b.w, 0.943, b.l * 0.799);
    box(matte, ivory, 0, 9.674, 0, b.w, 0.751, b.l * 0.373);
};
