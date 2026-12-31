import {buildCampusFlag} from '../../../buildings/facades/campus.js';

export const scarlet = 0xd6_1c_36;
export const chalk = 0xf5_f3_ea;
export const cobalt = 0x13_46_9f;
const graphite = 0x39_3c_3c;
const rim = 0x8e_9a_9e;
const both = [-1, 1];

const drawBadge = (ctx, w, h) => {
    ctx.translate(w / 2, h / 2);
    ctx.strokeStyle = '#f7ecd9';
    ctx.lineWidth = 7;
    ctx.fillStyle = '#d29c31';

    for (const sign of both) {
        ctx.save();
        ctx.scale(sign, 1);
        ctx.beginPath();
        ctx.moveTo(-2, -95);
        ctx.lineTo(22, -67);
        ctx.lineTo(15, -51);
        ctx.bezierCurveTo(58, -65, 86, -23, 84, 54);
        ctx.lineTo(54, 34);
        ctx.lineTo(48, 57);
        ctx.lineTo(26, 42);
        ctx.lineTo(0, 83);
        ctx.closePath();
        ctx.stroke();
        ctx.fill();
        ctx.strokeStyle = '#a87026';
        ctx.lineWidth = 4;

        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            ctx.moveTo(20 + i * 4, -32);
            ctx.lineTo(50 + i * 6, 18 + i * 5);
            ctx.stroke();
        }

        ctx.restore();
    }

    ctx.fillStyle = '#c92239';
    ctx.fillRect(-21, -37, 42, 66);
    ctx.beginPath();

    for (let i = 0; i < 16; i++) {
        const angle = (i * Math.PI) / 8;
        const radius = i % 2 ? 13 : 27;
        ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius - 3);
    }

    ctx.closePath();
    ctx.fillStyle = '#fff9e8';
    ctx.fill();
    ctx.fillStyle = '#2d7190';
    ctx.beginPath();
    ctx.moveTo(-8, 2);
    ctx.lineTo(0, -11);
    ctx.lineTo(8, 2);
    ctx.fill();
};

export const sash = (builder, x, y, w, h, panes = 3, blind = false) => {
    const {box, metal, matte} = builder;
    box(matte, chalk, x, y, 0.113, w + 0.319, h + 0.294, 0.196);
    box(matte, 0x88_83_7d, x, y, 0.21, w + 0.06, h + 0.047, 0.049);
    box(blind ? matte : builder.glass, blind ? scarlet : 0x68_7d_8b, x, y, 0.242, w, h, 0.032);

    if (blind) {
        return;
    }

    for (let i = 0; i <= panes; i++) {
        box(metal, chalk, x + w * (i / panes - 0.5), y, 0.299, 0.058, h + 0.027, 0.073);
    }

    for (const dy of [-0.5, 0.231, 0.5]) {
        box(metal, chalk, x, y + h * dy, 0.304, w + 0.063, 0.063, 0.078);
    }

    box(metal, 0xd4_d5_d2, x, y - h / 2 - 0.157, 0.223, w + 0.421, 0.083, 0.392, 0, 0.117);
};

const applianceDoor = (builder, x, base) => {
    const {box, metal, matte, level} = builder;
    const blue = 0x16_48_b3;
    const height = 3.884 - base;
    const width = 3.746;
    const bar = height * 0.54 + base;
    box(matte, graphite, x, base + height / 2, 0.081, width + 0.164, height + 0.158, 0.077);

    for (const s of both) {
        const u = x + width * 0.25 * s;
        box(metal, blue, u, base + height / 2, 0.152, width * 0.5 - 0.023, height + 0.048, 0.094);
        box(builder.glass, 0x76_83_83, u, bar + 0.768, 0.218, 1.554, 1.472, 0.075);

        for (const offset of [-0.779, 0, 0.779]) {
            box(metal, 0xa9_ab_a8, u + offset, bar + 0.768, 0.276, 0.034, 1.486, 0.047);
        }

        for (const dy of [0.014, 1.512]) {
            box(metal, rim, u, bar + dy, 0.269, 1.587, 0.039, 0.037);
        }

        level(123);
        box(matte, graphite, u + s * 0.514, base + 0.965, 0.214, 0.579, 0.071, 0.047);
        box(metal, graphite, x + s * 0.098, base + 1.833, 0.254, 0.038, 0.61, 0.082);

        if (s < 0) {
            builder.orb(metal, chalk, u, base + 1.548, 0.232, 0.13, 0.13, 0.027, 12);

            box(metal, graphite, u, base + 1.548, 0.273, 0.052, 0.082, 0.021);
        } else {
            for (const a of [0, Math.PI * 0.25]) {
                box(metal, chalk, u, base + 1.548, 0.238, 0.166, 0.166, 0.024, 0, 0, a);
            }

            box(
                metal,
                0x96_62_38,
                u,
                base + 1.548,
                0.253,
                0.061,
                0.061,
                0.017,
                0,
                0,
                Math.PI * 0.25,
            );
        }

        level();
    }
};

