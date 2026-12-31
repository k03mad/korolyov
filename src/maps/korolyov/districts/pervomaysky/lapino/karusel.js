import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildClassroomWindows, buildSchoolVestibule} from '../../../buildings/facades/campus.js';
import {casements, tracedWalls} from '../../../buildings/facades/civic-facades.js';
import {createSiteFrame} from '../../../landmarks/site-frames.js';
import {buildHelicalSlide} from '../../../parks/playgrounds/playground-equipment.js';
import {buildSpringRider} from '../../../streets/50-letiya-vlksm/youth-playground.js';
import {buildPreschoolPlayShelter} from '../../../streets/sadovaya/preschool-yard.js';

import {buildEstateNursery} from './estate-nursery.js';
import {
    entranceGates,
    estateFence,
    playShelters,
    slides,
    westFence,
    yardToys,
} from './karusel-plan.js';

const burgundy = 0x9f_24_32,
    green = 0x58_97_47,
    red = 0xd4_49_22,
    white = 0xe7_e6_df,
    yellow = 0xf6_c7_50;

const gable = (builder, x, w, center) => {
    const {box, metal} = builder;
    const inset = center ? yellow : green;
    const rim = center ? burgundy : yellow;

    for (let i = 0; i < 3; i++) {
        const span = w * (1 - i * 0.238);
        box(metal, rim, x, 7.672 + 0.416 * i, 0.102, span, 0.434, 0.294);
        box(metal, inset, x, 7.243 + 0.418 * i, 0.264, span, 0.463, 0.091);

        if (i < 2) {
            box(metal, red, x, 7.247 + 0.419 * i, 0.329, 1.145 - i * 0.525, 0.435, 0.078);
        }
    }
};

const redNursery = (builder, b) => {
    const {box, metal, matte} = builder;

    tracedWalls(builder, b, 7.713, red, (i, w) => {
        const front = i === 0;
        const n = front ? 10 : Math.max(1, Math.round(w / 3.292));
        const step = w / n;
        const x0 = -w * 0.5;

        for (let j = 0; j < n; j++) {
            const x = x0 + (j + 0.5) * step;
            const door = front && (j === 4 || j === 5);
            const pair = front && [1, 2, 7, 8].includes(j);
            const stripe = !front && j % 3 === 2;
            let col = red;

            if (door) {
                col = yellow;
            }

            if (pair) {
                col = green;
            }

            if (stripe) {
                col = burgundy;
            }

            buildClassroomWindows(builder, x, 0.071, step, 1, 2, {
                base: 0.639,
                h: 3.231,
                tile: wallFinish.slab,
                kind: wallStyle.transom,
                color: col,
                plinth: 0x5c_2c_3b,
                width: front ? 1.711 : 2.069,
                height: 1.824,
                cap: 0.617,
                seed: 1.741 * j,
            });

            if (!pair && !door) {
                box(matte, stripe ? yellow : burgundy, x, 3.876, 0.124, step, 1.357, 0.109);
            }

            builder.level(174);

            for (let k = 0; k < 4; k++) {
                box(
                    metal,
                    0x79_37_37,
                    x0 + step * (j + 0.25 * k),
                    3.876,
                    0.186,
                    0.014,
                    1.331,
                    0.018,
                );
            }

            builder.level();
        }

        if (front) {
            for (const s of [-1, 0, 1]) {
                gable(builder, s * step * 3, step * 2, s === 0);
            }

            buildSchoolVestibule(builder, 0, 0.213, 0, {
                base: 1.128,
                w: 5.775,
                roof: 4.434,
                steps: 4,
                span: 9.597,
                depth: 3.61,
                stoop: 2.438,
                tint: yellow,
                rail: true,
                flights: true,
                posts: true,
                trims: yellow,
            });

            for (let j = -5; j <= 5; j++) {
                const tone = [red, burgundy, green, yellow, yellow][(j + 6) % 5];
                box(metal, tone, j * 0.849, 4.182, 4.016, 0.846, 0.525, 0.091);
            }

            addAddressPlate(builder, 'Советская', b.number, w * 0.5 - 1.465, 3.86, 0.275);
            box(matte, white, 3.39, 2.035, 0.16, 1.308, 0.813, 0.114);
            builder.panel(builder.letters('КАРУСЕЛЬ'), burgundy, 3.39, 2.131, 0.227, 1.222, 0.237);
        }

        if (i === 3 || i === 6) {
            buildSchoolVestibule(builder, 0, 0.187, 0, {
                w: 2.869,
                steps: 4,
                base: 0.656,
                roof: 3.547,
                tint: yellow,
                solid: true,
                door: burgundy,
                depth: 1.908,
            });
        }

        box(metal, white, w * 0.5 - 0.053, 4.072, 0.154, 0.147, 7.318, 0.169);
    });
};

