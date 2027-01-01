import {buildSmaltMosaic} from '../../../../../city/architecture/mosaics.js';

const iron = 0x63_59_4c;
const green = 0x83_b1_ac;
const rail = 0xa2_be_b2;

const drawDaisy = (ctx, east) => {
    const blue = '#718bd6';
    const gold = '#e6ce48';
    ctx.fillStyle = '#f0f3f5';
    ctx.fillRect(0, 0, 72, 72);
    ctx.translate(36, 36);
    ctx.fillStyle = east ? blue : gold;

    for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.ellipse(0, -22.3, 8.5, 12.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.clip();
        ctx.fillStyle = '#eef1ed';

        for (const x of [-3.35, 2.1]) {
            ctx.fillRect(x, -35, 1.3, 22);
        }

        ctx.restore();
        ctx.rotate(Math.PI / 3);
    }

    ctx.fillStyle = east ? gold : blue;
    ctx.beginPath();
    ctx.arc(0, 0, 11.3, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 4; i++) {
        ctx.fillStyle = '#acc5eb';
        ctx.fillRect(-36, -36, 12, 5);
        ctx.fillRect(-36, -36, 5, 12);
        ctx.rotate(Math.PI * 0.5);
    }
};

const buildDaisy = (builder, s) => {
    const art = buildSmaltMosaic(
        builder,
        `lesnaya-16-${s}`,
        72,
        72,
        ctx => drawDaisy(ctx, s > 0),
        0.518,
    );

    const x = s * 1.963;
    builder.box(builder.plaster, 0xc0_b1_96, x, 5.697, 0.036, 2.658, 2.658, 0.098);
    builder.panel(art, 0xff_ff_ff, x, 5.697, 0.093, 2.585, 2.585);
};

const buildFlight = (builder, x, y, z, endX, endY) => {
    const {box, metal, rod} = builder;
    const steps = 11;
    const run = (endX - x) / steps;
    const rise = (endY - y) / steps;

    for (let i = 0; i < steps; i++) {
        box(metal, 0x59_74_75, x + (i + 0.5) * run, y + (i + 0.5) * rise, z, 0.252, 0.051, 1.213);
    }

    for (const v of [z - 0.575, z + 0.575]) {
        rod(metal, green, [x, y - 0.087, v], [endX, endY - 0.087, v], 0.165, 0.092);
        rod(metal, iron, [x, y + 0.933, v], [endX, endY + 0.933, v], 0.054);
        builder.level(168);
        rod(metal, rail, [x, y + 0.126, v], [endX, endY + 0.126, v], 0.044);

        for (let i = 0; i <= steps; i++) {
            box(metal, rail, x + i * run, y + i * rise + 0.415, v, 0.032, 1.031, 0.034);
        }

        builder.level();
    }
};

const buildLandingRail = (builder, x, z, u, v, y) => {
    const {box, metal, rod} = builder;
    const n = Math.ceil(Math.hypot(u - x, v - z) / 0.212);
    rod(metal, iron, [x, y + 0.933, z], [u, y + 0.933, v], 0.049);
    builder.level(174);
    rod(metal, rail, [x, y + 0.173, z], [u, y + 0.173, v], 0.04);

    for (let i = 0; i <= n; i++) {
        box(
            metal,
            rail,
            x + ((u - x) * i) / n,
            y + 0.461,
            z + ((v - z) * i) / n,
            0.031,
            0.962,
            0.034,
        );
    }

    builder.level();
};

export const buildWingStair = (builder, s, base, top) => {
    const {box, metal, rod} = builder;
    const x = -s * 1.737;
    const landing = 4.123;
    const mid = (landing + base) * 0.5;
    const from = -s * 0.669;
    const to = s * 1.903;
    const end = s * 3.126;
    const rear = -s * 2.85;
    buildDaisy(builder, s);

    for (const y of [base + 0.172, landing]) {
        box(metal, iron, x, y + 1.106, 0.054, 1.209, 2.231, 0.082);
        box(metal, 0x8f_46_35, x, y + 1.095, 0.109, 1.123, 2.139, 0.058);
        box(metal, iron, x - s * 0.432, y + 1.033, 0.172, 0.051, 0.211, 0.087);
    }

    box(builder.concrete, 0xa0_a3_98, x, base - 0.068, 0.341, 1.51, 0.478, 0.717);
    box(metal, green, (from + rear) * 0.5, landing - 0.079, 0.621, 2.209, 0.151, 1.246);
    box(metal, green, (to + end) * 0.5, mid - 0.079, 1.264, 1.249, 0.151, 2.461);
    buildLandingRail(builder, rear, 0.071, rear, 1.202, landing);
    buildLandingRail(builder, rear, 1.202, from, 1.202, landing);
    buildLandingRail(builder, to, 0.056, end, 0.056, mid);
    buildLandingRail(builder, end, 0.056, end, 2.431, mid);
    buildLandingRail(builder, end, 2.431, to, 2.431, mid);
    buildFlight(builder, from, landing, 0.627, to, mid);
    buildFlight(builder, to, mid, 1.856, from, base + 0.073);

    for (const u of [rear + s * 0.126, from - s * 0.151, to + s * 0.135, end - s * 0.16]) {
        const isUpper = s * u < 0;
        const h = isUpper ? landing : mid;
        rod(metal, iron, [u, h - 1.153, 0.047], [u, h - 0.142, isUpper ? 1.154 : 2.357], 0.075);
    }

    builder.level(192);
    const ladder = -s * 3.014;

    for (const u of [ladder - 0.276, ladder + 0.276]) {
        box(
            metal,
            0x98_54_42,
            u,
            (top + landing) * 0.5 + 0.688,
            0.219,
            0.046,
            top - landing + 1.362,
            0.045,
        );

        rod(metal, iron, [u, top + 1.369, 0.219], [u, top + 1.369, -0.477], 0.046);
    }

    for (let i = 1; i <= 13; i++) {
        box(metal, 0x97_53_3f, ladder, landing + 0.323 * i, 0.213, 0.588, 0.043, 0.039);
    }

    builder.level();
};
