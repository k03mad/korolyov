import {clumps} from '../../../../city/vegetation/flower-beds.js';
import {random} from '../../../../core/planar.js';

const {PI, sin, cos} = Math;
const brass = 0xc3_9d_48;
const ivory = 0xff_ff_ff;

const hue = (t, v, tail) => {
    const stripe = Math.abs(v + 0.21 * sin(t * 11.6));

    if (tail) {
        if (stripe > 0.77 || (stripe > 0.264 && stripe < 0.4)) {
            return 0;
        }

        return stripe > 0.44 ? 6 : 5;
    }

    if (t > 0.79 + 0.092 * sin(v * 5.2)) {
        return 0;
    }

    if (stripe < 0.255) {
        return 4;
    }

    return stripe < 0.64 ? 6 : 5;
};

const blooms = (builder, tail) =>
    builder.graphic(tail ? 'bolshevo-peacock' : 'bolshevo-turn', 864, 260, (ctx, w, h) => {
        const rand = random(389_724);

        const colors = [
            '#fff8e6',
            '#d2dfb6',
            '#ec9da4',
            '#b12532',
            '#e36490',
            '#d93719',
            '#921531',
        ];

        ctx.fillStyle = '#59452d';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 22_743; i++) {
            const x = rand() * w,
                y = rand() * h;

            const k = hue(x / w, 1 - (2 * y) / h, tail);
            const leaf = i % 2 ? '#3f511b' : '#6a7a29';
            ctx.fillStyle = i < 12_000 ? leaf : colors[k];
            ctx.globalAlpha = 0.6 + 0.4 * rand();
            ctx.beginPath();
            ctx.arc(x, y, 1.3 + 4.411 * rand(), 0, 2 * PI);
            ctx.fill();

            if (i >= 12_000) {
                ctx.fillStyle = i % 3 ? '#7b3821' : '#ffd593';
                ctx.fillRect(x - 1, y - 0.82, 2.1, 2.1);
            }
        }

        ctx.globalAlpha = 1;
    });

// follow the kerb in plan and the slope of the lawn in elevation
const flowerRibbon = (builder, point, tail = false) => {
    const {ground, skin, level} = builder;

    const plot = (t, v) => {
        const [x, z, rise = 0] = point(t, v);
        const arch = Math.max(0, (1 - v * v) * sin(t * PI));
        return [x, ground(x, z) + 0.079 + rise + 0.152 * arch ** 0.38, z, t, 0.5 + v * 0.5];
    };

    const rows = Array.from({length: 11}, (_, i) =>
        Array.from({length: 33}, (_item, k) => plot(k / 32, i * 0.2 - 1)),
    );

    skin(blooms(builder, tail), ivory, rows, true);
    level(146);

    for (const rim of [rows[0], rows.at(-1)]) {
        builder.line(
            builder.matte,
            0x68_56_3c,
            rim.map(([x, y, z]) => [x, y - 0.076, z]),
            0.075,
            0.162,
        );
    }

    const plant = clumps(builder, 51_500);
    const rand = random(587_214);
    level(89);

    for (let i = 0; i < 50; i++) {
        for (let j = 0; j < 7; j++) {
            const t = (i + rand()) / 50,
                v = (j + rand() - 0.5) * 0.274 - 0.83;

            const [x, y, z] = plot(t, v);
            plant(x, y - 0.064, z, 0.104 + 0.107 * rand(), hue(t, v, tail), 0.28 + 0.168 * rand());
        }
    }

    level();
};

export const buildTurnBeds = builder => {
    const road = builder.data.plan.roads[2147];

    for (const [a, b, side] of [
        [43.677, 64.021, -1],
        [51.621, 77.416, 1],
    ]) {
        flowerRibbon(builder, (t, v) => {
            const width = sin(t * PI) ** 0.56 * (side < 0 ? 2.191 : 2.375);
            const q = road.at(a + (b - a) * t, side * (3.042 + width) + width * v);
            return [q.x - builder.f.x, q.z - builder.f.z];
        });
    }
};

