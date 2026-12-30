import {createSiteFrame, stationEntranceFrames} from '../../landmarks/site-frames.js';

const iron = 0x34_3a_3e;
const aluminium = 0xa7_ad_b1;
const milky = 0xe6_e2_d6;
const inkBlue = 0x28_47_53;
const two = n => String(n).padStart(2, '0');

export const buildDepartureBoard = (builder, id, x, z, y) => {
    const {w, box, panel} = builder;
    const screen = builder.graphic(`suburb${id}`, 512, 152, null, true);
    const ctx = screen.map.image.getContext('2d');
    box(builder.metal, 0x35_36_40, x, y, z, 4.417, 1.396, 0.251);
    panel(screen, 0xf5_eb_d4, x, y, z + 0.136, 4.254, 1.255);

    if (id === 6) {
        panel(screen, 0xf5_eb_d4, x, y, z - 0.136, 4.254, 1.255, Math.PI);
    }

    const tick = t => {
        if (screen.userData.last === Math.floor(t)) {
            return;
        }

        screen.userData.last = Math.floor(t);
        const arrivals = w.arrivals(id, t);
        ctx.fillStyle = '#100f0f';
        ctx.fillRect(0, 0, 512, 152);
        ctx.fillStyle = '#293335';
        ctx.fillRect(0, 0, 512, 38);
        ctx.fillStyle = '#fff9e4';
        ctx.font = 'bold 23px Arial';
        ctx.textAlign = 'left';
        ctx.fillText('НАПРАВЛЕНИЕ', 10, 27);

        ctx.fillText(
            id === 6 && arrivals[0].boarding ? 'ОТПРАВЛЕНИЕ' : 'ПРИБЫТИЕ',
            id === 6 ? 342 : 359,
            27,
            161,
        );

        for (const [i, {boarding, seconds, label}] of arrivals.entries()) {
            ctx.fillStyle = boarding ? '#a7ffa0' : '#ffb545';
            ctx.font = 'bold 43px Arial';
            ctx.textAlign = 'left';
            ctx.fillText(label, 11, 85 + 53 * i);
            ctx.textAlign = 'right';

            if (boarding) {
                ctx.fillText('ПОСАДКА', 499, 85 + 53 * i, 241);
            } else {
                const time = `${two(Math.floor(seconds / 60))}:${two(seconds % 60)}`;
                ctx.font = 'bold 49px Menlo,monospace';
                ctx.fillText(time, 500, 85 + 53 * i);
            }
        }

        if (id === 6) {
            const {boarding, seconds} = arrivals[0];
            ctx.fillStyle = '#a0c9d4';
            ctx.font = 'bold 30px Arial';
            ctx.textAlign = 'left';
            ctx.fillText('ПЛАТФОРМА 3', 11, 134);
            ctx.textAlign = 'right';

            if (boarding) {
                ctx.fillText(
                    `ОТПР. ${two(Math.floor(seconds / 60))}:${two(seconds % 60)}`,
                    500,
                    134,
                );
            } else {
                ctx.fillText('ЯРОСЛАВСКИЙ', 500, 134);
            }
        }

        ctx.fillStyle = 'rgba(37,13,0,.34)';

        for (let i = 40; i < 152; i += 4) {
            ctx.fillRect(0, i, 512, 1);
        }

        screen.map.needsUpdate = true;
    };

    tick(0);
    return tick;
};

