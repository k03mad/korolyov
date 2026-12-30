import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';
import {buildGardenTable} from '../../../../city/shops/summer-terrace.js';
import {buildSchoolVestibule} from '../../buildings/facades/campus.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';
import {buildBouquetDisplay} from '../tereshkovoy/flower-shop.js';

const {PI} = Math,
    sides = [-1, 1];

const plaster = 0xee_d6_aa;
const plum = 0x67_27_39;
const stone = 0x8c_82_75;
const anthracite = 0x38_3c_40;
const cream = 0xec_e9_df;

// two separate glazed shops share the graphite fascia facing the school
const cornerCafe = builder => {
    const {box, metal, matte} = builder;
    const w = 10.677;
    box(matte, anthracite, 0, 1.512, 0, w, 3.892, 5.557);
    box(metal, 0x53_60_69, 0, 3.497, 0, w + 0.12, 0.114, 5.717);
    box(metal, 0x74_74_73, 0, 3.576, 0, w - 0.239, 0.078, 5.417);

    for (const s of sides) {
        const u = s * 2.613;

        buildShopBay(builder, u, 2.822, 4.953, 0.129, 2.626, {
            n: 5,
            door: s < 0 ? 2 : 1,
            leaves: 1,
            sill: 0.062,
            frame: anthracite,
            id: s < 0 ? 11 : 8,
        });

        buildChannelLetters(
            builder,
            s < 0 ? 'КОФЕЙНЯ' : 'ЦВЕТЫ',
            u,
            3.077,
            2.839,
            s < 0 ? 2.492 : 1.923,
            0.388,
            cream,
            anthracite,
            0.057,
        );

        box(metal, 0x6d_67_61, u - 0.36, 0.032, 3.069, 1.445, 0.267, 0.623);

        builder.pose(s * (w * 0.5 + 0.027), 0, 0, -s * PI * 0.5, () => {
            for (let j = -9; j <= 9; j++) {
                box(metal, 0x50_59_60, j * 0.278, 1.67, 0.022, 0.021, 3.397, 0.062);
            }

            buildShopBay(builder, -0.627, 0.072, 3.283, 0.487, 2.142, {
                n: 3,
                frame: anthracite,
                id: s < 0 ? 8 : 11,
                sill: 0.134,
            });
        });
    }

    for (const x of [-4.479, -0.667]) {
        buildShowcase(builder, x < -2 ? 12 : 14, x, 1.655, 2.938, 0.811, 0.887);
    }

    buildShowcase(builder, 15, 4.042, 1.647, 2.933, 1.553, 1.792);
    box(matte, 0x8e_57_3d, -2.564, 2.595, 3.368, 3.348, 0.094, 1.122, 0, 0.289);
    box(metal, 0x63_39_29, -2.566, 2.392, 3.914, 3.349, 0.15, 0.104);

    const badge = builder.graphic('family-espresso', 143, 143, ctx => {
        ctx.fillStyle = '#353e46';
        ctx.fillRect(0, 0, 143, 143);
        ctx.translate(71, 71);
        ctx.fillStyle = '#cca96a';
        ctx.beginPath();
        ctx.arc(0, 0, 69, 0, 2 * PI);
        ctx.fill();
        ctx.strokeStyle = '#654127';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(0, 0, 54, 0, 2 * PI);
        ctx.stroke();
        ctx.rotate(0.471);
        ctx.fillStyle = '#453427';
        ctx.beginPath();
        ctx.ellipse(0, 0, 23, 37, 0, 0, PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#e2ce9c';
        ctx.beginPath();
        ctx.moveTo(-2, -33);
        ctx.bezierCurveTo(-16, -11, 16, 15, 2, 34);
        ctx.stroke();
    });

    builder.panel(badge, 0xff_ff_ff, -4.463, 3.077, 2.851, 0.633, 0.642);

    for (const s of sides) {
        builder.pose(-4.577, 2.311, 3.349, s * PI * 0.5, () =>
            builder.panel(badge, 0xff_ff_ff, 0, 0, 0.055, 0.562, 0.563),
        );
    }

    box(metal, stone, -4.586, 2.686, 3.168, 0.052, 0.036, 0.721);
    box(metal, stone, -4.586, 2.582, 3.369, 0.053, 0.224, 0.056);
    box(matte, 0x46_3b_32, 2.962, 0.318, 3.078, 2.28, 0.627, 0.516);
    builder.level(102);

    for (let j = 0; j < 5; j++) {
        buildBouquetDisplay(builder, 2.071 + 0.45 * j, 0.736, 3.099, 7, j % 2);
    }

    builder.level();
    buildGardenTable(builder, -1.534, 4.373, 0, {tone: 0x17_5c_44, seat: 0x25_82_58, at: 0.221});
};

// the stepped east wing is faced with ochre panels and wine-coloured bands
export const buildOktyabrskaya5Shops = (builder, building) => {
    const {box, metal, matte} = builder;

    tracedWalls(builder, building, 13.763, plaster, (i, w) => {
        const n = Math.max(1, Math.round(w / 3.468));

        casements(builder, 0, 0.137, w, 4, {
            h: 3.093,
            base: 1.027,
            cap: 0.373,
            n,
            width: 1.476,
            height: 1.632,
            tint: plaster,
            tile: wallFinish.squares,
            plinth: plum,
            kind: wallStyle.flat,
            seed: building.seed + i * 0.231,
            pipe: i === 1 || i === 5,
        });

        for (let k = 0; k <= n; k += 2) {
            const x = w * (k / n - 0.5);
            box(matte, plum, x, 6.796, 0.148, 0.408, 13.713, 0.246);

            if (!k && w > 16) {
                buildRainPipe(builder, x + 0.523, 13.737, 0.342);
            }
        }

        for (let k = 0; k < n; k++) {
            const x = w * ((k + 0.5) / n - 0.5);

            if (k % 3 === 0) {
                buildCondenser(builder, x + 0.973, 7.049, 0.174, 1, 0.829);
            }

            if (k % 4 === 1) {
                buildCondenser(builder, x - 0.883, 10.073, 0.176, -1, 0.67);
            }

            builder.level(116);

            for (let j = -3; j <= 3; j++) {
                box(metal, 0x64_5e_54, x + j * 0.165, 2.542, 0.21, 0.019, 1.601, 0.037);
            }

            box(metal, stone, x, 2.459, 0.218, 1.317, 0.04, 0.038);
            builder.level();
        }

        box(metal, 0x76_50_4c, 0, 13.79, 0.215, w + 0.384, 0.191, 0.447);
    });

    builder.pose(-15.53, 0, -4.615, 0, () =>
        buildSlateRoof(builder, 31.24, 12.668, 13.79, 2.226, 0x9b_50_3d, 2),
    );

    builder.pose(14.638, 0, 4.217, 0, () =>
        buildSlateRoof(builder, 32.542, 13.809, 13.79, 2.499, 0x8a_52_3a, 2),
    );

    buildSchoolVestibule(builder, 1.914, 10.914, 0, {
        steps: 5,
        w: 3.714,
        span: 5.598,
        posts: true,
        roof: 4.246,
        trims: plaster,
        tint: plum,
        shade: plum,
        rail: true,
    });

    buildSchoolVestibule(builder, -20.622, 1.634, 0, {
        steps: 5,
        w: 2.762,
        posts: true,
        roof: 4.293,
        trims: plaster,
        depth: 2.268,
        rail: true,
    });

    builder.pose(-29.215, builder.ground(-29.215, 29.692), 29.692, PI * 0.5, () =>
        cornerCafe(builder),
    );
};
