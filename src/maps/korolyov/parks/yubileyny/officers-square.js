import {random, TAU} from '../../../../core/planar.js';
import {buildMarbleLenin} from '../../landmarks/monuments/marble-statue.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {officersFountain, officersPots, officersStatue} from './officers-layout.js';

const stone = 0xb3_af_a6;

const statue = builder => {
    const {box, rod, matte, orb} = builder;
    box(matte, 0xb4_b0_a9, 0, 0.12, 0, 2.351, 0.586, 2.151);
    box(matte, 0xad_a9_a1, 0, 1.015, 0, 1.296, 1.334, 1.218);
    box(matte, 0xc0_ab_99, 0, 1.767, 0, 1.037, 0.232, 0.895);
    builder.pose(0, 1.883, 0, 0, () => buildMarbleLenin(builder, true), 1.797);
    builder.level(109);

    for (let i = 0; i < 9; i++) {
        const x = -0.205 + i * 0.076;
        rod(matte, 0x3c_56_27, [x - 0.221, 1.899, 0.353], [x, 1.924, 0.412], 0.014);

        orb(
            matte,
            i % 2 ? 0xd4_19_26 : 0xb5_12_24,
            x,
            1.965,
            0.414 + 0.036 * Math.sin(i),
            0.066,
            0.084,
            0.055,
            7,
        );
    }

    builder.level();
};

const carpet = builder => {
    const {box, matte, orb, ground, level} = builder;
    const rnd = random(140_519);

    for (let k = 0; k < 8; k++) {
        const z = -10.842 + 0.673 * k;
        const w = 4.929 + 0.128 * Math.min(k, 7 - k);
        const y = ground(0, z);
        box(matte, 0x70_5b_3d, 0, y + 0.024, z, w * 2, 0.148, 0.688);

        for (let j = 0; j < 20; j++) {
            const t = (j + 0.5) * 0.1 - 1;
            const x = t * w;
            const edge = k === 0 || k === 7 || j === 0 || j === 19;
            const red = Math.abs(Math.abs(t) - Math.abs(k - 3.5) * 0.252) < 0.132;

            let color = Math.abs(t) < 0.233 ? 0x9a_3a_42 : 0xdf_b2_2d;

            if (edge) {
                color = 0xe8_db_b8;
            } else if (red) {
                color = 0xe9_55_16;
            }

            box(matte, color, x, y + 0.136, z, w * 0.098, 0.083, 0.651);
            level(83);

            for (let i = 0; i < 3; i++) {
                orb(
                    matte,
                    i === 0 ? 0x7d_8c_39 : color,
                    x + rnd() * 0.32 - 0.16,
                    y + 0.186 + rnd() * 0.048,
                    z + 0.185 * i - 0.19,
                    0.103,
                    0.068,
                    0.105,
                    5,
                );
            }

            level();
        }
    }
};

const basin = builder => {
    const {box, granite, matte, metal, rod, drum, level} = builder;
    box(granite, 0x9c_90_7c, 0, -0.047, 0, 10.914, 0.244, 10.914);

    for (let i = 0; i < 4; i++) {
        builder.pose(0, 0, 0, i * Math.PI * 0.5, () => {
            box(granite, stone, 0, 0.216, 5.299, 10.897, 0.697, 0.306);
            box(matte, 0x94_b2_bf, 0, 0.328, 5.136, 10.291, 0.483, 0.028);
            box(granite, 0x71_75_68, 0, 0.58, 5.299, 10.978, 0.081, 0.382);
            level(115);

            for (let j = -10; j <= 10; j++) {
                box(matte, 0xe3_da_c7, 0.481 * j, 0.322, 5.115, 0.013, 0.462, 0.021);
            }

            level();
        });
    }

    drum(metal, 0x51_57_4c, 0, 0.184, 0, 0.405, 0.22, 0.331, 12);
    level(154);

    for (let i = 0; i < 12; i++) {
        const a = (i * TAU) / 12;

        const x = Math.cos(a),
            z = Math.sin(a);

        rod(metal, 0x65_64_54, [0.192 * x, 0.337, 0.192 * z], [0.712 * x, 0.114, 0.712 * z], 0.059);
        rod(metal, 0x60_60_55, [0.811 * x, 0.125, 0.811 * z], [5.067 * x, 0.125, 5.067 * z], 0.026);
    }

    for (let i = -4; i <= 4; i++) {
        box(matte, 0x76_6b_54, i * 1.173, 0.076, 0, 0.015, 0.008, 10.276);
        box(matte, 0x76_6b_54, 0, 0.076, i * 1.173, 10.276, 0.008, 0.015);
    }

    level();
    carpet(builder);

    for (const x of officersPots) {
        const z = -12.041;
        const y = builder.ground(x, z);

        drum(granite, stone, x, y + 0.194, z, 0.239, 0.489, 0.441, 12);
        drum(granite, 0xc5_be_ab, x, y + 0.438, z, 0.462, 0.122, 0.464, 12);
        builder.orb(matte, 0x66_7d_38, x, y + 0.489, z, 0.412, 0.114, 0.412, 8);
        level(97);

        for (let j = 0; j < 8; j++) {
            const a = (j * TAU) / 8;

            builder.orb(
                matte,
                j % 2 ? 0xc6_42_6f : 0xf9_e2_c6,
                x + Math.cos(a) * 0.22,
                y + 0.578,
                z + Math.sin(a) * 0.22,
                0.096,
                0.086,
                0.096,
                6,
            );
        }

        level();
    }
};

export const buildOfficersSquare = site => {
    const f = createSiteFrame(officersFountain.x, officersFountain.z);
    site(f, basin, 357, 24);
    site(createSiteFrame(...f.at(...officersStatue)), statue, 243, 6);
};