export const createTicketWindowGraphic = builder =>
    builder.graphic('arcade', 353, 493, (ctx, b, h) => {
        const gradient = ctx.createLinearGradient(0, 0, 0, h);
        gradient.addColorStop(0, '#1c2a33');
        gradient.addColorStop(0.31, '#454e52');
        gradient.addColorStop(0.62, '#1c2633');
        gradient.addColorStop(1, '#858076');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, b, h);
        ctx.fillStyle = '#101b21';
        ctx.fillRect(19, 81, b - 38, 312);
        ctx.fillStyle = '#84908e';

        for (let i = 0; i < 5; i++) {
            const n = 1 - 0.153 * i,
                offset = 1 - n;

            ctx.fillRect(b * 0.5 - 98 * n, 16 + 233 * offset, 201 * n, 2 + 9 * n);

            for (const s of [-1, 1]) {
                ctx.fillRect(172 + 145 * n * s, 33 + 205 * offset, 3 * n, h * n * 0.675);
            }
        }

        ctx.fillStyle = '#545e61';

        for (const u of [0, 1, 2, 3]) {
            ctx.fillRect(49 + 73 * u, 253, 47, 83);
        }

        ctx.fillStyle = '#c2bb95';
        ctx.fillRect(45, 253, 264, 7);

        for (let i = 0; i < 45; i++) {
            ctx.fillStyle = 'rgba(255,230,200,.081)';
            ctx.fillRect(i * 8, 413 + 32 * Math.sin((i + 1) * 1.319), 7, 104);
        }

        ctx.fillStyle = 'rgba(125,170,208,.132)';
        ctx.fillRect(0, 0, b, h);
    });