export const buildTurnout = builder => {
    const {box, matte, metal, level} = builder;
    const floor = builder.ground;
    const z = -1.624;
    const span = 17.346;
    const spacing = span / 4;

    builder.pose(0, 0, z, 0, () => {
        box(matte, chalk, 0, 1.984, 0.031, span, 4.427, 0.059);

        for (let i = 0; i < 4; i++) {
            const x = (i - 1.5) * spacing;
            applianceDoor(builder, x, floor(x, z) - 0.057);
            sash(builder, x, 6.472, 2.434, 2.263);
            box(matte, chalk, x, 7.728, 0.172, 2.947, 0.147, 0.366);
            box(matte, chalk, x, 8.872, 0.128, 0.853, 0.914, 0.269);
            box(matte, 0x85_86_83, x, 8.872, 0.271, 0.608, 0.674, 0.046);
            level(133);

            for (let j = 0; j < 7; j++) {
                box(metal, 0x97_99_9a, x, 8.601 + j * 0.084, 0.31, 0.566, 0.033, 0.052, 0, 0.135);
            }

            level();
        }

        for (let i = 1; i < 4; i++) {
            const x = (i - 2) * spacing;
            box(matte, chalk, x, 2.375, 0.119, 0.422, 3.55, 0.29);
            box(builder.concrete, graphite, x, 0.204, 0.129, 0.474, 0.901, 0.313);
            box(metal, graphite, x, 0.979, 0.149, 0.554, 0.115, 0.349);
            box(builder.lamp, builder.light(0xff_f2_d8), x, 3.749, 0.275, 0.146, 0.119, 0.076);
        }

        // shallow projecting slab with a narrow metal balustrade above the doors
        box(metal, 0x99_9d_9d, 0, 4.248, 0.565, span, 0.138, 1.241);
        box(matte, 0xce_d0_ce, 0, 4.487, 0.565, span, 0.364, 1.153);
        box(metal, rim, 0, 4.716, 0.58, span, 0.094, 1.247);

        for (const y of [4.79, 4.997, 5.156]) {
            box(metal, rim, 0, y, 1.14, span, 0.038, 0.059);
        }

        level(175);

        for (let i = 0; i < 82; i++) {
            box(metal, 0xc3_c9_c9, (i - 40.5) * 0.212, 4.959, 1.153, 0.035, 0.426, 0.037);
        }

        level();
        const badge = builder.graphic('grabina-rescue-badge', 204, 212, drawBadge);
        badge.alphaTest = 0.405;
        builder.panel(badge, 0xff_ff_ff, 0, 8.559, 0.112, 1.632, 1.888);
    });
};

const plaque = (ctx, w, h) => {
    ctx.fillStyle = '#a92328';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#f2be61';
    ctx.lineWidth = 6;
    ctx.strokeRect(7, 7, w - 14, h - 14);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f8cb73';
    ctx.font = 'bold 41px Arial';
    ctx.fillText('МЧС РОССИИ', w / 2, 69, w * 0.93);
    ctx.font = 'bold 48px Arial';
    ctx.fillText('СПСЧ № 21', w / 2, 131, w * 0.93);
};

export const buildStationEntry = builder => {
    const {box, metal, matte, rod} = builder;

    const plate = builder.graphic('grabina-2', 312, 273, (ctx, w, h) => {
        ctx.fillStyle = '#faf7ed';
        ctx.fillRect(92, 0, 128, 127);
        ctx.fillRect(0, 144, w, h - 144);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#254475';
        ctx.font = 'bold 117px Arial';
        ctx.fillText('2', w / 2, 106);
        ctx.font = 'bold 51px Arial';
        ctx.fillText('ГРАБИНА', w / 2, 231);
    });

    plate.alphaTest = 0.425;
    builder.panel(plate, 0xff_ff_ff, -9.41, 3.246, 0.073, 1.012, 0.854);

    builder.panel(
        builder.graphic('rescue-unit-21', 342, 166, plaque),
        0xff_ff_ff,
        -9.41,
        2.346,
        0.084,
        0.912,
        0.449,
    );

    for (const s of both) {
        const x = -9.775 + s * 0.383;
        rod(metal, rim, [x, 3.928, 0.065], [x + s * 0.299, 5.331, 1.078], 0.052);

        builder.pose(
            x + s * 0.311,
            3.356,
            1.071,
            0.756,
            () =>
                buildCampusFlag(
                    builder,
                    0,
                    0,
                    0.212,
                    2.937,
                    s < 0 ? undefined : [0xf6_f5_f1, 0x1e_65_ad, 0x1e_65_ad],
                ),
            0.66,
        );
    }

    builder.pose(-8.673, 0, -0.806, -Math.PI / 2, () => {
        box(matte, chalk, 0, 1.66, 0.111, 1.361, 2.752, 0.201);
        box(metal, 0x6a_3a_33, 0, 1.627, 0.198, 1.086, 2.428, 0.122);
        box(metal, 0xbd_bf_ba, 0.349, 1.417, 0.28, 0.211, 0.045, 0.086);

        for (let i = 0; i < 3; i++) {
            box(
                builder.concrete,
                graphite,
                0,
                0.186 - i * 0.073,
                0.159 + i * 0.331,
                1.444,
                0.501 - i * 0.141,
                0.344,
            );
        }
    });

    for (const x of [-10.226, -9.509, -8.753]) {
        const y = x === -9.509 ? 13.384 : 12.682;
        box(metal, graphite, x, (9.632 + y) * 0.5, -1.092, 0.036, y - 9.632, 0.041);
        box(metal, rim, x, y - 0.534, -1.092, 0.525, 0.028, 0.052);
    }
};
