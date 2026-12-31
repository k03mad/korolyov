import {arch} from '../../../../city/architecture/vaulted-porch.js';

import {
    buildValveDoor,
    buildValveWindow,
    buildValveRoof,
    buildValveWalls,
    buildScrollCapital,
    buildRoofLadder,
} from './valve-details.js';

const cream = 0xff_fa_eb;
const pink = 0xd5_86_76;
const plinth = 0x9a_4e_40;

const buildChannelBay = (builder, x, w) => {
    const {box, matte} = builder;
    box(matte, 0xf6_ed_e5, x, 4.522, 0.046, w, 7.435, 0.086);

    arch(builder, x, 8.231, 0.217, w * 0.5, 0.191, {
        width: 0.212,
        fill: 0xf6_ed_e5,
        rim: cream,
        top: 0,
    });

    for (const s of [-1, 1]) {
        box(matte, cream, x + s * (w * 0.5 + 0.105), 4.518, 0.117, 0.219, 7.458, 0.211);
    }

    box(matte, cream, x, 8.232, 0.101, w + 0.697, 0.213, 0.195);
    builder.pose(x, 0, 0.131, 0, () => buildValveWindow(builder, 0, 6.677, 0.765, 2.526, true));
};

export const buildYaroslavskoeValve = (builder, b) => {
    const {w, l, height} = b;
    const {box, level, matte, metal} = builder;
    box(matte, pink, 0, 5.664, 0, w, 11.551, l);
    box(matte, plinth, 0, -0.415, 0, w + 0.264, 2.481, l + 0.264);
    box(matte, cream, 0, 11.194, 0, w + 0.728, 0.174, l + 0.728);
    box(matte, 0xee_e4_d6, 0, 11.724, 0, w + 0.639, 0.992, l + 0.639);
    box(matte, cream, 0, 12.233, 0, w + 0.947, 0.135, l + 0.947);
    box(matte, cream, 0, 12.671, 0, w + 1.578, 0.292, l + 1.578);
    box(metal, 0x83_7c_72, 0, 12.829, 0, w + 1.649, 0.082, l + 1.649);
    buildValveRoof(builder, b, 0x52_4f_4d, 1.773);

    buildValveWalls(builder, b, (i, width) => {
        const pitch = width * 0.249;

        for (const x of [-pitch, 0, pitch]) {
            buildChannelBay(builder, x, pitch * 0.702);
        }

        for (const s of [-1, 1]) {
            for (const x of [pitch * 0.5, pitch * 1.5, width * 0.5 - 0.416]) {
                const u = s * x;
                box(matte, cream, u, 5.653, 0.108, 0.781, 10.43, 0.237);
                box(matte, cream, u, 1.033, 0.143, 0.879, 0.291, 0.315);
                buildScrollCapital(builder, u, 10.929, 0.152, 0.932);
            }
        }

        if (i % 2 === 0) {
            buildValveDoor(builder, 0, 0.179, 2.287, 3.389, 0x79_3b_2d);
        }

        if (i === 3) {
            buildRoofLadder(builder, -pitch * 0.593, height, 2.399, 1.063);
        }

        level(257);
        const count = Math.floor(width / 0.608);

        for (let j = 0; j <= count; j++) {
            box(matte, cream, width * (j / count - 0.5), 12.39, 0.517, 0.273, 0.284, 0.436);
        }

        level();
    });
};

// shuttered booth beside the old turnout at the end of Vodoprovodnaya
export const buildVodoprovodnayaPost = (builder, b) => {
    const {w, l} = b;
    const {metal, matte, level, box, concrete, skin} = builder;
    box(concrete, 0x93_91_8a, 0, -0.196, 0, w + 0.047, 0.836, l + 0.042);
    box(matte, 0xa8_60_49, 0, 0.679, 0, w, 1.017, l);
    box(metal, 0x43_3e_37, 0, 1.79, -0.063, w - 0.147, 1.272, l - 0.132);
    box(metal, 0x77_6b_59, 0, 1.202, 0.021, w + 0.188, 0.108, l + 0.21);
    box(concrete, 0xb7_af_9b, 0, 2.489, 0.489, w + 1.328, 0.196, l + 1.379);
    box(metal, 0x92_91_85, 0, 2.882, 0.484, w + 1.24, 0.694, l + 1.307);
    box(metal, 0x60_56_4a, 0, 3.257, 0.489, w + 1.367, 0.123, l + 1.411);

    buildValveWalls(builder, b, (i, width) => {
        const rear = i === 2;

        for (const s of [-1, 1]) {
            box(matte, 0xc0_bc_ae, s * width * 0.212, 0.711, 0.012, width * 0.343, 0.853, 0.051);
        }

        if (rear) {
            buildValveDoor(builder, 0, 0.124, 1.019, 2.142, 0x77_6c_61);
        } else {
            for (let j = -1; j < 2; j++) {
                const x = j * width * 0.303;

                box(
                    metal,
                    j === 1 ? 0x84_87_86 : 0xb6_b5_a7,
                    x,
                    1.789,
                    -0.036,
                    width * 0.297,
                    1.147,
                    0.052,
                );

                box(metal, 0x70_69_5c, x - width * 0.149, 1.762, 0.003, 0.026, 1.158, 0.032);
            }
        }

        level(117);

        for (let j = 0; j < 7; j++) {
            box(matte, 0x8b_56_47, 0, 0.248 + j * 0.142, 0.021, width, 0.014, 0.017);
        }

        level();
    });

    const deck = {w: w + 1.308, l: l + 1.371};

    builder.pose(0, 0, 0.487, 0, () =>
        buildValveWalls(builder, deck, (_, width) => {
            for (let j = 0; j < 6; j++) {
                box(metal, 0xab_ae_a9, 0, 2.614 + j * 0.111, 0, width, 0.074, 0.073);
            }
        }),
    );

    level(121);
    box(metal, 0x47_49_47, -0.524, 0.659, 0.998, 0.299, 0.187, 0.041);

    skin(matte, 0x49_3f_3c, [
        [
            [-1.064, 1.254, 0.995],
            [-0.456, 1.254, 0.995],
        ],
        [
            [-0.456, 1.689, 0.995],
            [-0.448, 1.689, 0.995],
        ],
    ]);

    level();
};
