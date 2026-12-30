import {createTicketWindowGraphic} from '../stations/concourses.js';

const ink = 0x32_35_3b;
const iron = 0x67_69_6b;
const slate = 0x49_44_47;
const blue = 0x31_5e_87;
const white = 0xe6_e5_df;
const dust = 0xbd_b9_b2;
const scarlet = 0xe0_1d_25;

const directions = builder =>
    builder.graphic('rail directions', 960, 40, (ctx, b, h) => {
        ctx.fillStyle = '#135677';
        ctx.fillRect(0, 0, b, h);
        ctx.font = '900 16px Arial';
        ctx.textAlign = 'center';

        for (let i = 0; i < 5; i++) {
            const open = i < 3,
                x = (b * (i + 0.5)) / 5;

            ctx.fillStyle = '#9caeb2';
            ctx.fillRect(x - 96, 0, 3, h);
            ctx.fillStyle = open ? '#f7f0ca' : '#ff553a';
            ctx.fillText(open ? 'В Ы Х О Д' : 'Н Е Т   В Х О Д А', x, 18);
            ctx.font = 'bold 12px Arial';
            ctx.fillText(open ? 'В  Г О Р О Д' : ' ', x, 33);
            ctx.font = '900 16px Arial';

            for (const s of [-1, 1]) {
                const u = x + s * (open ? 72 : 79);
                ctx.fillStyle = open ? '#7b9b93' : '#d22029';
                ctx.fillRect(u - 11, 6, 22, 28);
                ctx.fillStyle = '#f6ead7';
                ctx.fillRect(u - 7, 18, 14, 4);

                if (open) {
                    ctx.fillRect(u - 5, 16, 10, 3);
                    ctx.fillRect(u - 3, 13, 6, 3);
                    ctx.fillRect(u - 2, 20, 4, 8);
                }
            }
        }
    });

const notices = builder =>
    builder.graphic('station times', 230, 320, (ctx, w, h) => {
        ctx.fillStyle = '#e2e1de';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ba181e';
        ctx.fillRect(0, 0, w, 35);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 21px Arial';
        ctx.fillText('РАСПИСАНИЕ', 19, 24);

        for (let i = 0; i < 23; i++) {
            ctx.fillStyle = i % 2 ? '#bdbfbe' : '#d5d5ce';
            ctx.fillRect(8, 41 + i * 12, 217, 12);

            for (let j = 0; j < 4; j++) {
                ctx.fillStyle = j % 2 ? '#444347' : '#9d4342';
                ctx.fillRect(12 + 54 * j, 44 + i * 12, 20 + Math.sin(j * 471 + i) * 6, 3);
                ctx.fillRect(41 + 54 * j, 44 + i * 12, 13, 3);
            }
        }
    });

export const buildPodlipkiTurnstileHall = (builder, length, base, h) => {
    const {box, metal, lamp, matte, light, glass, level, panel} = builder;
    const sill = 2.312;
    const art = createTicketWindowGraphic(builder);
    box(matte, 0xe5_e2_dc, 0, (h + base) * 0.5, 0.057, length + 0.023, h - base, 0.194);
    box(matte, 0x94_8e_86, 0, base - 0.216, 0.137, length, 0.581, 0.146);
    box(matte, 0xbe_b9_b5, 0, h - 0.172, 0.124, length + 0.144, 0.947, 0.151);
    box(metal, ink, 0, h - 1.026, 0.167, length, 0.824, 0.122);
    box(metal, blue, 0, h + 0.062, 0.514, length + 0.072, 0.739, 1.243);
    box(metal, slate, 0, h - 0.331, 0.553, length + 0.067, 0.074, 1.166);
    box(metal, 0x25_33_42, 0, h + 0.411, 0.546, length + 0.144, 0.081, 1.272);
    box(metal, 0x53_86_ac, 0, h - 0.257, 1.169, length + 0.131, 0.081, 0.111);
    const n = Math.floor(length / 2.188);
    const width = length / n;

    for (let i = 0; i < n; i++) {
        const u = (i + 0.5 - 0.5 * n) * width;
        box(glass, 0x35_38_41, u, h - 0.887, 0.235, width - 0.06, 0.813, 0.078);
        box(metal, slate, u - width * 0.5, h - 0.9, 0.277, 0.079, 0.945, 0.09);

        if (i % 3 === 1) {
            box(lamp, light(0xff_e6_c6, 0.069), u, h - 0.436, 0.932, 1.496, 0.056, 0.125);
        }
    }

    const banks = length > 35 ? 2 : 1,
        span = 1.986;

    for (let k = 0; k < banks; k++) {
        const x = ((k + 0.5 - banks * 0.5) * length) / banks;
        box(metal, iron, x, base + sill * 0.5, 0.201, span * 5 + 0.13, sill + 0.122, 0.155);
        box(matte, ink, x, base + sill * 0.5, 0.299, span * 5, sill, 0.081);

        for (let j = 0; j < 5; j++) {
            const u = x + span * (j - 2);
            panel(art, 0xb2_b9_c3, u, base + sill * 0.5, 0.344, span - 0.075, sill - 0.067);
            box(metal, dust, u - span * 0.5, base + sill * 0.5, 0.365, 0.124, sill, 0.23);
            level(189);

            const dir = j % 2 ? 1 : -1,
                l = u + dir * 0.478;

            box(metal, white, l, base + 0.362, 0.392, 0.817, 0.691, 0.082);
            box(metal, scarlet, l, base + 0.708, 0.414, 0.817, 0.051, 0.081);
            box(glass, 0x35_44_55, l, base + 1.461, 0.396, 0.856, 1.477, 0.024);

            for (const dx of [-0.426, 0.426]) {
                box(metal, dust, l + dx, base + sill * 0.5, 0.412, 0.066, sill, 0.082);
            }

            box(metal, iron, l - dir * 0.276, base + 1.104, 0.478, 0.041, 0.396, 0.041);

            for (const dy of [0.92, 1.288]) {
                box(metal, iron, l - dir * 0.276, base + dy, 0.447, 0.041, 0.037, 0.089);
            }

            builder.orb(lamp, 0xff_c4_2b, l, base + 1.436, 0.443, 0.068, 0.068, 0.008, 10);
            level();
        }

        box(metal, iron, x, base + 2.662, 0.327, span * 5 + 0.181, 0.507, 0.249);

        panel(
            directions(builder),
            light(0xff_ff_ff, 0.947),
            x,
            base + 2.663,
            0.462,
            span * 5,
            0.429,
        );

        box(metal, dust, x, base + 2.352, 0.462, span * 5 + 0.144, 0.078, 0.602);
        level(255);

        for (const s of [-1, 1]) {
            const u = x + s * (span * 2.5 + 1.193);
            box(metal, iron, u, base + 1.519, 0.201, 1.338, 1.813, 0.181);
            panel(notices(builder), white, u, base + 1.524, 0.299, 1.25, 1.702);
        }

        level();
    }
};
