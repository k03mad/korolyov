const black = 0x23_2e_36;
const iron = 0x58_66_73;
const grey = 0x7d_8b_8b;

const sheets = [
    '1 · 2 · 4к · 9 · 13к · 31 · 392',
    '1 · 2 · 4к · 9 · 28 · 392 · 576',
    '1 · 2 · 3к · 5 · 8к · 17к · 565',
    '1 · 3к · 5 · 565 · 576',
    '1 · 3к · 48 · 576',
    '6 · 7 · 7к · 48',
    '10 · 12 · 13к · 15 · 16 · 31',
    '15 · 15к · 19 · 31 · 499',
    '4к · 9 · 28 · 392',
    '7 · 7к · 11к',
    '11к · 12 · 14 · 31',
    '16 · 19',
    '8к · 15',
    '451',
    '7',
    '31 · 42 · 44 · 551',
];

const corridor = {
    'проспект Королёва': 0,
    'проспект Космонавтов': 1,
    'Пионерская улица': 2,
    'Калининградская улица': 3,
    'улица Горького': 4,
    'улица Дзержинского': 5,
    'Садовая улица': 6,
    'Болшевское шоссе': 6,
    'улица Тихонравова': 7,
    'Московская улица': 7,
    'улица Ленина': 8,
    'улица Циолковского': 8,
    'Советская улица': 10,
    'Станционная улица': 10,
    'Тарасовская улица': 11,
    'улица Героев Курсантов': 11,
    'Коммунальная улица': 12,
};

const corridors = new Map([
    [4, 14],
    [443, 7],
    [446, 7],
    [789, 15],
    [20, 8],
    [26, 8],
    [27, 8],
    [72, 0],
    [92, 2],
    [93, 2],
    [126, 2],
    [230, 6],
    [246, 6],
    [412, 13],
    [413, 13],
    [462, 11],
    [615, 5],
    [616, 5],
    [669, 9],
    [685, 9],
    [691, 9],
    [694, 9],
    [701, 9],
    [756, 7],
    [757, 7],
    [769, 10],
    [830, 11],
    [831, 11],
]);