const portal = (builder, id) => {
    const {w, box, metal, lamp, matte, light, panel, letters, level, ground} = builder;
    const tone = id ? 0x13_6b_77 : 0x4c_55_5a;
    const glow = light(0xff_ed_ca, 0.661);

    const front = 4.52,
        roof = 3.085;

    box(matte, tone, 0, 2.067, 0.226, 9.43, 2.27, 0.355);
    box(matte, 0xaa_a7_9d, 0, 0.097, 1, 9.645, 0.193, 2.188);
    const door = createTicketWindowGraphic(builder);

    for (let i = -2; i <= 2; i++) {
        const u = i * 1.704;
        box(metal, 0x8c_94_92, u, 1.557, 0.365, 1.674, 2.684, 0.227);
        panel(door, 0xef_ef_dc, u, 1.492, 0.493, 1.587, 2.456);
        box(metal, aluminium, u, 1.497, 0.515, 0.066, 2.503, 0.049);

        for (const s of [-1, 1]) {
            box(metal, aluminium, u + s * 0.147, 1.354, 0.581, 0.04, 0.631, 0.047);
            box(metal, aluminium, u + s * 0.423, 1.172, 0.525, 0.768, 0.071, 0.047);
            box(matte, 0xf7_a9_2a, u + s * 0.437, 1.72, 0.549, 0.113, 0.113, 0.04);
        }

        box(
            lamp,
            light(i === 2 || i === -2 ? 0xd5_56_36 : 0x87_f0_98),
            u,
            2.794,
            0.496,
            0.813,
            0.069,
            0.086,
        );
    }

    box(metal, iron, 0, roof - 0.097, 1.387, 9.958, 0.221, 3.051);
    box(metal, tone, 0, roof + 0.063, 1.387, 10.126, 0.192, 3.221);
    box(lamp, glow, 0, roof - 0.178, 2.936, 9.679, 0.049, 0.044);

    for (const s of [-1, 1]) {
        const x = s * front;
        box(metal, aluminium, x, 1.431, 2.417, 0.242, 3.431, 0.254);
        box(matte, iron, x, 0.422, 2.417, 0.369, 1.062, 0.364);
        box(lamp, glow, s * 2.087, 2.863, 1.643, 3.1, 0.048, 0.214);
    }

    const u = id ? -8.917 : 6.968;
    const stone = ground(u, 0.76);
    const poster = buildDepartureBoard(builder, id, u, 0.884, 2.015 + stone);
    box(metal, tone, u, 2.966 + stone, 0.962, 4.878, 0.264, 1.909);

    for (const s of [-1, 1]) {
        box(metal, iron, u + s * 1.964, 1.491 + stone, 0.831, 0.096, 3.087, 0.133);
    }

    const machine = builder.graphic(
        'terminal',
        148,
        178,
        ctx => {
            ctx.fillStyle = '#cbeaf2';
            ctx.fillRect(0, 0, 148, 178);
            ctx.fillStyle = '#174a60';
            ctx.fillRect(0, 0, 148, 47);
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 24px Arial';
            ctx.fillText('БИЛЕТЫ', 15, 32);

            for (let j = 0; j < 4; j++) {
                for (let k = 0; k < 2; k++) {
                    ctx.fillStyle = j === 3 ? '#348489' : '#4799bf';
                    ctx.fillRect(4 + 72 * k, 52 + j * 31, 65, 25);
                    ctx.fillStyle = '#fff6d8';
                    ctx.fillRect(13 + 72 * k, 61 + j * 31, 38 + 9 * Math.sin(k * j * 7), 4);
                }
            }
        },
        true,
    );

    const tx = id ? 8.385 : -7.044;
    const base = ground(tx, 1);
    box(metal, 0xdc_dc_ce, tx, 1.113 + base, 0.561, 4.31, 2.416, 0.737);
    box(metal, tone, tx, 2.441 + base, 0.632, 4.357, 0.543, 0.827);
    panel(letters('БИЛЕТЫ'), light(milky), tx, 2.454 + base, 1.058, 2.164, 0.357);
    box(metal, tone, tx, 2.799 + base, 1.069, 4.624, 0.13, 2.191);
    box(lamp, glow, tx, 2.716 + base, 1.711, 3.896, 0.044, 0.118);

    for (const x of [tx - 1.388, tx, tx + 1.388]) {
        box(metal, iron, x, 1.112 + base, 0.992, 1.086, 2.141, 0.186);
        box(matte, 0x42_6e_89, x, 0.439 + base, 1.17, 0.944, 1.039, 0.266);
        panel(machine, light(0xe4_f7_ff), x, 1.527 + base, 1.098, 0.478, 0.549);
        box(metal, 0xa7_ac_9f, x, 0.752 + base, 1.349, 0.798, 0.173, 0.314);
        box(matte, iron, x, 0.889 + base, 1.33, 0.654, 0.043, 0.241);
        box(matte, aluminium, x + 0.374, 1.53 + base, 1.132, 0.172, 0.252, 0.099);
        box(lamp, light(0x9b_e4_8b), x + 0.374, 1.601 + base, 1.188, 0.141, 0.032, 0.01);
        box(lamp, light(0xf9_aa_2a), x, 1.954 + base, 1.105, 0.781, 0.049, 0.121);
    }

    level(126);

    if (id) {
        for (const s of [-1, 1]) {
            const x = s * 13.351;
            const y = ground(x, 0.717);
            box(metal, 0x5a_55_4a, x, 0.788 + y, 0.813, 0.726, 1.344, 0.624);
            box(metal, iron, x, 1.473 + y, 0.813, 0.771, 0.141, 0.684);

            for (let j = -2; j <= 2; j++) {
                box(matte, 0x94_65_49, x + j * 0.133, 0.635 + y, 1.148, 0.109, 0.947, 0.078);
            }
        }
    }

    level();
    const {f, data: cityData} = builder;

    for (let i = 0; i < 4; i++) {
        const portalU = tx - 2.147 + i * 1.286;
        const [x, z] = f.at(portalU, 2.162 + 0.181 * (i % 2));

        w.outdoors.add('visitor', {
            x,
            z,
            y: cityData.land(x, z),
            k: 8135 + i * 84 + id,
            a: f.a + (0.28 - i * 0.25),
        });
    }

    return poster;
};