export const buildSlipLaneBed = builder => {
    flowerRibbon(builder, (t, v) => {
        const w = 2.052 * sin(t * PI) ** 0.6;
        return [7.71 - 13.265 * t, 0.817 * sin(1.37 * PI * t) - w * v];
    });
};

const crest = builder => {
    const {metal, rod, line} = builder;

    for (const side of [-1, 1]) {
        for (let j = 0; j < 3; j++) {
            const y = 2.166 + 0.14 * j;
            const z = -0.714 - 0.149 * j;
            const spiral = [];

            for (let k = 0; k <= 18; k++) {
                const t = k / 18;

                const a = PI * (0.51 - 2.55 * t),
                    r = 0.119 - 0.103 * t;

                spiral.push([side * (0.053 + 0.066 * j), y + cos(a) * r, z + sin(a) * r]);
            }

            rod(metal, brass, [0, 2.126, 0.118], spiral[0], 0.021);
            line(metal, brass, spiral, 0.016);
        }
    }
};

export const buildPeacock = builder => {
    const {matte, metal, orb, rod, level} = builder;

    flowerRibbon(
        builder,
        (t, v) => {
            const w = (0.351 + 1.903 * sin(t * PI * 0.734)) * sin(t * PI) ** 0.28;

            return [
                0.867 * sin(t * PI * 2.17) + w * v,
                -0.337 - t * 12.98,
                (0.342 * sin(t * PI) ** 2 + 0.267 * (1 - t)) * (1 - v * v),
            ];
        },
        true,
    );

    const leaf = builder.graphic('bolshevo-topiary', 312, 171, (ctx, w, h) => {
        const rand = random(648_727);
        ctx.fillStyle = '#45532b';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 6350; i++) {
            ctx.fillStyle = ['#697b30', '#769230', '#485927', '#c9c659', '#f4e3b8', '#324822'][
                i % 6
            ];

            ctx.beginPath();
            ctx.arc(rand() * w, rand() * h, 1.3 + rand() * 2.9, 0, 2 * PI);
            ctx.fill();
        }
    });

    orb(leaf, ivory, 0, 0.137, -0.349, 1.484, 0.236, 1.725);
    orb(blooms(builder, true), 0xef_b6_95, 0, 0.592, -0.434, 1.051, 0.647, 1.367);
    orb(leaf, ivory, 0, 1.13, 0.297, 0.563, 0.459, 0.535);
    orb(leaf, ivory, 0, 1.558, 0.113, 0.265, 0.519, 0.313);
    orb(leaf, 0xeb_d1_a9, 0, 1.962, 0.224, 0.254, 0.251, 0.341);
    rod(metal, brass, [0, 1.938, 0.454], [0, 1.825, 0.821], 0.094, 0.071, 7);
    level(148);
    crest(builder);

    for (const s of [-1, 1]) {
        orb(matte, 0x2e_21_18, 0.223 * s, 1.996, 0.346, 0.058, 0.068, 0.071, 8);
        orb(matte, ivory, 0.259 * s, 2.024, 0.36, 0.025, 0.028, 0.029, 6);
    }

    const plant = clumps(builder, 832_761);
    const rand = random(798_234);
    level(86);

    for (let k = 0; k < 256; k++) {
        const a = k * 2.4;
        const t = rand();
        const r = Math.sqrt(1 - t * t);

        plant(
            1.034 * r * cos(a),
            0.515 + 0.633 * t,
            -0.434 + 1.366 * r * sin(a),
            0.148,
            k % 11 ? 6 : 5,
            0.289,
        );

        if (k < 94) {
            plant(
                0.259 * cos(a),
                1.23 + t * 0.56,
                0.155 + 0.306 * sin(a),
                0.179,
                k % 3 ? 0 : 1,
                0.24,
            );
        }
    }

    level();
};
