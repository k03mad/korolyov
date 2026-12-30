import {
    buildCondenser,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildSchoolVestibule} from '../../buildings/facades/campus.js';
import {
    tracedWalls,
    casements,
    rampFlight,
    buildOuterLadder,
} from '../../buildings/facades/civic-facades.js';
import {buildShopEntranceSteps} from '../../buildings/shops/storefronts.js';

const {PI} = Math,
    sides = [-1, 1];

const plaster = 0xee_ea_df;
const blush = 0xb3_6a_59;
const salmon = 0xc9_90_7c;
const terracotta = 0xc5_73_45;
const slate = 0x5d_55_52;
const base = 0xa9_88_77;
const ochre = 0xe8_be_8b;
const pitch = 3.928;
const entry = 10.423;

const sign = builder => {
    const {box, metal} = builder;
    box(metal, 0xb8_b8_b2, entry, 3.985, 10.054, 8.118, 0.964, 0.213);
    box(builder.porcelain, 0xff_ff_ff, entry, 3.983, 10.159, 8.02, 0.867, 0.041);

    const tooth = builder.graphic('dentistry', 144, 144, ctx => {
        ctx.fillStyle = '#fffcf6';
        ctx.fillRect(0, 0, 144, 144);
        ctx.fillStyle = '#324881';
        ctx.beginPath();
        ctx.moveTo(73, 23);
        ctx.bezierCurveTo(31, -3, 1, 29, 25, 73);
        ctx.bezierCurveTo(38, 99, 36, 140, 51, 134);
        ctx.bezierCurveTo(63, 132, 54, 76, 73, 71);
        ctx.bezierCurveTo(93, 76, 85, 138, 99, 134);
        ctx.bezierCurveTo(111, 132, 112, 91, 121, 73);
        ctx.bezierCurveTo(146, 19, 116, 3, 73, 23);
        ctx.fill();
    });

    builder.panel(tooth, 0xff_ff_ff, entry - 3.513, 3.974, 10.19, 0.743, 0.748);

    buildChannelLetters(
        builder,
        'НАША СТОМАТОЛОГИЯ',
        entry + 0.446,
        3.975,
        10.209,
        6.936,
        0.49,
        0x26_36_6c,
        0x59_64_88,
        0.054,
        1.219,
        false,
    );
};