const stores = builder => {
    const {w, box, metal, matte, light, lamp, panel, ground, letters, level} = builder;

    const long = 8.579,
        short = 6.127;

    box(matte, 0x52_58_5b, 0, 1.499, 0, long + 0.254, 3.286, short + 0.229);
    box(metal, 0x28_2f_34, 0, 3.158, 0, long + 0.423, 0.179, short + 0.366);
    box(matte, 0x81_79_6a, 0, 3.267, 0, long + 0.092, 0.107, short + 0.143);

    const panels = [
        [w.shops, 0.096, 0.001, 0.531, 0.247, 0x8d_42_2c],
        [w.retail, 0.035, 0.002, 0.392, 0.245, 0x8c_29_35],
        [w.shops, 0.091, 0.754, 0.67, 0.242, 0x35_64_51],
        [w.retail, 0.676, 0.002, 0.317, 0.248, 0x3e_61_3e],
    ];

    for (const [i, [atlas, l, t, width, height, cloth]] of panels.entries()) {
        const a = 1.570796327 * i;
        const s = Math.sin(a);
        const c = Math.cos(a);
        const span = i % 2 ? short : long;
        const front = (i % 2 ? long : short) * 0.5;

        const strip = (m, col, x, y, z, b, h, d, k = 0) =>
            box(m, col, c * x - s * (front + z), y, s * x + c * (front + z), b, h, d, a, k);

        const shop = builder.graphic(`corner ${i}`, 654, 248, (ctx, canvasWidth, h) => {
            ctx.drawImage(
                atlas,
                atlas.width * l,
                atlas.height * t,
                atlas.width * width,
                atlas.height * height,
                0,
                0,
                canvasWidth,
                h,
            );
        });

        panel(
            shop,
            0xff_ff_ff,
            -s * (front + 0.175),
            1.647,
            c * (front + 0.175),
            span - 0.23,
            2.762,
            a,
        );

        strip(metal, iron, 0, 0.083, 0.167, span, 0.297, 0.222);
        strip(metal, cloth, 0, 2.427, 0.588, span - 0.339, 0.078, 0.928, 0.272);
        strip(matte, cloth, 0, 2.191, 1.001, span - 0.339, 0.232, 0.088);
        strip(lamp, light(0xff_db_9b, 0.759), 0, 2.076, 0.947, span - 0.494, 0.043, 0.046);

        for (let u = -span * 0.5 + 0.326; u < span * 0.5 - 0.069; u += 0.433) {
            strip(matte, 0xcb_bb_98, u, 2.215, 1.037, 0.159, 0.174, 0.022);
        }

        for (const d of [-1, 1]) {
            strip(metal, iron, d * (span * 0.5 - 0.028), 1.457, 0.197, 0.183, 3.276, 0.209);

            strip(
                metal,
                0x81_7e_75,
                d * (span * 0.483 - 0.067),
                2.393,
                0.69,
                0.048,
                0.042,
                1.183,
                0.302,
            );
        }

        if (i === 1 || i === 3) {
            continue;
        }

        level(122);

        for (let j = 0; j < 3; j++) {
            const u = (j - 1) * 1.574;
            strip(metal, inkBlue, u, 0.924, 0.25, 0.068, 1.78, 0.149);
        }

        level();
    }

    const pole = -long * 0.5 + 0.52;
    box(metal, iron, pole, 2.882, short * 0.5 + 0.68, 0.129, 0.114, 1.443);
    box(metal, 0x67_3f_30, pole, 2.44, short * 0.5 + 1.152, 0.152, 0.774, 0.786);

    for (const s of [-1, 1]) {
        panel(
            letters('24'),
            light(milky),
            pole + s * 0.081,
            2.466,
            short * 0.5 + 1.152,
            0.556,
            0.498,
            -s * Math.PI * 0.5,
        );
    }

    level(109);
    const z = short * 0.5 + 0.502;

    for (const u of [-3.759, 3.804]) {
        const y = ground(u, z);
        box(matte, iron, u, y + 0.394, z, 0.671, 0.89, 0.56);

        for (let i = 0; i < 5; i++) {
            box(matte, 0xa6_71_46, u, y + 0.096 + 0.154 * i, z + 0.299, 0.69, 0.128, 0.071);
        }
    }
};

export const registerStationConcourses = (site, cityData) => {
    for (const [id, f] of stationEntranceFrames.entries()) {
        site(f, p => portal(p, id), 336);
    }

    const b = cityData.architecture[5813];
    site(createSiteFrame(b.x, b.z, b.a), stores, 396);
};
