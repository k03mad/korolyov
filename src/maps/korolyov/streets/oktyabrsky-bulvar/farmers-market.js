import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildCargoDoor,
    buildChainLetters,
    buildCladding,
    buildEntryLights,
    rectangle,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildChizhikSign} from '../../../../city/shops/chizhik.js';
import {getStoreMaterial} from '../../../../city/shops/interior-glass.js';

const white = 0xef_e9_d8;
const brass = 0xc9_ae_71;
const ash = 0x69_6b_68;
const lightStone = 0xe0_d5_bd;

const basalt = 0x8e_80_72,
    wood = 0x66_54_4a;

const hip = 7.849,
    ridge = 9.39;

// a trapezium of darkened glass bounded by two inclined jambs
const diamond = (builder, left, right, topLeft, topRight, z, id, lo = 0.849, hi = 6.997) => {
    const m = getStoreMaterial(builder.w);

    const l = Math.min(left, topLeft),
        r = Math.max(right, topRight);

    const h = hi - lo,
        w = r - l;

    const pt = (x, t) => [x, lo + h * t, z, (x - l) / w, t];

    builder.part(m, 'room', [w, h, id, 3.682], () =>
        builder.skin(m, 0x99_8e_88, [
            [pt(left, 0), pt(right, 0)],
            [pt(topLeft, 1), pt(topRight, 1)],
        ]),
    );

    const a = topLeft - left,
        b = topRight - right;

    builder.line(
        builder.metal,
        white,
        [
            [left, lo, z + 0.05],
            [right, lo, z + 0.05],
            [topRight, hi, z + 0.05],
            [topLeft, hi, z + 0.05],
            [left, lo, z + 0.05],
        ],
        0.109,
        0.115,
    );

    // clip each mullion in the window plane before it is added to the batch
    for (const s of [-1, 1]) {
        const q = s * h * 0.818;

        for (let x = l - h; x <= r + h; x += 1.814) {
            let t0 = 0,
                t1 = 1;

            const crop = (span, rate) => {
                if (Math.abs(rate) < 1e-5) {
                    if (span < 0) {
                        t0 = 2;
                    }
                } else if (rate > 0) {
                    t0 = Math.max(t0, -span / rate);
                } else {
                    t1 = Math.min(t1, -span / rate);
                }
            };

            crop(x - left, q - a);
            crop(right - x, b - q);

            if (t0 > t1 - 0.006) {
                continue;
            }

            builder.rod(
                builder.metal,
                white,
                [x + t0 * q, lo + t0 * h, z + 0.085],
                [x + t1 * q, lo + t1 * h, z + 0.085],
                0.074,
                0.095,
            );
        }
    }
};

const diagonalSlit = (builder, x, z, w, a, h = 1.006) => {
    builder.pose(
        x,
        4.114,
        z,
        0,
        () => {
            const n = Math.ceil(w / 1.968);
            builder.box(builder.metal, white, 0, 0, 0, w + 0.368, h + 0.386, 0.188);
            builder.box(builder.glass, 0x35_2f_34, 0, 0, 0.136, w, h, 0.166);

            for (let i = 1; i < n; i++) {
                builder.box(
                    builder.metal,
                    white,
                    w * (i / n - 0.5),
                    0,
                    0.237,
                    0.061,
                    h + 0.071,
                    0.091,
                );
            }
        },
        1,
        0,
        a,
    );
};

