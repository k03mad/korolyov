import {buildChannelLetters} from './channel-letters.js';
import {buildShowcase} from './showcase.js';
import {buildGardenTable, buildFlowerPot, buildParasol} from './summer-terrace.js';

const iron = 0x32_35_32,
    steel = 0x9c_a5_a5,
    white = 0xf4_f3_ea;

export const PINE = 0x20_43_38;

export const pointLogo = (builder, x, y, z, size = 1) => {
    builder.pose(
        x,
        y,
        z,
        0,
        () => {
            builder.pose(
                -0.526,
                -0.219,
                0,
                0,
                () => {
                    builder.drum(builder.metal, 0x79_30_1d, 0, 0, 0, 0.226, 0.122, 0.226, 16);

                    builder.drum(
                        builder.lamp,
                        builder.light(0xde_36_17),
                        0,
                        0.068,
                        0,
                        0.218,
                        0.019,
                        0.218,
                        16,
                    );
                },
                1,
                Math.PI * 0.5,
            );

            for (const u of [-0.134, 0.426]) {
                builder.box(builder.metal, 0x82_3c_1b, u, 0, 0, 0.324, 1.017, 0.128, 0, 0, 0.488);

                builder.box(
                    builder.lamp,
                    builder.light(0xff_66_17),
                    u,
                    0,
                    0.073,
                    0.309,
                    1.013,
                    0.028,
                    0,
                    0,
                    0.488,
                );
            }
        },
        size,
    );
};

export const pointSign = (builder, x, y, z, w, logo = true) => {
    const k = w / 8.362;

    if (logo) {
        pointLogo(builder, x - 3.483 * k, y, z + 0.082, 0.914 * k);
    }

    buildChannelLetters(
        builder,
        'ВКУСНО',
        x - 1.153 * k,
        y,
        z,
        2.214 * k,
        0.478 * k,
        white,
        iron,
        0.108,
    );

    builder.box(
        builder.lamp,
        builder.light(white),
        x + 0.314 * k,
        y,
        z + 0.078,
        0.516 * k,
        0.087 * k,
        0.076,
    );

    buildChannelLetters(
        builder,
        'И ТОЧКА',
        x + 2.381 * k,
        y,
        z,
        3.349 * k,
        0.478 * k,
        white,
        iron,
        0.108,
    );
};

// two rows of fixed four-seat tables on either side of the umbrella's rear foot
export const pointPatio = (builder, x, z, y, n = 2) => {
    const w = n * 4.039 + 0.481;
    builder.box(builder.matte, 0x73_63_56, x, y - 0.137, z, w, 0.263, 4.228);

    for (let i = 0; i < n; i++) {
        const u = x + (i - (n - 1) * 0.5) * 4.039;
        buildParasol(builder, u, z, y, {cover: PINE, sign: '', edge: iron, r: 1.886});

        for (const d of [-0.947, 0.947]) {
            buildGardenTable(builder, u + d, z - 0.729, y, {
                at: Math.PI * 0.5,
                oval: true,
                tone: iron,
                seat: 0xb9_96_74,
            });

            buildGardenTable(builder, u + d, z + 0.955, y, {
                at: Math.PI * 0.5,
                oval: true,
                tone: iron,
                seat: 0xb9_96_74,
            });

            buildFlowerPot(builder, u + d, z + 1.995, y, 0, 1.654, PINE);
        }
    }

    for (const s of [-1, 1]) {
        for (const v of [-1.483, 0, 1.486]) {
            buildFlowerPot(builder, x + s * (w * 0.5 - 0.062), z + v, y, 1.571, 1.361, iron);
        }
    }
};

export const buildMenuStand = (builder, x, y, z, a = 0) => {
    builder.pose(x, y, z, a, () => {
        builder.box(builder.concrete, steel, 0, 0.065, 0, 2.023, 0.254, 0.786);
        builder.box(builder.metal, iron, 0, 1.347, 0, 1.865, 2.537, 0.277);
        builder.box(builder.metal, PINE, 0, 2.69, 0.048, 2.047, 0.212, 0.749);

        for (let i = 0; i < 3; i++) {
            const u = (i - 1) * 0.574;
            buildShowcase(builder, 8 + i, u, 1.956, 0.145, 0.534, 0.614);
            buildShowcase(builder, 10 + i, u, 1.117, 0.145, 0.534, 0.714);

            builder.panel(
                builder.letters(['СЭНДВИЧИ', 'КУРИЦА', 'КАРТОФЕЛЬ'][i]),
                builder.light(white),
                u,
                1.56,
                0.166,
                0.516,
                0.105,
            );
        }

        pointLogo(builder, 0, 0.414, 0.166, 0.291);
        builder.box(builder.metal, PINE, 1.398, 0.907, 0, 0.36, 1.944, 0.519);
        builder.box(builder.matte, 0x19_1d_1b, 1.398, 1.574, 0.282, 0.312, 0.508, 0.095);

        for (let i = 0; i < 6; i++) {
            builder.box(builder.metal, steel, 1.398, 1.433 + 0.05 * i, 0.334, 0.207, 0.013, 0.028);
        }
    });
};

// the circular version is still fitted to both signs at the avenue restaurant
export const burgerDisc = (builder, x, y, z, size) => {
    const disc = builder.graphic(
        'avenue-burger-sign',
        384,
        384,
        ctx => {
            ctx.translate(192, 192);
            ctx.rotate(-0.246);
            ctx.beginPath();
            ctx.arc(0, 0, 188, 0, Math.PI * 2);
            ctx.fillStyle = '#153c86';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(7, -8, 172, 0, Math.PI * 2);
            ctx.fillStyle = '#fff9da';
            ctx.fill();

            for (const dir of [-1, 1]) {
                ctx.save();
                ctx.translate(7, -7);
                ctx.scale(1, dir);
                ctx.fillStyle = '#ed9621';
                ctx.beginPath();
                ctx.moveTo(-124, 89);
                ctx.quadraticCurveTo(0, 67, 124, 89);
                ctx.bezierCurveTo(81, 182, -83, 182, -124, 89);
                ctx.fill();
                ctx.restore();
            }

            ctx.fillStyle = '#bd1e22';
            ctx.textAlign = 'center';
            ctx.font = '900 91px Arial';
            ctx.fillText('BURGER', 6, -14, 294);
            ctx.font = '900 101px Arial';
            ctx.fillText('KING', 6, 62, 256);
        },
        true,
    );

    builder.orb(builder.metal, 0x24_3b_62, x, y, z, size * 0.5, size * 0.5, 0.135, 24);
    builder.panel(disc, builder.light(white), x, y, z + 0.142, size, size);
};

export const buildBurgerSign = (builder, x, y, z, w, logo = true) => {
    const h = w * (logo ? 0.083 : 0.094);

    if (logo) {
        burgerDisc(builder, x - w * 0.443, y, z, h * 1.711);
    }

    buildChannelLetters(
        builder,
        'БУРГЕР КИНГ',
        logo ? x + w * 0.087 : x,
        y,
        z,
        w * (logo ? 0.82 : 1),
        h,
        white,
        iron,
        0.138,
    );
};