export const buildStopSigns = add => {
    for (const [j, text] of sheets.entries()) {
        add(`routes${j}`, ctx => {
            ctx.fillStyle = '#f9f8f2';
            ctx.fillRect(0, 0, 360, 96);
            ctx.fillStyle = '#0c3f86';
            ctx.fillRect(2, 2, 356, 15);
            ctx.fillStyle = '#232732';
            ctx.font = 'bold 45px Arial';
            ctx.fillText(text, 180, 51, 339);
            ctx.fillStyle = '#eca912';
            ctx.fillRect(17, 79, 325, 6);
        });
    }

    add(
        'today',
        ctx => {
            ctx.fillStyle = '#fbfbf8';
            ctx.fillRect(0, 0, 96, 96);
            ctx.fillStyle = '#16539b';
            ctx.fillRect(3, 3, 90, 11);
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 8px Arial';
            ctx.fillText('ТРАНСПОРТ', 48, 9);

            for (let i = 0; i < 5; i++) {
                const y = 18 + i * 14;
                ctx.fillStyle = i % 2 ? '#e1e6ea' : '#e3eff2';
                ctx.fillRect(3, y, 90, 13);
                ctx.fillStyle = '#1969ba';
                ctx.fillRect(6, y + 2, 15, 9);
                ctx.fillStyle = '#252c3b';

                for (let j = 0; j < 7; j++) {
                    ctx.fillRect(25 + j * 9, y + 3, 7, 2);
                    ctx.fillRect(25 + j * 9, y + 8, (j + i) % 2 ? 6 : 5, 1.3);
                }
            }

            ctx.fillStyle = '#ee9b05';
            ctx.fillRect(3, 90, 90, 3);
        },
        true,
    );

    add(
        'boarding',
        ctx => {
            ctx.fillStyle = '#135fba';
            ctx.fillRect(0, 0, 96, 96);
            ctx.fillStyle = '#fff';
            ctx.fillRect(8, 12, 80, 54);
            ctx.fillStyle = '#18202a';
            ctx.beginPath();
            ctx.roundRect(16, 25, 64, 26, 5);
            ctx.fill();

            for (const x of [29, 66]) {
                ctx.fillStyle = '#fff';
                ctx.beginPath();
                ctx.arc(x, 52, 8, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#171d25';
                ctx.beginPath();
                ctx.arc(x, 52, 6, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = '#fff';

            for (let i = 0; i < 5; i++) {
                ctx.fillRect(19 + 12 * i, 29, 10, 9);
            }
        },
        true,
    );

    add(
        'schedule',
        ctx => {
            ctx.fillStyle = '#ffdc50';
            ctx.fillRect(0, 0, 96, 96);
            ctx.fillStyle = '#252525';
            ctx.fillRect(7, 6, 82, 11);
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 8px Arial';
            ctx.fillText('РАСПИСАНИЕ', 48, 12);
            ctx.fillStyle = '#695021';

            for (let i = 0; i < 7; i++) {
                ctx.fillRect(6, 23 + 10 * i, 12, 5);

                for (let j = 0; j < 6; j++) {
                    ctx.fillRect(22 + 12 * j, 25 + 10 * i, j === 2 ? 9 : 6, 2);
                }
            }
        },
        true,
    );

    add('events', ctx => {
        ctx.fillStyle = '#eeede6';
        ctx.fillRect(0, 0, 360, 96);
        ctx.fillStyle = '#132448';
        ctx.fillRect(107, 8, 244, 80);
        ctx.fillStyle = '#212530';
        ctx.font = 'bold 29px Arial';
        ctx.fillText('ГОРОД', 54, 49, 89);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 34px Arial';
        ctx.fillText('АФИША', 219, 51, 190);
        ctx.fillStyle = '#8fd5ea';
        ctx.fillRect(323, 13, 16, 70);
    });
};

// curved polycarbonate sheets sit on bows running across the short side of the shelter
const curvedRoof = (part, a, frame, roof, far) => {
    const count = far ? 4 : 9;
    const step = 1.409 / count;
    const length = 3.037 * Math.tan(step * 0.5) + 0.011;

    for (let i = 0; i < count; i++) {
        const angle = (i + 0.5) * step - 0.7045;
        const y = 1.316 + 1.518 * Math.cos(angle);
        const z = 0.037 + 1.518 * Math.sin(angle);
        part('steel', roof, 0, y, z, 2 * a + 0.147, 0.061, length, 0, angle);

        if (!far) {
            for (const x of [-a, 0, a]) {
                part('trim', frame, x, y + 0.012, z, 0.083, 0.119, length, 0, angle);
            }
        }
    }
};

const countryShelter = (part, platform, far) => {
    const {hasYellowFrame, hasBlueFrame, hasBluePanels, hasDarkPanels, span: a} = platform;
    let steel = hasDarkPanels ? 0x43_4a_50 : 0x90_99_9e;
    const clear = (hasBlueFrame && !hasBluePanels) || hasYellowFrame;
    let frame = 0x55_5f_63;
    let seat = 0x39_59_48;
    let roof = 0x85_90_94;

    if (hasYellowFrame) {
        frame = 0xdb_b3_2f;
        roof = 0xc6_c2_a9;
        seat = 0xe1_b6_41;
    } else if (hasBlueFrame) {
        frame = 0x23_4d_94;
        roof = 0xbb_c7_c9;
        seat = 0x38_62_98;

        if (hasBluePanels) {
            steel = 0x26_50_95;
            roof = 0x63_75_97;
        }
    }

    curvedRoof(part, a, frame, a > 3 ? 0xc3_b8_a4 : roof, far);
    const rear = -0.808;
    const front = 0.895;

    for (const dir of [-1, 1]) {
        const x = dir * a;

        for (const z of [rear, front]) {
            part('steel', frame, x, 1.31, z, 0.088, 2.52, 0.092);
        }

        for (const y of [0.479, 2.443]) {
            part('trim', frame, x, y, 0.048, 0.105, 0.094, 1.797);
        }

        if (clear) {
            part('panes', 0xc3_d6_d8, x, 1.49, 0.044, 1.631, 1.853, 1, -dir * Math.PI * 0.5);
            part('trim', frame, x, 1.067, 0.044, 0.086, 0.084, 1.651);
        } else {
            part('steel', steel, x, 1.415, 0.057, 0.044, 1.896, 1.622);

            if (hasBluePanels) {
                part('steel', steel, x, 0.241, 0.057, 0.044, 0.46, 1.622);
            }
        }
    }

    let panels = clear ? 2 : 3;

    if (a > 3) {
        part('steel', frame, 0, 1.31, front, 0.088, 2.52, 0.092);
        panels *= 2;
    }

    for (let j = 0; j <= panels; j++) {
        const x = -a + (2 * a * j) / panels;
        part('trim', frame, x, 1.419, rear, 0.084, 2.16, 0.092);
    }

    for (const y of [0.467, 2.44]) {
        part('trim', frame, 0, y, rear, a * 2, 0.087, 0.093);
    }

    if (clear) {
        part('panes', 0xbd_d0_d1, 0, 1.429, rear, a * 2, 1.924, 1);
        part('trim', frame, 0, 1.067, rear, a * 2, 0.084, 0.093);
    } else {
        part('steel', steel, 0, 1.428, rear, a * 2, 1.912, 0.053);

        if (hasBluePanels) {
            part('steel', steel, 0, 0.257, rear, a * 2, 0.465, 0.053);
        }
    }

    const length = a * 1.806;
    part('trim', seat, 0, 0.526, -platform.seatDepth, length, 0.119, 0.496);

    if (far) {
        return;
    }

    for (const x of [-a * 0.791, 0, a * 0.791]) {
        part('steel', frame, x, 0.335, -0.292, 0.081, 0.528, 0.084);
        part('steel', frame, x, 0.437, -0.379, 0.087, 0.083, 0.841);
    }

    if (clear) {
        for (const y of [0.716, 0.912]) {
            part('trim', seat, 0, y, -0.691, length, 0.154, 0.087);
        }
    } else {
        for (let i = 0; i < 4; i++) {
            part(
                'trim',
                hasBluePanels ? seat : 0x46_67_59,
                0,
                0.589,
                -0.506 + 0.129 * i,
                length,
                0.039,
                0.107,
            );
        }
    }

    part('shade', 0xff_ff_ff, 0, 0.123, -0.042, a * 2 + 0.69, 1, 2.377);
};

// the enamel signs face along the traffic flow
export const buildBusShelters = (world, {part, panel, poster}) => {
    const side = Math.PI * 0.5;

    const timetable = (x, y, z, kind, scale = 1) => {
        part('trim', 0xc7_c8_c0, x, y, z, 0.462 * scale, 0.565 * scale, 0.025);
        panel(kind, x, y, z + 0.016, 0.436 * scale, 0.539 * scale);
    };

    const enamel = (x, y, z, far) => {
        part('steel', 0xc9_d1_da, x, y, z, 0.044, 0.893, 0.627);

        for (const dir of [-1, 1]) {
            panel('boarding', x + 0.025 * dir, y, z, 0.613, 0.877, -dir * side);
        }

        if (far) {
            return;
        }

        for (const level of [-0.247, 0.247]) {
            part('trim', iron, x, y + level, z - 0.249, 0.081, 0.068, 0.254);
        }
    };

    const litter = (x, z, close) => {
        const neutral = 0x53_60_69;
        part('steel', neutral, x, 0.451, z, 0.351, 0.535, 0.314);

        for (const s of [-1, 1]) {
            part('trim', 0x37_3f_47, x + s * 0.212, 0.549, z, 0.038, 0.933, 0.084);
        }

        part('trim', neutral, x, 0.945, z, 0.469, 0.074, 0.346);

        if (!close) {
            return;
        }

        part('trim', 0x22_27_29, x, 0.719, z, 0.323, 0.012, 0.279);
        part('trim', 0x27_2d_31, x, 0.988, z + 0.017, 0.229, 0.027, 0.175);
        part('trim', 0x91_9c_a5, x, 0.677, z, 0.374, 0.043, 0.338);
        part('shade', 0xff_ff_ff, x, 0.127, z, 0.831, 1, 0.783);

        for (let i = -1; i <= 1; i++) {
            part('trim', 0x41_49_4b, x + 0.089 * i, 0.417, z + 0.162, 0.011, 0.375, 0.01);
        }
    };

    return (b, m) => {
        const {item, road, bin, single, span: a, hasArchedRoof} = b.platform;
        const far = m > 127 * 127;
        const close = m < 78 * 78;
        const skin = 0xb6_d5_e0;
        const sign = b.stop ? `stop:${b.stop}` : 'stop';
        const id = corridors.get(item) ?? corridor[road.name];

        if (single) {
            part('rod', iron, 0, 1.52, 0, 0.088, 3.185, 0.088);
            enamel(0, 2.935, 0.08, far);

            if (!far) {
                part('trim', black, 0, 2.219, 0.055, 1.474, 0.292, 0.039);
                panel(sign, 0, 2.219, 0.08, 1.435, 0.273);
                timetable(0, 1.655, 0.062, 'today', 1.18);
                part('rod', black, 0, 0.323, 0, 0.126, 0.623, 0.126);
                part('rod', 0xef_f1_ee, 0, 0.625, 0, 0.129, 0.125, 0.129);
            }

            return;
        }

        if (bin) {
            world.damage.parts.open(b.litter);
            litter(a + 0.634, b.seed > 0.416 ? 0.784 : -0.317, close);
            world.damage.parts.close(b.litter);
        }

        if (hasArchedRoof) {
            countryShelter(part, b.platform, far);

            if (b.platform.hasYellowFrame || b.platform.hasBlueFrame || b.platform.isLeftPost) {
                const end = b.platform.isLeftPost ? -a : a;
                part('rod', iron, end, 2.935, 0.897, 0.088, 1.185, 0.097);
                enamel(end, 3.236, 0.951, far);
            }

            if (!far) {
                timetable(-0.716, 1.718, -0.746, 'today', 0.781);
                panel(sign, 0.518, 2.29, -0.743, 1.37, 0.213);

                if (id !== null && id !== undefined) {
                    panel(`routes${id}`, 0.519, 1.911, -0.741, 1.057, 0.289);
                }
            }

            return;
        }

        const rear = -0.77;
        const front = 0.836;
        const anthracite = b.platform.hasPaleFrame ? 0x86_94_9e : 0x49_48_48;
        part('steel', anthracite, 0, 2.597, 0.015, 2 * a + 0.192, 0.163, 1.966);
        part('trim', black, 0, 2.489, 0.894, 2 * a + 0.109, 0.151, 0.117);
        part('trim', black, 0, 2.483, -0.769, 2 * a + 0.102, 0.173, 0.127);

        for (const s of [-1, 1]) {
            for (const z of [rear, front]) {
                part('steel', anthracite, s * a, 1.311, z, 0.161, 2.634, 0.166);
            }

            part('trim', anthracite, s * a, 0.307, 0.041, 0.161, 0.097, 1.523);
            part('panes', skin, s * a, 1.355, 0.019, 1.511, 2.071, 1, -s * side);
        }

        part('panes', skin, 0, 1.55, -0.788, 2 * a - 0.166, 1.894, 1);
        part('steel', anthracite, 0.012, 1.547, -0.81, 0.062, 1.871, 0.091);
        const post = b.platform.isLeftPost ? -a : a;
        part('steel', anthracite, post, 2.974, 0.842, 0.128, 1.139, 0.145);
        enamel(post, 3.396, 0.897, far);

        if (b.platform.hasRightDisplay) {
            part('trim', anthracite, a - 0.451, 1.445, 0.788, 0.981, 2.111, 0.131);
            part('trim', 0xc6_c8_c9, a - 0.452, 1.461, 0.863, 0.872, 1.974, 0.056);

            if (!far) {
                timetable(a - 0.45, 1.577, 0.906, 'schedule', 0.823);
            }
        }

        if (b.platform.hasSidePoster) {
            const sheet = (b.k * 13 + Math.floor(b.seed * 29)) % 8;

            for (const dir of [-1, 1]) {
                const angle = -dir * side;

                poster(
                    dir === 1 ? sheet : (sheet + 3) % 8,
                    -a + dir * 0.045,
                    1.323,
                    0.061,
                    1.231,
                    1.791,
                    angle,
                );

                if (!far) {
                    panel('events', -a + dir * 0.055, 2.273, 0.062, 1.371, 0.095, angle);
                }
            }
        }

        part('trim', black, -0.371, 2.331, -0.721, a * 1.092, 0.271, 0.063);
        panel(sign, -0.371, 2.331, -0.683, a * 1.064, 0.244);

        if (far) {
            return;
        }

        part('shade', 0xff_ff_ff, 0, 0.117, -0.038, a * 2 + 0.664, 1, 2.384);

        const benchLength = 1.559 * a;

        for (const x of [-a * 0.69, 0, a * 0.69]) {
            part('trim', black, x, 0.299, -0.174, 0.111, 0.497, 0.104);
            part('trim', black, x, 0.49, -0.164, 0.106, 0.066, 0.619);
            part('steel', black, x, 0.778, -0.47, 0.098, 0.616, 0.065, 0, -0.165);
        }

        for (let j = 0; j < 4; j++) {
            part(
                'trim',
                j % 3 ? 0x94_54_3a : 0x88_44_33,
                0,
                0.559,
                -b.platform.seatDepth - 0.209 + 0.139 * j,
                benchLength,
                0.073,
                0.12,
            );

            part(
                'trim',
                j % 3 ? 0x83_46_2e : 0x89_48_34,
                0,
                0.645 + 0.132 * j,
                -0.45 - 0.022 * j,
                benchLength,
                0.119,
                0.067,
                0,
                -0.165,
            );
        }

        part('trim', black, 0, 2.449, 0.527, 2.557, 0.051, 0.172);
        part('bright', 0xd9_d8_cd, 0, 2.419, 0.527, 2.489, 0.027, 0.134);

        if (id !== null && id !== undefined) {
            panel(`routes${id}`, a * 0.538, 1.986, -0.741, 1.084, 0.296);
        }

        timetable(a * 0.568, 1.491, -0.732, b.k % 4 ? 'today' : 'schedule', 0.997);

        if (!close) {
            return;
        }

        if (!b.platform.hasSidePoster) {
            timetable(-a * 0.607, 1.712, -0.731, 'schedule', 0.947);
        }

        for (const x of [-a, a]) {
            for (const z of [rear, front]) {
                part('steel', iron, x, 0.111, z, 0.199, 0.052, 0.189);
                part('trim', black, x, 0.174, z, 0.125, 0.127, 0.135);
            }
        }

        for (const dir of [-1, 1]) {
            if (!b.platform.hasSidePoster || dir > 0) {
                part('rod', 0xef_bc_1f, dir * a, 1.421, 0.032, 0.146, 0.017, 0.146, side, side);
                part('trim', 0xe8_ec_f1, dir * a, 0.661, 0.031, 0.013, 0.046, 1.568);
            }
        }

        part('trim', grey, -a + 0.204, 2.394, -0.601, 0.244, 0.348, 0.377);
        part('rod', 0xd1_d4_d8, -a + 0.382, 2.457, 0.626, 0.143, 0.211, 0.143, 0.231, 1.364);
        part('trim', black, -a + 0.361, 2.411, 0.717, 0.086, 0.093, 0.043);
    };
};
