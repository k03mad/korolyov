import {forEachFootprintEdge} from '../../buildings/footprints.js';
import {createTicketWindowGraphic} from '../stations/concourses.js';

const ink = 0x32_35_3b;
const iron = 0x67_69_6b;
const slate = 0x49_44_47;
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
            ctx.fillText(open ? 'В Ы Х О Д' : '', x, 18);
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

const buildDoors = (builder, base) => {
    const {box, metal, lamp, matte, light, glass, level, panel} = builder;
    const sill = 2.312;
    const span = 2.134;
    const art = createTicketWindowGraphic(builder);
    box(metal, iron, 0, base + sill * 0.5, 0.201, span * 5 + 0.13, sill + 0.122, 0.155);
    box(matte, ink, 0, base + sill * 0.5, 0.299, span * 5, sill, 0.081);

    for (let j = 0; j < 5; j++) {
        const u = span * (j - 2);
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

    box(metal, iron, 0, base + 2.662, 0.327, span * 5 + 0.181, 0.507, 0.249);

    panel(directions(builder), light(0xff_ff_ff, 0.947), 0, base + 2.663, 0.462, span * 5, 0.429);

    box(metal, dust, 0, base + 2.352, 0.462, span * 5 + 0.144, 0.078, 0.602);
};

const buildWing = (builder, x, width, base) => {
    const {box, metal, rod, matte, glass, level} = builder;
    box(matte, 0x93_91_8c, x, base + 0.306, 0.158, width, 0.659, 0.174);
    box(metal, dust, x, base + 0.624, 0.203, width, 0.077, 0.186);
    box(metal, iron, x, base + 1.543, 0.148, width, 1.79, 0.126);
    const count = Math.ceil(width / 2.42);
    const span = width / count;

    for (let i = 0; i < count; i++) {
        const u = x + (i + 0.5 - count * 0.5) * span;
        box(glass, 0x34_39_3f, u, base + 1.544, 0.217, span - 0.108, 1.724, 0.052);
        box(metal, iron, u - span * 0.5, base + 1.529, 0.257, 0.091, 1.87, 0.112);
        level(153);

        for (let j = -4; j <= 4; j++) {
            const left = Math.max(-0.5, (j - 2) / 6),
                right = Math.min(0.5, (j + 2) / 6);

            for (const dir of [-1, 1]) {
                const end = t => [u + span * t, base + 1.534 + dir * (6 * t - j) * 0.433, 0.292];
                rod(metal, dust, end(left), end(right), 0.024);
            }
        }

        level();
    }

    box(metal, iron, x, base + 2.443, 0.318, width, 0.129, 0.537);
    box(metal, 0xb4_b4_b1, x, base + 2.826, 0.527, width + 0.026, 0.691, 1.118);
    level(197);

    for (let j = 0; j < 7; j++) {
        box(metal, 0x8c_8b_89, x, base + 2.557 + j * 0.089, 1.091, width, 0.015, 0.021);
    }

    level();
};

const buildEntrance = (builder, length, base, hasOffice) => {
    const {box, metal, matte, glass, level, lamp, light} = builder;
    const half = 8.164;
    const width = length * 0.5 - half;
    const centre = hasOffice ? 0 : -1.383;
    const top = base + 4.775;
    const band = hasOffice ? 0x99_9c_a0 : 0xa6_a5_a3;
    box(matte, white, centre, base + 2.143, -1.826, half * 2, 4.393, 4.013);
    box(metal, slate, centre, top - 0.904, 0.154, 2 * half, 0.819, 0.133);
    box(metal, band, centre, top - 0.095, -1.376, 2 * half + 1.178, 0.837, 5.673);
    box(metal, ink, centre, top - 0.522, 0.714, half * 2 + 1.193, 0.094, 1.528);
    box(metal, iron, centre, top + 0.319, -1.386, half * 2 + 1.246, 0.062, 5.741);

    for (let j = 0; j < 8; j++) {
        const u = centre + ((j - 3.5) * half) / 4;
        box(glass, 0x3e_36_34, u, top - 0.927, 0.229, half / 4 - 0.078, 0.716, 0.049);
        box(metal, dust, u - half / 8, top - 0.102, 1.472, 0.034, 0.741, 0.039);

        if (j % 2 === 1) {
            box(lamp, light(0xff_f2_d8, 0.161), u, top - 0.611, 0.941, 1.577, 0.06, 0.185);
        }
    }

    for (const dir of [-1, 1]) {
        const u = centre + dir * 6.811;
        box(matte, 0x92_8f_88, u, base + 0.278, 0.201, 2.683, 0.596, 0.101);
        box(metal, 0xae_38_37, u, base + 0.624, 0.207, 2.695, 0.096, 0.113);
        box(metal, iron, u, base + 1.728, 0.217, 1.106, 1.138, 0.124);
        box(glass, 0x42_49_50, u, base + 1.728, 0.284, 0.997, 1.025, 0.032);
        level(213);

        for (let j = -2; j <= 2; j++) {
            box(metal, dust, u + j * 0.18, base + 1.727, 0.319, 0.027, 1.048, 0.018);
        }

        level();
        const wing = width - dir * centre;
        const x = centre + dir * (half + wing * 0.5);

        if (hasOffice && dir === -1) {
            box(metal, band, x, base + 2.903, 0.453, wing + 0.083, 0.44, 0.955);

            for (const dx of [-3.35, 1.79]) {
                box(metal, iron, x + dx, base + 1.813, 0.15, 2.19, 1.254, 0.201);
                box(glass, 0x2a_3a_44, x + dx, base + 1.813, 0.259, 2.04, 1.131, 0.049);
                box(metal, dust, x + dx, base + 1.817, 0.304, 0.052, 1.198, 0.063);
            }
        } else {
            buildWing(builder, x, wing, base);
        }
    }

    builder.pose(centre, 0, 0, 0, () => buildDoors(builder, base));
};

export const buildPodlipkiTurnstileHall = (builder, building) => {
    const {box, metal, matte} = builder;
    const north = building.id === 28;
    const h = building.height;

    forEachFootprintEdge(building.loops[0], (x, z, u, v, length, c, s) => {
        const a = Math.atan2(-s, -c);
        const dx = (x + u) * 0.5 - building.x;
        const dz = (z + v) * 0.5 - building.z;
        const base = builder.ground(dx + s * 0.4, dz - c * 0.4) + 1.285;

        builder.pose(dx, 0, dz, a, () => {
            box(matte, white, 0, h * 0.5, 0.012, length + 0.091, h + 0.084, 0.147);
            box(matte, 0x96_96_91, 0, 0.423, 0.052, length + 0.138, 1.745, 0.129);
            box(metal, 0xb5_b5_b1, 0, h - 0.167, 0.079, length + 0.158, 0.552, 0.196);
            box(metal, iron, 0, h + 0.134, 0.097, length + 0.247, 0.084, 0.257);
            box(metal, 0xac_39_3c, 0, base + 0.624, 0.063, length + 0.112, 0.113, 0.129);

            if (length > 39 && (north ? c < 0 : c > 0)) {
                buildEntrance(builder, length, base, north);
            }
        });
    });
};
