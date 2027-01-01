import {buildConstructionFence} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {buildMetalGate} from '../../../streets/1-y-grazhdansky/shkolny-gates.js';

import {bendEdges, canopyLegs} from './school-bend-plan.js';

const {PI} = Math;
const iron = 0x42_46_4b;
const white = 0xee_ea_e0;

const buildPlate = (builder, number) => {
    const {graphic, panel, box, metal, level} = builder;

    const single = number === '17';
    const fraction = number === '17/3';

    level(116);

    const plaque = graphic(`shkolnaya-address-${number}`, 512, 256, ctx => {
        ctx.textAlign = 'center';
        ctx.fillStyle = '#f6f3eb';

        if (single) {
            ctx.beginPath();
            ctx.arc(256, 126, 116, 0, 2 * PI);
            ctx.fill();
            ctx.fillRect(56, 67, 400, 123);
            ctx.fillStyle = '#364e46';
            ctx.font = 'bold 54px serif';
            ctx.fillText('ШКОЛЬНАЯ', 256, 148, 377);
            ctx.font = 'bold 41px serif';
            ctx.fillText('17', 256, 221);
            ctx.fillText('ул.', 256, 65);
            return;
        }

        ctx.fillRect(0, 0, 512, 256);
        const background = fraction ? '#307bb0' : '#1e2d4c';
        ctx.fillStyle = background;
        ctx.fillRect(9, 8, 341, 240);

        if (!fraction) {
            ctx.fillRect(357, 8, 147, 240);
        }

        ctx.fillStyle = '#fcfbf2';
        ctx.font = 'bold 68px serif';
        ctx.fillText('Школьная', 179, 122, 316);
        ctx.font = 'bold 53px serif';
        ctx.fillText('улица', 179, 199);

        if (fraction) {
            ctx.fillStyle = background;
            ctx.font = '108px serif';
            ctx.fillText('17', 404, 104, 97);
            ctx.fillText('3', 470, 228);
            ctx.strokeStyle = background;
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.moveTo(383, 215);
            ctx.lineTo(487, 32);
            ctx.stroke();
        } else {
            ctx.font = 'bold 205px Arial';
            ctx.fillText('20', 430, 202, 135);
        }
    });

    plaque.alphaTest = 0.411;

    const height = fraction ? 0.266 : 0.227,
        width = fraction ? 0.584 : 0.527;

    panel(
        plaque,
        white,
        0,
        single ? 1.543 : 1.739,
        single ? 0.238 : 0.223,
        single ? 0.678 : width,
        single ? 0.349 : height,
    );

    if (!fraction) {
        const x = single ? -0.851 : 0,
            y = single ? 1.56 : 1.34;

        box(metal, single ? 0x5c_43_37 : 0x22_54_46, x, y, 0.177, 0.263, 0.421, 0.139);
        box(metal, 0xb6_a2_7c, x, y + 0.224, 0.198, 0.299, 0.053, 0.212, 0, 0.172);
        box(metal, 0x15_1d_27, x, y + 0.142, 0.253, 0.189, 0.026, 0.014);
        box(metal, 0xc3_ac_60, x, y + 0.041, 0.251, 0.079, 0.084, 0.013);
    }

    level();
};

const buildSchoolRails = (builder, points, h, tint) => {
    const {pose, box, level, ground, metal} = builder;

    for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1],
            [u, v] = points[i];

        const span = Math.hypot(u - x, v - z);

        const n = Math.ceil(span / 2.677),
            step = span / n;

        for (let j = 0; j < n; j++) {
            const t = (j + 0.5) / n;

            const a = x + (u - x) * t,
                b = z + (v - z) * t;

            pose(a, ground(a, b), b, Math.atan2(v - z, u - x), () => {
                box(metal, tint, -step * 0.5, h * 0.46, 0, 0.091, h + 0.281, 0.102);

                for (const y of [0.133, h - 0.31, h]) {
                    box(metal, tint, 0, y, 0, step, 0.041, 0.045);
                }

                level(155);

                for (let k = 1; k < 16; k++) {
                    const tall = k % 4 === 0;
                    const height = tall ? h - 0.073 : h - 0.423;

                    box(
                        metal,
                        tint,
                        (k / 16 - 0.5) * step,
                        height * 0.5 + 0.109,
                        0,
                        0.028,
                        height,
                        0.031,
                    );
                }

                level();
            });
        }
    }
};

const buildCanopy = builder => {
    const {box, metal, level, ground, pose} = builder;

    const cx = 452.852,
        cz = -16.783;

    const y = ground(cx, cz) + 3.001;

    for (const [x, z] of canopyLegs) {
        const low = ground(x, z) - 0.164;
        box(metal, iron, x, (low + y) * 0.5, z, 0.134, y - low, 0.124);
    }

    pose(cx, y, cz, -0.022, () => {
        box(metal, 0x73_7b_81, 0, 0.044, 0, 6.389, 0.11, 7.004, 0, 0.042);

        for (const s of [-1, 1]) {
            box(metal, iron, 0, -0.139, s * 3.411, 6.47, 0.412, 0.153);
            box(metal, iron, s * 3.134, -0.163, 0, 0.129, 0.538, 6.813);
        }

        level(161);

        for (let i = 0; i < 5; i++) {
            box(metal, 0x55_5e_66, 0, -0.333 + i * 0.082, 3.519, 6.428, 0.042, 0.062);
            box(metal, 0x45_51_58, 3.215, -0.33 + i * 0.103, 0, 0.035, 0.042, 6.981);
        }

        level();
    });
};

export const buildBendGates = builder => {
    const {box, metal, ground, level, pose} = builder;

    for (const [tint, high, points, gate] of bendEdges) {
        if (gate === 'bars') {
            buildSchoolRails(builder, points, high, tint);
            continue;
        }

        if (!gate) {
            buildConstructionFence(builder, points, {tint, high});
            continue;
        }

        const [[x, z], [u, v]] = points,
            w = Math.hypot(u - x, v - z);

        const a = Math.atan2(v - z, u - x),
            cx = (x + u) * 0.5,
            cz = (z + v) * 0.5;

        pose(cx, ground(cx, cz), cz, a, () => {
            if (gate === 'shutter') {
                box(metal, tint, 0, high * 0.469, 0.036, w, high * 1.099, 0.102);
                level(176);

                for (let i = 1; i < 16; i++) {
                    box(metal, 0x53_5e_6e, 0, i * 0.167, 0.094, w, 0.028, 0.034);
                }

                level();

                for (const s of [-1, 1]) {
                    box(
                        metal,
                        iron,
                        s * (w * 0.5 - 0.045),
                        high * 0.48,
                        0.111,
                        0.139,
                        high + 0.198,
                        0.148,
                    );
                }
            } else if (gate === '17/3' || gate === '20') {
                box(metal, tint, 0, high * 0.472, 0.013, w, high * 1.096, 0.125);
                buildPlate(builder, gate);
            } else {
                buildMetalGate(builder, w, high, tint, tint, gate !== 'gate');

                if (gate === '17') {
                    buildPlate(builder, gate);
                }

                if (gate === 'wicket' && x < 430) {
                    box(metal, 0x29_4b_8d, 1.289, 1.528, 0.121, 0.318, 0.402, 0.129);
                }
            }
        });
    }

    buildCanopy(builder);
};
