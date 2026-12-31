import {buildCompactPanelBlock} from '../../../../city/architecture/apartments/compact-panel-block.js';
import {addNotices} from '../../../../city/architecture/apartments/fixtures.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';

import {gardenDoors, panelHouses} from './garden-plan.js';
import {buildRitm} from './ritm.js';
import {buildSquareShed} from './square-yard.js';

const chalk = 0xe7_de_d1;
const dark = 0x44_3b_39;
const rust = 0x97_43_32;

const paintFlowers = (builder, x) => {
    const image = builder.graphic(
        'komsomolskaya-9-flowers',
        922,
        307,
        (ctx, w, h) => {
            ctx.translate(0, h - 2);
            ctx.fillStyle = '#753c23';

            for (let i = 0; i < 24; i++) {
                const u = (w * i) / 24;
                ctx.beginPath();
                ctx.moveTo(u, 0);
                ctx.lineTo(u + 19, -34 - (i % 3));
                ctx.lineTo(u + 38, 0);
                ctx.fill();
            }

            for (const [u, size] of [
                [52, 55],
                [174, 67],
                [277, 89],
                [436, 208],
                [565, 62],
                [681, 52],
                [870, 184],
            ]) {
                ctx.lineCap = 'round';

                for (const s of [-1, 0, 1]) {
                    const a = u + s * 39;
                    const y = -size * (s === 0 ? 1 : 0.76) - 24;
                    ctx.strokeStyle = '#288761';
                    ctx.lineWidth = s === 0 ? 5 : 3;
                    ctx.beginPath();
                    ctx.moveTo(u, -5);
                    ctx.quadraticCurveTo(u + s * 16, y * 0.74, a, y);
                    ctx.stroke();
                    ctx.fillStyle = s === 0 ? '#208169' : '#47a475';
                    ctx.beginPath();
                    ctx.moveTo(u, -8);
                    ctx.quadraticCurveTo(u + s * 22, -size * 0.44, u + s * 49, -size * 0.49);
                    ctx.quadraticCurveTo(u + s * 26, -size * 0.156, u, -8);
                    ctx.fill();

                    for (let j = 0; j < (size > 120 ? 6 : 1); j++) {
                        ctx.fillStyle = j % 2 ? '#724d21' : '#432e22';
                        ctx.beginPath();
                        ctx.arc(a - s * j * 1.711 + (j % 2 ? 3 : -3), y + j * 9, 4, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            }

            for (let i = 0; i < 3; i++) {
                ctx.fillStyle = '#25895c';
                const y = -123 + i * 28;
                ctx.beginPath();
                ctx.moveTo(779, y);
                ctx.lineTo(733 - i * 6, y + 61);
                ctx.lineTo(779, y + 47);
                ctx.lineTo(825 + i * 6, y + 61);
                ctx.fill();
            }

            ctx.translate(443, -270);
            ctx.strokeStyle = '#935625';
            ctx.lineWidth = 3;

            for (let i = 0; i < 12; i++) {
                ctx.rotate(Math.PI / 6);
                ctx.beginPath();
                ctx.moveTo(0, 21);
                ctx.lineTo(0, 30);
                ctx.stroke();
            }

            ctx.fillStyle = '#f8cb57';
            ctx.beginPath();
            ctx.arc(0, 0, 19, 0, 2 * Math.PI);
            ctx.fill();
            ctx.fillStyle = '#483621';
            ctx.fillRect(-8, -9, 4, 6);
            ctx.fillRect(6, -8, 4, 6);
            ctx.beginPath();
            ctx.arc(0, 1, 11, 0.16, 2.94);
            ctx.stroke();
        },
        true,
    );

    builder.level(176);
    builder.panel(image, 0xff_ff_ff, x + 5.312, 1.936, 0.053, 6.311, 2.103);
    builder.level();
};

const buildGardenEntrances = (builder, b, house) => {
    const {box, metal, matte, level, rod} = builder;
    const high = b.id === 2580;

    for (const [index, [x, count, run]] of gardenDoors(house, b).entries()) {
        const flowers = b.id === 2579 && index === 2;
        const top = builder.ground(x, b.l * 0.5 + run) + count * 0.157;
        const red = high ? 0xb2_39_26 : rust;
        const enamel = high ? 0xad_33_20 : 0x81_3b_30;
        const paint = flowers ? 0x67_56_51 : enamel;
        const cap = high ? 2.459 : 2.891;
        buildStoop(builder, x, 0.017, 2.079, top, count, 0.157, 1.128, false);

        builder.pose(x, top, 0, 0, () => {
            box(matte, red, 0, cap * 0.486, 0.113, 2.159, cap + 0.112, 0.253);
            box(metal, dark, 0, 1.036, 0.281, 1.402, 2.152, 0.082);
            box(metal, paint, 0, 1.037, 0.333, 1.348, 2.074, 0.042);

            if (!flowers) {
                box(metal, 0x57_2c_26, -0.463, 1.023, 0.352, 0.013, 2.039, 0.021);
            }

            const transom = cap - 2.217;
            box(metal, chalk, 0, 2.122 + transom * 0.5, 0.271, 1.365, transom, 0.087);

            for (const s of [-1, 1]) {
                box(
                    metal,
                    0x4a_53_53,
                    s * 0.327,
                    2.124 + transom * 0.5,
                    0.324,
                    0.598,
                    transom - 0.083,
                    0.031,
                );

                box(matte, red, s * 0.91, cap * 0.447, 0.318, 0.293, cap * 1.123, 0.421);

                if (count > 1) {
                    const end = run - 0.133;
                    const lo = (1 - count) * 0.157;
                    box(matte, house.base, s * 0.96, -0.088, 0.623, 0.173, 0.703, 1.105);

                    rod(
                        matte,
                        house.base,
                        [s * 0.956, 0.091, 1.078],
                        [s * 0.956, lo + 0.032, end + 0.14],
                        0.17,
                        0.392,
                    );

                    if (count >= 4) {
                        for (const [z, y] of [
                            [0.93, 0],
                            [end, lo],
                        ]) {
                            box(metal, rust, s * 0.957, y + 0.454, z, 0.041, 0.927, 0.047);
                        }

                        rod(
                            metal,
                            rust,
                            [s * 0.957, 0.914, 0.436],
                            [s * 0.957, lo + 0.914, end],
                            0.052,
                        );
                    }
                }
            }

            box(builder.concrete, 0xa0_93_81, 0, cap + 0.011, 0.713, 2.531, 0.142, 1.481);
            box(metal, 0x64_58_4d, 0, cap + 0.106, 0.719, 2.632, 0.058, 1.592);

            if (high) {
                box(builder.corrugated, chalk, 0, cap + 0.245, 0.705, 2.68, 0.084, 1.645, 0, 0.257);
                box(metal, chalk, 0, cap + 0.028, 1.486, 2.684, 0.148, 0.093);
            }

            level(102);
            box(metal, 0x27_23_24, -0.392, 1.136, 0.406, 0.078, 0.247, 0.097);
            box(metal, chalk, -0.555, 1.498, 0.391, 0.162, 0.245, 0.051);
            box(metal, dark, -0.555, 1.494, 0.428, 0.109, 0.179, 0.033);
            box(builder.lamp, builder.light(0xff_e6_c6), -0.759, 2.088, 0.553, 0.163, 0.149, 0.153);

            builder.panel(
                addNotices(builder, index + b.id),
                0xff_ff_ff,
                0.932,
                1.382,
                0.536,
                0.251,
                0.223,
            );

            const gas = 0xc2_8b_34;
            box(metal, gas, -1.472, 2.13, 0.205, 0.037, 1.77, 0.043);
            box(metal, gas, -1.627, 1.265, 0.204, 0.342, 0.038, 0.049);
            box(metal, gas, -1.787, 1.567, 0.208, 0.039, 0.614, 0.044);
            level();
        });

        if (flowers) {
            paintFlowers(builder, x);
        }
    }
};

export const registerKomsomolskayaYards = block => {
    for (const house of panelHouses) {
        block(
            house.id,
            (builder, b) => {
                buildCompactPanelBlock(builder, b, house.tint, house.base, false, {
                    buildPorches: () => buildGardenEntrances(builder, b, house),
                    hasGrilles: (side, i) => (side === 1 ? (i + b.id) % 4 !== 2 : i % 3 === 1),
                    hasEndWindows: true,
                });
            },
            house.turn,
            982,
        );
    }

    block(2531, buildRitm);
    block(15_165, (builder, b) => buildSquareShed(builder, b, b.height), 0, 632);
};
