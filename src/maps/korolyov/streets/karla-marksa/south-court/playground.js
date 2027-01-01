import {benches, bin} from './court-plan.js';

const {PI} = Math;
const post = 0x44_32_2c;
const rail = 0xb2_5b_35;
const deck = 0x69_55_49;
const point = (i, r, y) => [Math.cos((i * PI) / 4) * r, y, Math.sin((i * PI) / 4) * r];

const buildClearing = builder => {
    const rows = [];

    for (let i = 0; i <= 7; i++) {
        const row = [];
        const r = i / 7;

        for (let j = 0; j <= 32; j++) {
            const angle = j * (PI / 16);
            const reach = r * (1 + 0.078 * Math.cos(5 * angle) + 0.067 * Math.sin(7 * angle));
            const x = 0.864 + 7.343 * reach * Math.cos(angle);
            const z = 5.288 * reach * Math.sin(angle);
            row.push([x, builder.ground(x, z) + 0.027, z, x, z]);
        }

        rows.push(row);
    }

    builder.skin(builder.matte, 0x9d_8b_72, rows, true);
};

const buildRings = ({rod, metal, line}) => {
    for (const z of [-0.366, 0.366]) {
        rod(metal, post, [4.961, -0.23, z], [4.961, 2.447, z], 0.085);
        rod(metal, rail, [1.732, 2.079, z], [4.973, 2.079, z], 0.053);
        rod(metal, post, [1.747, 2.473, z], [1.747, -0.196, z], 0.087);
    }

    for (let n = 0; n < 6; n++) {
        const y = 0.245 + n * 0.302;
        rod(metal, rail, [4.961, y, -0.366], [4.961, y, 0.366], 0.041);
    }

    for (let j = 0; j < 4; j++) {
        const x = 2.114 + 0.782 * j;
        rod(metal, rail, [x, 2.081, -0.366], [x, 2.081, 0.366], 0.038);
        rod(metal, rail, [x, 2.081, 0], [x, 1.874, 0], 0.032);

        line(
            metal,
            rail,
            Array.from({length: 13}, (_, i) => [
                x + 0.167 * Math.sin((i * PI) / 6),
                1.859,
                0.167 * Math.cos((i * PI) / 6),
            ]),
            0.032,
            0.034,
            5,
        );
    }
};

// ступенчатые стальные помосты обходят открытый центр
const buildClimber = ({rod, metal, skin, level}) => {
    for (let i = 0; i < 8; i++) {
        const h = [0.526, 0.715, 0.89, 0.89, 0.72, 0.563, 0.371, 0.21][i];
        const panel = y => [point(i, 0.823, y), point(i + 1, 0.823, y)];
        const rim = y => [point(i, 1.923, y), point(i + 1, 1.923, y)];
        skin(metal, deck, [panel(h), rim(h)], true);
        skin(metal, post, [rim(h - 0.123), rim(h)], true);

        for (const r of [0.823, 1.923]) {
            const a = point(i, r, h + 0.914);
            const b = point(i + 1, r, h + 0.914);
            rod(metal, post, point(i, r, -0.236), point(i, r, 2.484), 0.089);

            if (r > 1 && i === 7) {
                continue;
            }

            rod(metal, rail, a, b, 0.051);
            level(137);
            const n = r > 1 ? 7 : 4;

            for (let j = 1; j < n; j++) {
                const x = a[0] + ((b[0] - a[0]) * j) / n;
                const z = a[2] + ((b[2] - a[2]) * j) / n;
                rod(metal, rail, [x, h, z], [x, h + 0.91, z], 0.025);
            }

            level();
        }
    }
};

const buildTwister = ({metal, rod, drum, line}) => {
    drum(metal, post, 0, 0.428, 0, 0.079, 1.182, 0.079, 8);

    for (const dir of [-1, 1]) {
        const x = dir * 0.431;
        drum(metal, rail, x, 0.168, 0, 0.25, 0.083, 0.249, 13);
        rod(metal, post, [0, 0.088, 0], [x, 0.088, 0], 0.079);
    }

    line(
        metal,
        rail,
        Array.from({length: 19}, (_, i) => [
            0.386 * Math.sin((i * PI) / 9),
            1.019,
            0.386 * Math.cos((i * PI) / 9),
        ]),
        0.053,
        0.053,
        6,
    );

    rod(metal, rail, [-0.384, 1.019, 0], [0.386, 1.019, 0], 0.047);
};

const buildBench = ({box, metal, matte, rod}) => {
    const green = 0x22_5f_46;

    for (const dir of [-1, 1]) {
        const x = dir * 0.846;

        for (const z of [-0.211, 0.216]) {
            rod(metal, post, [x, -0.157, z], [x, 0.472, z], 0.052);
        }

        rod(metal, post, [x, 0.461, 0.289], [x, 0.461, -0.239], 0.063);
        rod(metal, post, [x, 0.439, -0.193], [x, 0.921, -0.334], 0.056);
    }

    for (let i = 0; i < 4; i++) {
        box(matte, green, 0, 0.483, i * 0.135 - 0.163, 2.052, 0.066, 0.119);
    }

    for (let i = 0; i < 2; i++) {
        box(matte, green, 0, 0.715 + i * 0.169, -0.224 - i * 0.046, 2.052, 0.134, 0.063, 0, -0.288);
    }
};

export const buildGardenPlayground = builder => {
    buildClearing(builder);
    buildClimber(builder);
    buildRings(builder);

    for (const [x, z, a] of benches) {
        builder.pose(x, builder.ground(x, z), z, a, () => buildBench(builder));
    }

    const [x, z] = bin;
    const y = builder.ground(x, z);
    builder.drum(builder.metal, 0x24_58_3f, x, y + 0.46, z, 0.216, 0.646, 0.189, 12);
    builder.drum(builder.matte, 0x31_33_2b, x, y + 0.789, z, 0.197, 0.012, 0.196, 12);

    for (const dir of [-1, 1]) {
        builder.box(builder.metal, post, x + dir * 0.219, y + 0.416, z, 0.035, 0.988, 0.048);
    }

    builder.pose(-3.741, builder.ground(-3.741, -1.812), -1.812, 0, () => buildTwister(builder));
};