const eaves = (builder, w) => {
    const {box, metal} = builder;
    const rise = ridge - hip;
    const angle = Math.atan2(rise, w * 0.5);
    const half = 0.5 * w;

    builder.skin(builder.matte, lightStone, [
        [
            [-half, hip - 0.081, 0.004],
            [0, hip - 0.081, 0.004],
            [half, hip - 0.081, 0.004],
        ],
        [
            [-half, hip, 0.004],
            [0, ridge, 0.004],
            [half, hip, 0.004],
        ],
    ]);

    for (const s of [-1, 1]) {
        const len = Math.hypot(w * 0.5, rise);

        box(
            metal,
            brass,
            w * 0.25 * s,
            (hip + ridge) * 0.5 - 0.346,
            0.196,
            len + 0.473,
            0.814,
            0.689,
            0,
            0,
            -s * angle,
        );

        box(
            metal,
            0x9c_89_5c,
            w * 0.25 * s,
            (hip + ridge) * 0.5 + 0.081,
            0.203,
            len + 0.531,
            0.081,
            0.732,
            0,
            0,
            -s * angle,
        );

        builder.level(226);

        for (let k = 0; k < 15; k++) {
            const t = k / 15;

            box(
                metal,
                0x9d_8b_63,
                w * 0.5 * s * t,
                ridge - rise * t - 0.343,
                0.558,
                0.018,
                0.796,
                0.015,
            );
        }

        builder.level();
    }
};

const marketName = (builder, x, y, z, w) => {
    buildChannelLetters(builder, 'ФЕРМЕРСКИЕ', x, y, z, w, 0.662, 0x14_91_58, 0x16_44_31, 0.113);

    buildChannelLetters(
        builder,
        'РЯДЫ',
        x + w * 0.298,
        y - 0.803,
        z,
        w * 0.407,
        0.663,
        0x14_91_58,
        0x17_47_35,
        0.112,
    );
};

const door = (builder, x, y, width, id) => {
    const {box, metal} = builder;

    buildShopBay(builder, x, 0.211, width, y, 2.699, {
        n: Math.round(width / 1.129),
        door: width > 5 ? 1 : 0,
        leaves: 2,
        frame: white,
        sill: 0.049,
        id,
        tint: 0xa6_9d_93,
        transom: 2.331,
    });

    box(metal, ash, x, y + 2.764, 0.993, width + 0.933, 0.179, 2.343, 0, 0.06);
    box(metal, 0x37_35_33, x, y + 2.724, 2.139, width + 0.948, 0.29, 0.118);
    buildEntryLights(builder, x, y + 2.634, 1.779, width, Math.round(width / 1.971));

    for (const s of [-1, 1]) {
        const u = x + s * (width * 0.5 - 0.219);
        builder.rod(metal, ash, [u, y + 3.696, 0.186], [u, y + 2.807, 1.994], 0.078, 0.075);
    }
};

const metalGray = 0xc7_c8_c2;

const front = (builder, sign) => {
    const {box, metal} = builder;
    diamond(builder, -14.034, -5.736, -14.028, -10.761, 0.165, 11);
    diamond(builder, 6.672, 14.265, 11.692, 14.265, 0.165, 16);
    builder.pose(7.783, 1.204, 0, 0, () => diagonalSlit(builder, 0, 0.173, 4.762, 0.878, 0.889));
    door(builder, 2.888, 0.563, 8.807, 16);
    buildStoop(builder, 3.647, 0.11, 8.138, 0.551, 3, 0.157, 1.259);
    box(builder.granite, basalt, -3.104, 0.126, 1.043, 5.425, 0.308, 1.517, 0, 0, 0.094);

    for (const v of [0.337, 1.778]) {
        builder.rod(metal, metalGray, [-5.776, 0.969, v], [-0.418, 1.461, v], 0.052);

        for (let k = 0; k < 5; k++) {
            box(metal, metalGray, -5.612 + k * 1.268, 0.566 + k * 0.112, v, 0.064, 0.911, 0.059);
        }
    }

    buildChainLetters(builder, 'fix', 1.198, 5.956, 0.246, 6.345, 1.177);
    buildChizhikSign(builder, -5.878, 6.199, 0.252, 4.736, 0.823);
    buildChainLetters(builder, 'ozon', -5.927, 4.63, 0.233, 4.788, 0.779);
    sign(0, -5.771, 3.719, 0.238, 4.454, 0.659);
    addAddressPlate(builder, 'Октябрьский бульвар', '14А', -12.269, 7.472, 0.602);
};

