import {hotelYard, gardenLamps, pavilion, streetBins} from './vesta-plan.js';

const iron = 0x29_26_24;
const screen = 0x43_37_31;
const stone = 0xd0_d1_d4;
const plank = 0x93_51_32;
const trim = 0x6a_3a_21;
const roof = 0x88_41_32;
const {PI} = Math;

const buildScreen = (builder, i) => {
    const {box, metal, matte, ground, level} = builder;
    const [x, z] = hotelYard[i - 1];
    const [u, v] = hotelYard[i];
    const a = Math.atan2(v - z, u - x);
    const w = Math.hypot(u - x, v - z);
    const y = ground(x, z);
    const end = ground(u, v);
    const pitch = (end - y) / w;
    const gate = i === 2;
    const base = gate ? 0 : 0.389;
    const n = Math.max(1, Math.round(w / 2.663));
    const l = w / n;

    builder.pose((u + x) * 0.5, (y + end) * 0.5, (v + z) * 0.5, a, () => {
        if (!gate) {
            box(matte, stone, 0, 0.104, 0, w + 0.022, 0.571, 0.214, 0, 0, pitch);
        }

        for (let j = 0; j < n; j++) {
            const start = -w * 0.5 + j * l;
            const y0 = start * pitch;
            const mid = start + l * 0.5;
            const dy = mid * pitch;
            box(metal, iron, start, 1.019 + y0, 0, 0.122, 2.273, 0.139);

            box(
                metal,
                screen,
                mid,
                1.058 + base * 0.5 + dy,
                0,
                l - 0.081,
                2.109 - base,
                0.063,
                0,
                0,
                pitch,
            );

            for (const h of [base + 0.125, 1.921, 2.082]) {
                box(metal, iron, mid, h + dy, 0, l, 0.062, 0.105, 0, 0, pitch);
            }

            level(98);
            const m = Math.floor(l / 0.171);

            for (let k = 1; k < m; k++) {
                const t = start + (l * k) / m;
                box(metal, iron, t, 1.038 + base * 0.5 + t * pitch, 0, 0.041, 2.074 - base, 0.112);
            }

            if (!gate) {
                for (let k = 1; k < 5; k++) {
                    box(matte, 0x9b_9d_9f, start + k * l * 0.2, 0.184 + dy, 0, 0.012, 0.414, 0.216);
                }

                box(matte, 0xaf_b2_b4, mid, 0.206 + dy, 0, l, 0.02, 0.218, 0, 0, pitch);
            }

            level();
        }

        if (gate) {
            box(metal, 0xa0_8b_61, 0.798, 1.429, 0.088, 0.294, 0.203, 0.093);
            box(metal, 0x5d_53_4c, 0.809, 1.031, 0.109, 0.189, 0.334, 0.119);
            box(metal, 0xb7_b5_ae, 0.432, 1.128, 0.134, 0.173, 0.04, 0.108);
        }
    });
};

const buildGardenHouse = builder => {
    const {box, matte, metal, drum, rod, level} = builder;
    const step = PI / 4;
    drum(matte, trim, 0, 0.014, 0, 2.373, 0.351, 2.373, 8, step * 0.5);
    drum(matte, plank, 0, 0.206, 0, 2.38, 0.093, 2.38, 8, step * 0.5);
    drum(matte, roof, 0, 2.931, 0, 2.656, 1.132, 0.389, 8, step * 0.5);
    drum(matte, trim, 0, 2.379, 0, 2.663, 0.142, 2.66, 8, step * 0.5);
    drum(matte, plank, 0, 3.519, 0, 0.606, 0.239, 0.607, 8, step * 0.5);
    drum(matte, roof, 0, 3.782, 0, 0.724, 0.357, 0.031, 8, step * 0.5);
    builder.orb(metal, 0xd4_9d_61, 0, 4.027, 0, 0.106, 0.106, 0.106);
    drum(builder.lamp, builder.light(0xff_d8_98), 0, 2.244, 0, 0.154, 0.253);

    for (let i = 0; i < 8; i++) {
        const a = i * step;

        builder.pose(0, 0, 0, a, () => {
            drum(matte, trim, -0.882, 1.285, 2.115, 0.087, 2.291, 0.086, 8);

            for (const y of [0.404, 1.11, 1.332, 2.068]) {
                drum(matte, plank, -0.882, y, 2.115, 0.126, 0.159, 0.124, 8);
            }

            rod(metal, trim, [-1.014, 2.38, 2.456], [-0.153, 3.516, 0.371], 0.075);
            box(matte, trim, 0, 2.245, 2.111, 1.79, 0.139, 0.191);

            if (i === 2) {
                return;
            }

            box(matte, plank, 0, 0.656, 2.112, 1.736, 0.887, 0.082);
            box(matte, trim, 0, 1.11, 2.115, 1.774, 0.094, 0.185);
            box(matte, plank, 0, 0.553, 1.831, 1.47, 0.093, 0.436);
            level(116);

            for (const s of [-1, 1]) {
                rod(matte, trim, [s * 0.792, 1.961, 2.112], [s * 0.386, 2.196, 2.112], 0.073);

                for (const k of [-0.533, 0, 0.533]) {
                    rod(
                        matte,
                        trim,
                        [k - s * 0.261, 0.391, 2.181],
                        [k + s * 0.261, 1.031, 2.181],
                        0.044,
                    );
                }
            }

            level();
        });
    }
};

