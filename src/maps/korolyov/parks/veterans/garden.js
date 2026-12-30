import {clumps} from '../../../../city/vegetation/flower-beds.js';
import {random} from '../../../../core/planar.js';

import {veteransGardenFlowerRows, veteransGardenLampOffsets} from './grounds-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const concrete = 0xa7_9d_89;
const metal = 0x5d_5c_59;
const deep = 0x39_3e_3d;

const palette = (t, v) => {
    const u = Math.cos(t * 2 * PI);
    const d = v - 0.196 * u;

    if (Math.abs(d) < 0.259) {
        return 3;
    }

    if (Math.abs(d) < 0.592) {
        return 7;
    }

    if (Math.abs(d) < 0.808) {
        return u > 0 ? 6 : 1;
    }

    return 4;
};

const marigolds = builder =>
    builder.graphic('veterans-flower-rows', 1016, 286, (ctx, w, h) => {
        const rand = random(344_521);
        ctx.fillStyle = '#414526';
        ctx.fillRect(0, 0, w, h);

        const hues = [
            '#ede7d3',
            '#fffaed',
            '#827bbb',
            '#f6d641',
            '#dc6687',
            '#dd5817',
            '#992836',
            '#da6a13',
        ];

        for (let i = 0; i < 28_243; i++) {
            const x = rand() * w,
                y = rand() * h;

            const k = palette(x / w, (y * 2) / h - 1);
            const r = 1.5 + 4.064 * rand();

            if (i < 13_200) {
                ctx.fillStyle = i % 2 ? '#34451d' : '#63782e';
            } else {
                ctx.fillStyle = hues[k];
            }

            ctx.globalAlpha = 0.6 + 0.4 * rand();
            ctx.beginPath();
            ctx.arc(x, y, r, 0, 2 * PI);
            ctx.fill();

            if (i > 13_200) {
                ctx.fillStyle = i % 3 ? '#7b411a' : '#ffe796';
                ctx.fillRect(x - 1, y - 0.828, 2.1, 2.172);
            }
        }

        ctx.globalAlpha = 1;
    });

// drape each planting and its granite edging over the fall towards Tsiolkovskogo
const beds = builder => {
    const bloom = marigolds(builder);
    const plant = clumps(builder, 33_927);
    const rand = random(824_093);

    for (const [x, u] of veteransGardenFlowerRows) {
        for (const s of sides) {
            const curb = [];

            for (let j = 0; j <= 10; j++) {
                const a = x + ((u - x) * j) / 10,
                    v = s * 2.293;

                curb.push([a, builder.ground(a, v) + 0.048, v]);
            }

            builder.line(builder.concrete, concrete, curb, 0.122, 0.147);
            const a = s < 0 ? x : u;

            builder.box(
                builder.concrete,
                concrete,
                a,
                builder.ground(a, 0) + 0.044,
                0,
                0.138,
                0.169,
                4.629,
            );
        }

        const rows = Array.from({length: 9}, (_, j) => {
            const v = 2.255 - (j / 8) * 4.51;

            return Array.from({length: 31}, (_itemValue, i) => {
                const t = i / 30;
                const a = x + (u - x) * t;

                const rise =
                    0.113 + 0.174 * Math.sin((PI * j) / 8) ** 0.32 * Math.sin(PI * t) ** 0.3;

                return [a, builder.ground(a, v) + rise, v, t, j / 8];
            });
        });

        builder.skin(bloom, 0xff_ff_ff, rows);
        builder.level(105);

        for (let i = 0; i < 31; i++) {
            for (let j = 0; j < 7; j++) {
                const t = (i + 0.294 + 0.427 * rand()) / 31;

                const a = x + (u - x) * t,
                    z = -2.094 + j * 0.699 + 0.166 * (rand() - 0.5);

                const y = builder.ground(a, z) + 0.181 + 0.047 * rand();
                plant(a, y, z, 0.192 + 0.157 * rand(), palette(t, -z * 0.438), 0.737);
            }
        }

        builder.level();
    }
};

const bridge = builder => {
    const {box, metal: builderMetal} = builder;
    const a = Math.atan2(43.663 - 5.118, 24.291 - 5.119);

    const x = 19.077,
        z = 33.178;

    builder.pose(x, builder.ground(x, z), z, a, () => {
        box(builderMetal, deep, 0, 0.015, 0, 4.53, 0.157, 2.592);

        for (let i = 0; i < 16; i++) {
            box(builderMetal, 0x93_92_8c, (i - 7.5) * 0.274, 0.108, 0, 0.265, 0.059, 2.437);
        }

        for (const s of sides) {
            for (const v of [0.596, 1.027]) {
                box(builderMetal, 0x25_44_5c, 0, v, 1.219 * s, 4.362, 0.065, 0.066);
            }

            for (let k = -2; k <= 2; k++) {
                box(builderMetal, 0x2d_50_70, 1.077 * k, 0.552, 1.213 * s, 0.073, 0.984, 0.069);
            }

            box(
                builderMetal,
                0x7d_85_90,
                2.501 * s,
                0.035,
                0,
                0.642,
                0.073,
                2.46,
                0,
                0,
                -s * 0.162,
            );
        }
    });
};

const lamp = (builder, x, z) => {
    const {box, drum} = builder;
    const y = builder.ground(x, z);
    drum(builder.concrete, 0xa7_a8_a2, x, y + 2.748, z, 0.102, 5.848, 0.078, 8);
    drum(builder.metal, metal, x, y + 5.681, z, 0.173, 0.176, 0.208, 9);
    const s = z < 0 ? 1 : -1;

    builder.rod(
        builder.metal,
        metal,
        [x, y + 5.683, z],
        [x, y + 5.933, z + s * 1.082],
        0.071,
        0.068,
        7,
    );

    builder.orb(builder.metal, 0x8e_8d_85, x, y + 5.882, z + s * 1.154, 0.197, 0.119, 0.478, 8);

    builder.orb(
        builder.lamp,
        builder.light(0xff_ed_cd),
        x,
        y + 5.821,
        z + s * 1.158,
        0.156,
        0.095,
        0.395,
        8,
    );

    box(builder.metal, deep, x, y + 1.462, z + 0.093, 0.093, 0.233, 0.044);
};

export const buildVeteransGarden = builder => {
    beds(builder);
    bridge(builder);

    for (const [i, x] of veteransGardenLampOffsets.entries()) {
        lamp(builder, x, i % 2 ? 7.163 : -7.221);
    }
};
