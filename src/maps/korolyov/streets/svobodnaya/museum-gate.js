import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';

import {museumFence, wicketLeaves} from './museum-plan.js';

const mint = 0x3e_89_78;
const colors = [0x40_91_80, 0x40_84_73, 0x3c_81_70, 0x41_8b_78, 0x41_85_7e, 0x38_80_74, 0x50_96_84];

const pickets = (builder, w, h) => {
    const {box, matte, skin, level} = builder;
    const count = Math.round(w / 0.145);
    const step = w / count;
    box(matte, mint, 0, (h - 0.317) / 2, 0, w, h + 0.069, 0.049);

    for (const y of [0.425, 1.364]) {
        box(matte, 0x2d_6b_60, 0, y, -0.068, w, 0.085, 0.095);
    }

    level(112);

    for (let i = 0; i < count; i++) {
        const x = step * (i + 0.5) - w / 2;
        const tone = colors[i % colors.length];
        const high = h + ((i * 3) % 7) * 0.007;

        for (const s of [-1, 1]) {
            const z = s * 0.035;

            skin(
                matte,
                tone,
                [
                    [
                        [x - step * 0.49, -0.151, z],
                        [x - step * 0.49, high - 0.144, z],
                        [x, high, z],
                    ],
                    [
                        [x + step * 0.49, -0.151, z],
                        [x + step * 0.49, high - 0.144, z],
                        [x, high, z],
                    ],
                ],
                s > 0,
            );
        }
    }

    level();
};

const museumBoard = builder => {
    const {box, metal, graphic, panel} = builder;

    const title = graphic('durylin-museum-entrance', 448, 560, ctx => {
        ctx.fillStyle = '#d8cec0';
        ctx.fillRect(0, 0, 448, 560);
        ctx.strokeStyle = '#726455';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, 424, 536);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#5c4439';
        ctx.beginPath();
        ctx.moveTo(117, 131);
        ctx.lineTo(224, 51);
        ctx.lineTo(331, 131);
        ctx.lineTo(293, 123);
        ctx.lineTo(293, 184);
        ctx.lineTo(155, 184);
        ctx.lineTo(155, 123);
        ctx.fill();
        ctx.fillStyle = '#efe6d4';

        for (const x of [195, 251]) {
            ctx.fillRect(x - 14, 121, 28, 44);
        }

        ctx.fillStyle = '#4f372e';
        ctx.font = 'bold 26px Georgia';
        ctx.fillText('МЕМОРИАЛЬНЫЙ', 224, 256);
        ctx.font = 'bold 47px Georgia';
        ctx.fillText('ДОМ-МУЗЕЙ', 224, 321);
        ctx.font = 'bold 43px Georgia';
        ctx.fillText('С. Н. ДУРЫЛИНА', 224, 393, 382);
        ctx.fillRect(149, 432, 150, 3);
        ctx.font = '25px Georgia';
        ctx.fillText('БОЛШЕВО', 224, 486);
    });

    box(metal, 0x68_5e_4d, 0.629, 1.307, 0.071, 0.514, 0.637, 0.059);
    panel(title, 0xff_ff_ff, 0.629, 1.307, 0.104, 0.493, 0.615);
    box(metal, 0x2c_32_30, 0.216, 1.298, 0.087, 0.127, 0.287, 0.079);
    box(metal, 0x9b_a2_93, 0.217, 1.322, 0.129, 0.078, 0.045, 0.017);
    box(metal, 0xfc_ba_34, 1.208, 1.427, 0.059, 0.172, 0.222, 0.028);

    builder.pose(
        0.453,
        1.743,
        0.113,
        0,
        () => addAddressPlate(builder, 'ул. Свободная', '12', 0, 0),
        0.347,
    );
};

export const buildMuseumGate = builder => {
    const {level, box, matte, pose, ground} = builder;

    for (const segment of museumFence) {
        for (let i = 1; i < segment.length; i++) {
            const [x, z] = segment[i - 1];
            const [u, v] = segment[i];
            const a = Math.atan2(z - v, x - u);
            const d = Math.hypot(u - x, v - z);
            const n = Math.ceil(d / 2.935);
            const w = d / n;

            for (let j = 0; j < n; j++) {
                const t = (j + 0.5) / n;
                const px = x + (u - x) * t;
                const pz = z + (v - z) * t;

                pose(px, ground(px, pz), pz, a, () => {
                    if (i === 1) {
                        pickets(builder, w, 1.852);
                    } else {
                        box(matte, 0x38_72_58, 0, 0.792, 0, w + 0.023, 1.957, 0.079);
                    }

                    level(163);
                    box(matte, 0x2b_67_53, -w / 2, 0.862, -0.099, 0.101, 1.897, 0.119);
                    level();
                });
            }
        }
    }

    for (const [x, z, w, a] of wicketLeaves) {
        pose(x, ground(x, z), z, a, () => {
            pickets(builder, w, 1.797);

            builder.rod(
                matte,
                0x2b_67_53,
                [-w * 0.429, 0.427, -0.091],
                [w * 0.429, 1.34, -0.091],
                0.081,
            );
        });
    }

    pose(-24.473, ground(-24.473, 8.392), 8.392, 1.776, () => museumBoard(builder));
};