const buildStreetBin = (builder, x) => {
    const {metal, box} = builder;
    const y = builder.ground(x, 8.897);

    builder.pose(x, y, 8.897, 0, () => {
        box(metal, 0x28_5c_4d, 0, 0.657, 0, 1.339, 0.938, 0.923);
        box(metal, 0x3e_6e_56, 0, 1.159, 0.022, 1.446, 0.094, 0.988, 0, 0.066);

        for (const s of [-1, 1]) {
            box(metal, iron, s * 0.661, 0.779, 0.466, 0.041, 0.619, 0.052);
            box(metal, iron, s * 0.524, 0.117, 0.219, 0.146, 0.271, 0.153);
            box(metal, iron, s * 0.524, 0.117, -0.219, 0.146, 0.271, 0.153);
        }
    });
};

const buildHosta = (builder, x, z, seed) => {
    const {orb, matte, pose} = builder;
    const y = builder.ground(x, z);

    for (let i = 0; i < 7; i++) {
        const a = i * 2.399 + seed;
        const tilt = i < 4 ? 0.272 : 0.717;

        pose(
            x,
            y + 0.112,
            z,
            a,
            () => {
                orb(matte, 0xca_c5_55, 0, 0, 0.168, 0.119, 0.041, 0.231, 5);
                orb(matte, 0x93_a8_41, 0, 0.018, 0.147, 0.086, 0.039, 0.205, 5);
            },
            1,
            -tilt,
        );
    }
};

const buildFlowers = builder => {
    const {orb, matte, ground, rod} = builder;

    for (let i = 0; i < 9; i++) {
        buildHosta(builder, 15.433 + i * 0.386, -11.519 + i * 0.512, i);
        buildHosta(builder, 8.558 + 0.801 * i, -8.023 + 0.157 * Math.sin(i), i);
    }

    for (const [x, z] of [
        [15.524, -8.514],
        [17.844, -6.591],
        [18.505, -10.492],
        [18.364, 5.575],
        [10.113, -9.285],
    ]) {
        const y = ground(x, z);

        for (let i = 0; i < 5; i++) {
            const u = x + 0.242 * Math.cos(i * 2.399);
            const v = z + 0.218 * Math.sin(i * 2.399);
            const h = y + 0.753 + 0.145 * Math.cos(i);
            rod(matte, 0x42_58_33, [x, y, z], [u, h, v], 0.017);
            orb(matte, 0x4e_76_3f, u, h - 0.179, v, 0.135, 0.17, 0.135, 5);
            orb(matte, i % 2 ? 0xc2_3d_53 : 0xe8_90_85, u, h, v, 0.069, 0.058, 0.067, 6);
        }
    }

    orb(matte, 0x9a_7c_73, 15.761, ground(15.761, -7.159), -7.159, 0.421, 0.341, 0.362, 6);
};

export const buildVestaGarden = builder => {
    const {box, metal, level, ground} = builder;

    for (let i = 1; i < hotelYard.length; i++) {
        buildScreen(builder, i);
    }

    builder.pose(pavilion[0], ground(...pavilion), pavilion[1], 0, () => buildGardenHouse(builder));

    for (const x of streetBins) {
        buildStreetBin(builder, x);
    }

    level(175);

    for (const [x, z] of gardenLamps) {
        const y = ground(x, z);
        box(metal, iron, x, y + 0.289, z, 0.107, 0.641, 0.101);
        box(builder.lamp, builder.light(0xff_eb_cf), x, y + 0.722, z, 0.113, 0.242, 0.11);
    }

    level(65);
    buildFlowers(builder);
    level();
};