const cottages = (builder, b) => {
    const old = b.id === 9668;
    const door = old ? 1 : 11;
    const offset = old ? -3.875 : -0.479;
    const h = b.height;

    tracedWalls(builder, b, h, 0xa0_92_71, (i, w) => {
        casements(builder, 0, 0.073, w, b.levels, {
            n: Math.max(1, Math.round(w / 3.64)),
            h: (h - 0.922) / b.levels,
            base: 0.551,
            tint: old ? 0xb7_a0_78 : 0x8c_82_66,
            tile: old ? wallFinish.weathered : wallFinish.siding,
            height: 1.796,
            width: 1.397,
            kind: wallStyle.transom,
            cap: 0.361,
        });

        if (i === door) {
            buildSchoolVestibule(builder, offset, 0.248, 0, {
                w: 2.658,
                solid: true,
                steps: old ? 3 : 2,
                base: old ? 0.493 : 0.348,
                tint: 0x9d_79_58,
                door: 0x54_42_38,
                roof: 3.317,
                depth: 1.724,
            });

            addAddressPlate(builder, 'Советская', b.number, offset + 3.064, 3.327, 0.271);
        }
    });

    if (old) {
        buildHippedRoof(builder, b.w + 0.083, b.l + 0.33, h + 0.124, {
            lift: 2.429,
            hip: 5.882,
            tint: 0x85_87_8a,
            guards: false,
            flues: 2,
        });
    } else {
        builder.pose(-0.787, 0, -4.019, 0, () =>
            buildHippedRoof(builder, 17.705, 11.347, h + 0.068, {
                lift: 1.635,
                hip: 4.051,
                tint: 0x75_69_60,
                guards: false,
            }),
        );

        builder.pose(3.62, 0, 4.56, Math.PI * 0.5, () =>
            buildHippedRoof(builder, 13.497, 10.479, h + 0.084, {
                lift: 1.978,
                hip: 3.344,
                tint: 0x75_69_60,
                guards: false,
            }),
        );
    }
};

const hoarding = (builder, n, turquoise) => {
    const {box, metal} = builder;
    const w = turquoise ? 96.92 / n : 144.212 / n;

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5 - n * 0.5) * w;
        const ground = builder.ground(x, 0);
        box(metal, 0x30_51_4c, x, ground + 1.052, 0, w + 0.022, 2.398, 0.159);
        box(metal, 0x75_6a_5b, x + w * 0.5, ground + 1.114, 0, 0.09, 2.551, 0.259);
        box(metal, 0x78_6f_5e, x, ground + 2.236, 0, w + 0.019, 0.068, 0.205);

        if (!turquoise) {
            continue;
        }

        builder.level(119);

        for (let j = 0; j < 20; j++) {
            const u = x + w * ((j + 0.5) / 20 - 0.5);

            if (i % 7 !== 2 && j > i % 3 && j < 20 - (i % 4)) {
                const h = 1.124 + 0.531 * Math.cos(i * 0.437) + Math.sin(u * 19.664) * 0.141;

                box(
                    metal,
                    0x43_7d_7e,
                    u,
                    ground + 1.218 + Math.sin(j * 0.861) * 0.05,
                    0.086,
                    w / 20 + 0.004,
                    h,
                    0.022,
                );
            }

            box(metal, 0x3c_54_53, u, ground + 1.11, 0.102, 0.034, 2.194, 0.046);
        }

        builder.level();
    }
};

const entrance = builder => {
    for (const s of [-1, 1]) {
        builder.box(builder.metal, 0x24_51_3d, s * 3.743, 0.877, 0, 0.189, 2.309, 0.192);
        builder.box(builder.metal, 0x26_5b_42, s * 3.396, 1.655, 0, 0.765, 0.544, 0.179);
        builder.panel(builder.letters('КАРУСЕЛЬ'), white, s * 3.396, 1.648, 0.098, 0.673, 0.174);
    }
};

export const registerKarusel = (block, site) => {
    block(9649, buildEstateNursery);
    block(9647, redNursery);
    block(9668, cottages);
    block(9669, cottages);

    for (const [i, p] of playShelters.entries()) {
        site(
            createSiteFrame(...p),
            builder => buildPreschoolPlayShelter(builder, i % 2 ? 0xa1_33_32 : 0x49_92_50),
            222,
            5,
        );
    }

    for (const [i, p] of yardToys.entries()) {
        site(createSiteFrame(...p), builder => buildSpringRider(builder, 0.176, i % 2), 176, 2);
    }

    for (const [i, p] of slides.entries()) {
        site(createSiteFrame(...p), builder => buildHelicalSlide(builder, i === 1), 264, 5);
    }

    for (const p of entranceGates) {
        site(createSiteFrame(...p), entrance, 218, 4);
    }

    site(createSiteFrame(...westFence), builder => hoarding(builder, 32, true), 339, 52);
    site(createSiteFrame(...estateFence), builder => hoarding(builder, 48, false), 339, 76);
};