// four arches above the eight bays sit on a separate cornice
const colonnade = builder => {
    const {box, metal, matte} = builder;
    box(matte, salmon, 0, 7.972, 8.689, 37.982, 8.671, 2.079);
    box(matte, terracotta, 0, 13.153, 8.514, 34.644, 2.744, 1.673);
    box(matte, plaster, 0, 14.256, 8.631, 34.967, 1.025, 1.829);

    for (let i = 0; i < 8; i++) {
        const u = pitch * (i - 3.5);

        casements(builder, u, 9.757, pitch - 0.492, 2, {
            n: 1,
            width: 2.739,
            height: 2.138,
            h: 3.568,
            base: 3.886,
            plinth: 0,
            cap: 0,
            tint: plaster,
            tile: wallFinish.render,
            kind: wallStyle.transom,
            seed: 0.629 * i,
        });

        arch(builder, u, 10.468, 9.99, pitch * 0.5 - 0.401, 0.231, {
            rim: blush,
            rise: 1.393,
            fill: plaster,
            width: 0.489,
            top: 0,
        });

        for (const s of sides) {
            box(matte, blush, u + s * (pitch * 0.5 - 0.162), 8.046, 9.834, 0.428, 7.923, 0.365);
        }

        if (i > 0 && i !== 6) {
            buildCondenser(builder, u + 1.016, 7.301, 9.913, -1, 0.88);

            if (i % 3 === 0) {
                buildCondenser(builder, u - 1.024, 7.291, 9.91, 1, 0.837);
            }
        }

        if (i > 4 || i === 0) {
            continue;
        }

        buildElevation(builder, {
            x: u,
            z: 7.887,
            w: pitch,
            n: 1,
            h: 3.541,
            base: 0.52,
            color: 0xc2_a6_92,
            tile: wallFinish.render,
            width: 2.497,
            height: 1.86,
        });
    }

    box(metal, slate, 0, 12.167, 9.932, 32.318, 0.165, 0.437);

    for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * pitch * 2;

        arch(builder, x, 12.226, 9.678, pitch - 0.687, 0.211, {
            rise: 1.178,
            width: 1.051,
            rim: ochre,
            fill: 0x53_73_87,
            top: 0,
            underside: terracotta,
        });

        for (const s of sides) {
            const u = x + s * (pitch - 0.091);
            box(matte, plaster, u, 13.473, 9.583, 0.328, 2.697, 0.367);
            box(metal, 0x77_6a_65, u, 14.848, 9.564, 0.434, 0.113, 0.509);
        }

        for (let k = -2; k <= 2; k++) {
            box(
                metal,
                plaster,
                x + 1.194 * k,
                12.577,
                9.513,
                0.078,
                1.18 - 0.171 * Math.abs(k),
                0.073,
            );
        }

        if (i > 0) {
            buildCondenser(builder, x + 0.223, 12.579, 9.413, 1, 0.854);
        }
    }

    for (const s of sides) {
        const u = s * 19.69;
        builder.drum(matte, plaster, u, 7.267, 7.544, 2.622, 15.557, 2.622, 28);
        builder.drum(metal, slate, u, 15.114, 7.544, 2.663, 0.148, 2.663, 28);
        builder.drum(builder.concrete, base, u, 0.1, 7.544, 2.658, 1.146, 2.658, 28);

        casements(builder, s * 16.576, 9.779, 1.821, 2, {
            n: 1,
            width: 1.452,
            base: 4.152,
            h: 3.791,
            height: 1.867,
            tint: 0xd2_91_77,
            plinth: 0,
            cap: 0.572,
        });

        box(matte, 0x97_63_51, s * pitch * 2.99, 2.005, 9.481, 0.324, 4.217, 0.402);
    }

    for (let i = -4; i <= 4; i += 2) {
        const x = pitch * i;
        box(matte, 0xab_74_5d, x, 1.826, 9.537, 0.49, 4.326, 0.778);
        box(builder.concrete, base, x, 0.278, 9.558, 0.592, 1.082, 0.854);
        box(matte, blush, x, 8.035, 9.92, 0.291, 8.432, 0.338);
        box(metal, slate, x, 11.878, 9.932, 0.627, 0.176, 0.466);
    }

    box(metal, 0x62_54_4b, 0, 3.761, 9.346, 32.066, 0.153, 1.816);

    buildShopBay(builder, entry, 7.976, 5.519, 0.576, 2.83, {
        n: 6,
        door: 2,
        leaves: 2,
        sill: 0,
        frame: plaster,
        transom: 2.296,
        id: 25,
    });

    buildShopBay(builder, -12.081, 7.968, 4.313, 0.568, 2.764, {
        n: 4,
        door: 1,
        leaves: 2,
        sill: 0,
        frame: plaster,
        id: 6,
    });

    for (const x of [entry, -12.081]) {
        builder.pose(x, 0, 7.895, 0, () =>
            buildShopEntranceSteps(builder, 0, 0.58, x > 0 ? 5.56 : 4.838, 0.583, 3, {
                porch: 2.341,
            }),
        );

        box(builder.lamp, builder.light(0xff_e6_bc), x, 3.652, 9.105, 1.343, 0.078, 0.467);
    }

    rampFlight(builder, 7.826, 0.586, 11.152, 7.422, 0.481, 1.339, PI * 0.5);
    box(builder.concrete, 0xa6_9b_8a, 7.649, 0.192, 11.188, 1.663, 0.761, 1.443);
    sign(builder);
    addAddressPlate(builder, 'Октябрьская', '5', 21.97, 2.812, 8.968);

    builder.pose(-0.824, 10.886, 9.921, -0.347, () => {
        builder.rod(metal, slate, [0, 0, 0], [0.124, 2.587, 0.81], 0.064, 0.064, 6);

        for (const [i, tint] of [0xff_ff_ff, 0x22_4b_89, 0xb8_3b_34].entries()) {
            const y = 2.541 - i * 0.286;

            const cloth = [0, 0.293].map(k =>
                Array.from({length: 11}, (_, j) => [
                    0.172 * j,
                    y - k - 0.027 * j,
                    0.798 + 0.12 * Math.sin(j * 1.011),
                ]),
            );

            builder.skin(matte, tint, cloth);
            builder.skin(matte, tint, cloth, true);
        }
    });
};

export const buildOktyabrskaya5Dentistry = (builder, building) => {
    tracedWalls(builder, building, 12.444, plaster, (i, w) => {
        if (i === 2) {
            casements(builder, -29.561, 0.171, 25.543, 3, {
                n: 7,
                base: 0.628,
                h: 3.661,
                width: 1.934,
                height: 2.279,
                cap: 0.851,
                tint: plaster,
                units: 0.122,
            });

            casements(builder, 29.571, 0.163, 25.527, 3, {
                n: 7,
                base: 0.633,
                h: 3.647,
                width: 1.893,
                height: 2.241,
                cap: 0.859,
                tint: plaster,
                pipe: true,
            });

            return;
        }

        casements(builder, 0, 0.144, w, 3, {
            h: 3.652,
            base: 0.63,
            cap: 0.863,
            width: i === 0 ? 2.395 : 1.727,
            height: 2.134,
            seed: i * 0.171,
            kind: wallStyle.transom,
            tint: plaster,
            tile: wallFinish.render,
            posts: i === 0 ? 0 : salmon,
            pipe: i === 0,
        });

        if (i === 0) {
            buildOuterLadder(builder, -24.29, 0.19, 12.438);
        }
    });

    buildSlateRoof(builder, building.w + 0.667, building.l + 0.714, 12.453, 2.212, 0x74_4b_3f, 4);
    colonnade(builder);

    buildSchoolVestibule(builder, -24.625, -7.849, PI, {
        steps: 5,
        w: 3.13,
        roof: 3.754,
        trims: salmon,
    });

    buildSchoolVestibule(builder, 31.677, -7.891, PI, {
        steps: 3,
        tint: plaster,
        w: 2.633,
        roof: 3.277,
    });
};
