const wood = 0xb7_76_3a;
const white = 0xe0_dc_c6;
const iron = 0x40_4a_52;
const red = 0xcc_44_28;
const sunny = 0xe4_a9_3d;
const green = 0x34_8a_64;
const sides = [-1, 1];

// an open half pipe winds clockwise around the centre post and flattens at the exit
export const buildSpiralSlide = (builder, paint) => {
    const {skin, metal, matte, drum} = builder;
    const axis = 1.919;
    const radius = 0.946;
    const n = 39;
    const rows = [];
    const turn = Math.PI * 1.713;

    for (let i = 0; i <= n; i++) {
        const t = i / n;
        const a = t * turn;
        const u = Math.sin(a);
        const v = Math.cos(a);
        const h = 1.992 - 1.833 * (t - 0.09 * Math.sin(t * 2 * Math.PI));
        const row = [];

        for (let j = 0; j <= 12; j++) {
            const angle = (j / 12 - 0.5) * Math.PI;
            const r = radius + 0.367 * Math.sin(angle);
            const lip = 0.334 * (1 - Math.cos(angle)) * (1 - 0.726 * t ** 8);
            row.push([axis + u * r, h + lip, 0.958 - v * r, t * 6, angle]);
        }

        rows.push(row);

        if (i > 0) {
            for (const j of [0, 12]) {
                builder.rod(matte, paint, rows[i - 1][j].slice(0, 3), row[j].slice(0, 3), 0.052);
            }
        }
    }

    skin(matte, paint, rows);

    skin(
        matte,
        paint,
        rows.map(row => row.toReversed()),
    );

    drum(metal, paint, axis, 1.151, 0.958, 0.097, 2.559, 0.093, 10);
};

export const buildStraightSlide = (builder, paint) => {
    const {box, metal, rod} = builder;

    const track = [
        [-0.669, 1.274],
        [-0.902, 1.261],
        [-1.284, 1.05],
        [-2.58, 0.273],
        [-2.869, 0.194],
        [-3.276, 0.185],
    ];

    for (let i = 1; i < track.length; i++) {
        const [u, h] = track[i - 1],
            [x, y] = track[i];

        const rise = h - y;
        const span = u - x;
        const angle = Math.atan2(rise, span);

        box(
            metal,
            paint,
            (x + u) * 0.5,
            (h + y) * 0.5,
            -1.088,
            Math.hypot(span, rise) + 0.029,
            0.079,
            0.747,
            0,
            0,
            angle,
        );

        for (const s of sides) {
            const z = -1.088 + s * 0.371;
            rod(metal, paint, [x, y + 0.103, z], [u, h + 0.103, z], 0.062, 0.203);
        }
    }
};

export const buildSlideTower = builder => {
    const {box, metal, matte, rod} = builder;
    const paint = 0xdf_61_22;
    const cap = 0x39_9a_80;
    const lower = 0x89_47_95;

    for (const s of sides) {
        for (const [z, y] of [
            [-1.687, 2.151],
            [-0.478, 3.789],
            [0.751, 3.811],
        ]) {
            box(metal, iron, s * 0.596, y * 0.5 - 0.113, z, 0.095, y + 0.223, 0.095);
        }

        box(matte, cap, s * 0.431, 3.885, 0.138, 1.033, 0.102, 1.997, 0, 0, -s * 0.535);
        box(matte, paint, s * 0.597, 2.449, 0.126, 0.076, 0.889, 1.168);
        box(matte, sunny, s * 0.513, 2.374, 0.121, 0.063, 0.627, 1.118);
        box(metal, white, 0, 2.858, 0.738 * s + 0.131, 1.248, 0.081, 0.084);

        if (s < 0) {
            continue;
        }

        box(metal, iron, 0, 2.086, -1.68, 1.27, 0.077, 0.081);

        for (let i = 0; i < 6; i++) {
            box(metal, white, (i - 2.5) * 0.196, 1.671, -1.681, 0.052, 0.817, 0.043);
        }

        rod(metal, red, [s * 0.431, 1.984, 0.761], [s * 0.431, 0.53, 2.936], 0.067);
        rod(metal, iron, [s * 0.441, 1.842, 0.734], [s * 0.441, 0.014, 2.857], 0.099);
    }

    box(matte, wood, 0, 1.224, -1.084, 1.227, 0.114, 1.232);
    box(matte, wood, 0, 1.916, 0.13, 1.237, 0.145, 1.225);

    for (let i = 0; i < 9; i++) {
        box(matte, wood, 0, 1.741 - i * 0.202, 0.87 + i * 0.233, 0.847, 0.096, 0.265);
    }

    for (let i = 0; i < 3; i++) {
        box(metal, red, 0, 1.357 + i * 0.24, -0.524, 1.108, 0.065, 0.075);
    }

    // the bridge from the top landing to the spiral
    box(matte, paint, 1.223, 1.935, 0.019, 1.301, 0.092, 0.784);

    for (const s of sides) {
        box(matte, paint, 1.357, 2.231, s * 0.366 + 0.022, 1.512, 0.548, 0.068);
    }

    buildSpiralSlide(builder, paint);
    buildStraightSlide(builder, lower);
};