export const buildOktyabrskiy14AFarmersMarket = (builder, building) => {
    const {box, metal} = builder;

    const {w} = building,
        d = building.l;

    const sign = buildStoreStrips(builder, 'october-market', [
        'ymarket',
        ['XL ЦВЕТЫ', '28462f', 'f1d8ae'],
        ['WESTERN COFFEE', '272621', 'faf5eb'],
    ]);

    buildArcadeShell(
        builder,
        rectangle(w, d),
        hip,
        lightStone,
        (i, len, y) => {
            buildCladding(
                builder,
                0,
                0.119,
                len,
                0,
                hip - 0.284,
                lightStone,
                1.099,
                1.048,
                0xb7_af_9b,
            );

            buildCladding(
                builder,
                0,
                0.145,
                len,
                y - 0.182,
                0.757,
                0xad_9b_83,
                1.104,
                0.953,
                basalt,
            );

            eaves(builder, len);

            for (const s of [-1, 1]) {
                buildCladding(
                    builder,
                    s * (len * 0.5 - 0.671),
                    0.549,
                    1.492,
                    -0.048,
                    7.558,
                    brass,
                    1.529,
                    0.846,
                    0xb5_a3_75,
                );
            }

            if (i === 3) {
                front(builder, sign);
            } else if (i === 0) {
                diamond(builder, -13.636, -1.082, -13.622, -6.016, 0.165, 16);
                diamond(builder, 4.718, 15.284, 9.641, 15.284, 0.165, 3);
                marketName(builder, -0.757, 6.431, 0.161, 7.946);
                door(builder, 0.247, 0.206, 3.472, 11);
                sign(2, 0.259, 3.004, 2.256, 3.748, 0.387);
                box(builder.matte, basalt, 0.149, 0.063, 0.862, 3.801, 0.237, 1.677, 0, 0.11);
                sign(1, -8.791, 3.947, 0.289, 3.992, 0.712);
            } else if (i === 2) {
                diagonalSlit(builder, -0.791, 0.163, 19.718, -0.313);
                diagonalSlit(builder, 11.917, 0.171, 5.944, 1.036, 0.783);

                for (let j = 0; j < 4; j++) {
                    buildAirConditioner(builder, -11.982 + j * 1.146, 1.102, 0.213);
                }
            } else {
                diamond(builder, -13.601, -6.038, -13.601, -11.047, 0.17, 3);
                marketName(builder, -0.788, 6.421, 0.159, 7.722);
                door(builder, -5.846, 0.171, 3.383, 16);
                buildCargoDoor(builder, 9.964, 0.174, 3.342, y + 0.217, 3.216, 0x78_77_77);

                for (let k = 0; k < 3; k++) {
                    buildAirConditioner(builder, 3.377 + k * 1.117, 4.386, 0.184);
                }
            }
        },
        brass,
    );

    // two intersecting roof ridges over the corner glazing
    const roof = 0x74_77_75;

    const a = w * 0.5,
        h = d * 0.5;

    for (const s of [-1, 1]) {
        box(
            metal,
            roof,
            s * a * 0.5,
            (ridge + hip) * 0.5,
            0,
            Math.hypot(ridge - hip, a) + 0.093,
            0.131,
            d + 0.281,
            0,
            0,
            -s * Math.atan2(ridge - hip, a),
        );

        box(
            metal,
            roof,
            0,
            (ridge + hip) * 0.5,
            s * h * 0.5,
            w + 0.276,
            0.133,
            Math.hypot(ridge - hip, h) + 0.093,
            0,
            s * Math.atan2(ridge - hip, h),
        );
    }

    for (const x of [-11.56, -8.17, 8.772, 11.532]) {
        box(metal, ash, x, 9.016, 6.047, 2.044, 1.147, 1.446);
        box(metal, brass, x, 9.618, 6.047, 2.192, 0.154, 1.597);
    }

    for (const z of [-8.764, 8.614]) {
        box(metal, wood, 0, 9.443, z, 0.172, 0.184, 11.141);
    }
};