export const buildSeesaw = builder => {
    const {box, metal, matte} = builder;
    box(metal, sunny, 0, 0.307, 0, 0.428, 0.871, 0.31);
    box(matte, wood, 0, 0.648, 0, 3.224, 0.136, 0.208, 0, 0, 0.122);

    for (const s of sides) {
        const y = 0.781 + 0.16 * s;
        box(matte, red, 1.319 * s, y, 0, 0.528, 0.115, 0.413);
        box(metal, iron, 0.932 * s, y + 0.178, 0, 0.087, 0.475, 0.086);
        box(metal, iron, 0.932 * s, y + 0.431, 0, 0.084, 0.084, 0.497);
    }
};

export const buildRoundabout = (builder, rail = green, floor = green) => {
    const {drum, rod, metal} = builder;
    drum(metal, floor, 0, 0.216, 0, 0.932, 0.129, 0.932, 16);
    drum(metal, iron, 0, 0.38, 0, 0.098, 1.075, 0.085, 9);

    for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8;
        const b = ((i + 1) * Math.PI) / 8;

        const x = 0.812 * Math.cos(a),
            z = 0.812 * Math.sin(a);

        if (i % 4 !== 3) {
            rod(
                metal,
                rail,
                [x, 0.878, z],
                [0.812 * Math.cos(b), 0.878, 0.812 * Math.sin(b)],
                0.06,
            );
        }

        if (i % 4 === 0 || i % 4 === 3) {
            rod(metal, rail, [x, 0.233, z], [x, 0.886, z], 0.058);
        }
    }
};

const lavender = 0xbd_a4_c3;
const orange = 0xd8_7b_51;

const buildCanopy = (builder, z, base, roof, trim) => {
    const {box, metal, matte} = builder;

    for (const s of sides) {
        for (const t of sides) {
            box(
                metal,
                iron,
                s * 0.6,
                base * 0.5 + 0.518,
                z + t * 0.623,
                0.087,
                base + 2.251,
                0.089,
            );
        }

        box(matte, roof, s * 0.717, base + 1.754, z, 0.496, 0.071, 1.854, 0, 0, -s * 0.594);
        box(matte, roof, s * 0.265, base + 1.959, z, 0.544, 0.073, 1.854, 0, 0, -s * 0.239);
        box(matte, trim, 0, base + 1.761, z + s * 0.878, 1.582, 0.257, 0.089);
    }

    box(matte, iron, 0, base - 0.058, z, 1.344, 0.118, 1.377);
};

const buildWeatherGame = builder => {
    const {matte, metal, box} = builder;

    const weather = builder.graphic('sadovaya-weather', 512, 419, (ctx, w, h) => {
        ctx.fillStyle = '#ffcb84';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#773f3d';
        ctx.font = 'bold 44px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Погода сегодня', w / 2, 69, w - 24);

        for (let i = 0; i < 6; i++) {
            const angle = (i * Math.PI) / 3;
            ctx.fillStyle = i % 3 === 0 ? '#ffe451' : '#687994';
            const x = 191 + Math.cos(angle) * 126;
            const y = 246 + Math.sin(angle) * 109;

            for (let j = 0; j < 3; j++) {
                ctx.beginPath();

                ctx.arc(
                    x + (j - 1) * 15,
                    y + Math.abs(j - 1) * 7,
                    j === 1 ? 22 : 14,
                    0,
                    Math.PI * 2,
                );

                ctx.fill();
            }
        }

        ctx.fillStyle = '#343d47';
        ctx.beginPath();
        ctx.arc(191, 245, 65, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffdf99';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(194, 248);
        ctx.lineTo(228, 212);
        ctx.stroke();
        ctx.fillStyle = '#f05535';
        ctx.fillRect(409, 209, 21, 131);
        ctx.strokeStyle = '#45423a';
        ctx.strokeRect(408, 114, 23, 226);
    });

    box(matte, orange, 0, 0.669, 0, 1.209, 1.062, 0.061);

    for (const s of sides) {
        box(metal, iron, s * 0.657, 0.469, 0, 0.084, 1.556, 0.083);
    }

    builder.panel(weather, 0xff_ff_ff, 0, 0.677, 0.041, 1.192, 1.035);
};

export const buildTwinSlides = (
    builder,
    {
        roof = lavender,
        trim = orange,
        left = 0x68_8a_b3,
        right = 0x69_a3_c4,
        hasWeatherGame = true,
    } = {},
) => {
    const {box, metal, matte, rod, pose} = builder;
    buildCanopy(builder, -1.088, 1.274, roof, trim);
    buildCanopy(builder, 1.781, 1.991, roof, trim);
    buildStraightSlide(builder, left);
    pose(0, 0, -2.176, Math.PI, () => buildStraightSlide(builder, right));
    pose(0, 0, 1.721, 0, () => buildSpiralSlide(builder, red));

    if (hasWeatherGame) {
        pose(0.612, 0, -2.454, -Math.PI * 0.5, () => buildWeatherGame(builder));
    }

    box(matte, red, 1.283, 1.928, 1.719, 1.343, 0.134, 0.746);

    for (const s of sides) {
        box(metal, white, 0, 2.961, 1.781 + s * 0.608, 1.222, 0.051, 0.069);
        box(matte, trim, s * 0.599, 1.648, -1.67, 0.143, 1.163, 0.152);
        box(matte, red, 1.243, 2.234, 1.719 + s * 0.368, 1.325, 0.557, 0.075);

        for (let i = 0; i < 8; i++) {
            box(metal, white, (i - 3.5) * 0.147, 2.452, 1.781 + s * 0.608, 0.034, 1.019, 0.033);
        }

        rod(metal, iron, [s * 0.489, 1.332, -0.461], [s * 0.489, 2.06, 1.165], 0.112);
        rod(metal, white, [s * 0.489, 2.161, -0.461], [s * 0.489, 2.942, 1.165], 0.046);
    }

    for (let i = 0; i < 5; i++) {
        box(matte, iron, 0, 1.364 + i * 0.142, -0.313 + i * 0.325, 1.032, 0.092, 0.333);

        for (const s of sides) {
            box(
                metal,
                white,
                s * 0.502,
                1.827 + i * 0.157,
                -0.314 + i * 0.327,
                0.043,
                0.951,
                0.049,
            );
        }

        const z = -0.433 + i * 0.372;
        const y = 0.251 + i * 0.247;
        rod(metal, iron, [0.624, 0.081, z], [0.624, 1.306, z], 0.031);
        rod(metal, iron, [0.624, y, -0.476], [0.624, y, 1.155], 0.03);
    }
};

export const buildPairedSwings = (builder, north) => {
    const {rod, box, metal, matte} = builder;

    for (const s of sides) {
        for (const t of sides) {
            rod(
                matte,
                north ? wood : 0x37_5c_9a,
                [s * 1.798, -0.139, t * 0.887],
                [s * 1.798, 2.551, 0],
                north ? 0.158 : 0.083,
            );
        }

        if (north) {
            box(matte, 0xca_83_78, s * 1.881, 2.387, 0, 0.102, 0.526, 0.504);
        }

        for (const t of sides) {
            rod(
                metal,
                iron,
                [s * 0.89 + t * 0.247, 2.463, 0],
                [s * 0.89 + t * 0.206, 0.476, 0],
                0.024,
            );
        }

        box(matte, s < 0 ? 0x35_6c_a1 : red, s * 0.89, 0.466, 0, 0.512, 0.072, 0.319);

        if (north) {
            box(matte, sunny, s * 0.89, 0.733, -0.146, 0.481, 0.246, 0.074);
        }
    }

    box(metal, north ? 0x34_58_8f : red, 0, 2.54, 0, 3.726, 0.106, 0.112);
};

const ropePoint = (k, a) => [Math.cos(a) * k * 0.51, 2.673 - k * 0.656, Math.sin(a) * k * 0.51];

export const buildRopePyramid = builder => {
    const {rod, metal} = builder;
    rod(metal, iron, [0, -0.291, 0], [0, 2.951, 0], 0.121);

    for (let i = 0; i < 7; i++) {
        const theta = (i * 2 * Math.PI) / 7;

        rod(metal, iron, ropePoint(0, theta), ropePoint(4, theta), 0.041);

        for (let j = 1; j < 4; j++) {
            rod(metal, iron, ropePoint(j, theta), ropePoint(j, theta + (2 * Math.PI) / 7), 0.029);
        }
    }
};
