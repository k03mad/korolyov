import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {mat} from '../../../../city/furniture/sports-ground.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildSchoolRoof} from '../../buildings/facades/campus.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';
import {buildGymnasticRingStation} from '../../parks/playgrounds/outdoor-fitness.js';
import {
    buildClimbingFrame,
    buildHelicalSlide,
    buildPlaygroundSwings,
} from '../../parks/playgrounds/playground-equipment.js';

import {
    fitnessCorner,
    schoolTraining,
    stadiumGate,
    stadiumPlay,
    trackOrigin,
} from './stadium-plan.js';
import {buildStadiumTrack} from './stadium-track.js';

const cream = 0xdd_af_85;
const white = 0xed_ed_e4;
const steel = 0x70_79_74;
const royal = 0x2d_48_70;
const fuchsia = 0xb0_29_80;

const youthCentre = (builder, b) => {
    const {box, metal, matte, panel, letters} = builder;

    tracedWalls(builder, b, b.height, cream, (i, w) => {
        casements(builder, 0, 0.07, w, 2, {
            n: i === 3 ? 4 : 8,
            width: i === 3 ? 0 : 1.817,
            height: 2.315,
            base: 0.542,
            h: 4.372,
            tint: cream,
            tile: wallFinish.silicate,
            kind: wallStyle.transom,
            plinth: 0x78_73_6c,
            cap: 0.79,
            pipe: i !== 3,
        });

        if (i !== 3) {
            if (i === 2) {
                box(metal, 0x68_48_3a, 3.669, 1.333, 0.131, 1.788, 2.658, 0.14);
                box(metal, 0x6a_6c_6b, 3.669, 2.753, 0.616, 2.373, 0.105, 1.287, 0, 0.094);
            }

            return;
        }

        for (const x of [-4.689, -1.563, 1.563, 4.689]) {
            box(matte, 0x95_70_58, x, 7.595, 0.281, 1.918, 4.344, 0.448);

            casements(builder, x, 0.504, 1.548, 1, {
                n: 1,
                width: 1.051,
                height: 2.109,
                base: 5.72,
                h: 3.446,
                cap: 0.311,
                tint: cream,
                plinth: 0,
            });

            for (const sign of [-1, 1]) {
                box(builder.brick, cream, x + sign * 0.794, 7.985, 0.675, 0.396, 4.843, 1.245);
            }

            box(builder.brick, cream, x, 10.031, 0.787, 2.093, 1.252, 1.125);
            box(metal, steel, x, 10.731, 0.757, 2.176, 0.123, 1.27);
            box(metal, steel, x, 5.668, 0.963, 2.033, 0.544, 1.244);
        }

        box(matte, white, 0, 2.281, 0.311, 6.536, 3.607, 0.672);

        for (let j = -1; j <= 1; j++) {
            buildShopBay(builder, j * 1.666, 0.726, 1.613, 0.576, 2.655, {
                n: 2,
                id: 6,
                frame: white,
                sill: 0.09,
                door: 0,
            });
        }

        buildStoop(builder, 0, 0.636, 11.816, 0.537, 3, 0.179, 1.696, false);
        ramp(builder, -5.921, 2.053, 0.534, 5.292, -1, 0x45_44_42);
        box(metal, 0x47_48_49, 0, 4.277, 1.241, 13.511, 0.918, 2.623, 0, 0.017);
        buildChannelLetters(builder, 'МОЛОДЁЖНЫЙ   ЦЕНТР', 0, 4.276, 2.575, 12.681, 0.701, white);
        box(matte, fuchsia, 8.52, 3.62, 0.156, 4.226, 3.277, 0.099);
        panel(letters('МОЛОДЁЖНЫЙ ЦЕНТР'), white, 8.53, 4.462, 0.219, 3.367, 0.298);
        panel(letters('КОСМОС'), white, 8.531, 3.876, 0.222, 3.473, 0.627);
        box(matte, white, -8.868, 3.721, 0.139, 5.816, 4.553, 0.111);
        panel(letters('МОЛОДЁЖНЫЙ'), fuchsia, -8.697, 5.01, 0.216, 3.669, 0.318);
        panel(letters('ЦЕНТР'), fuchsia, -8.697, 4.582, 0.216, 1.938, 0.324);

        for (const [x, y] of [
            [-11.117, 4.523],
            [-6.651, 5.417],
        ]) {
            for (let ray = 0; ray < 4; ray++) {
                box(
                    matte,
                    fuchsia,
                    x,
                    y,
                    0.231,
                    ray % 2 ? 0.435 : 0.287,
                    ray % 2 ? 0.384 : 0.981,
                    0.043,
                    0,
                    0,
                    ray * Math.PI * 0.25,
                );
            }
        }

        for (const y of [2.361, 1.916]) {
            for (let ray = -1; ray <= 1; ray++) {
                box(matte, fuchsia, -8.736 + ray * 1.656, y, 0.205, 1.501, 0.273, 0.058);
            }
        }

        for (const [j, color] of [0xe5_33_28, 0x26_3e_95, 0xec_ef_e9].entries()) {
            box(
                matte,
                color,
                -11.891 + 0.091 * j,
                3.642,
                0.443 + j * 0.132,
                0.137,
                1.329,
                0.426,
                0,
                0.164,
                0.072,
            );
        }

        panel(letters('ПРИСОЕДИНЯЙСЯ'), fuchsia, -9.314, 3.499, 0.209, 3.193, 0.285);
        panel(letters('К КОСМОСУ'), fuchsia, -9.304, 3.047, 0.209, 3.116, 0.296);
        addAddressPlate(builder, 'Советская', '18', 10.716, 5.973, 0.244);
    });

    buildSchoolRoof(builder, 0, 0, 28.164, 24.273, b.height + 0.053, 4);
};

const entrance = builder => {
    const {box, metal, panel, letters} = builder;

    for (const s of [-1, 1]) {
        for (const v of [3.134, 4.419, 6.067, 7.348]) {
            box(metal, white, s * v, 0.937, 0, 0.126, 2.316, 0.136);
        }

        for (let i = 0; i < 20; i++) {
            box(metal, white, s * (3.25 + i * 0.21), 0.918, 0, 0.034, 1.645, 0.045);
        }

        for (const h of [0.152, 1.802]) {
            box(metal, white, s * 5.239, h, 0, 4.234, 0.089, 0.103);
        }

        const u = s * 5.276;
        box(metal, s < 0 ? royal : 0x31_79_81, u, 1.023, 0.113, 1.571, 1.301, 0.062);
        panel(letters(s < 0 ? 'САМБО' : 'ФУТБОЛ'), white, u, 1.194, 0.149, 1.32, 0.246);
        panel(letters(s < 0 ? 'ДЗЮДО' : 'ТЕННИС'), white, u, 0.912, 0.149, 1.372, 0.219);
    }

    box(metal, white, -5.346, 2.246, 0, 2.719, 0.723, 0.117);
    panel(letters('СТАДИОН'), royal, -5.406, 2.422, 0.072, 0.987, 0.131);
    panel(letters('ПЕРВОМАЙСКИЙ'), royal, -5.374, 2.139, 0.082, 2.514, 0.267);
};

const playground = builder => {
    mat(builder, -13.866, -8.836, 13.866, 8.836, 0x4c_85_80);

    for (const s of [-1, 1]) {
        const x = -3.437 + s * 2.166;

        builder.pose(
            x,
            builder.ground(x, 0),
            0,
            s * Math.PI * 0.5,
            () => buildHelicalSlide(builder, s < 0),
            0.819,
        );
    }
};

const gym = builder => {
    mat(builder, -5.988, -4.646, 5.884, 6.764, 0xac_54_41);
    buildGymnasticRingStation(builder);
    builder.pose(0.38, builder.ground(0.38, 4.712), 4.712, 0, () => buildClimbingFrame(builder, 2));
};

export const registerStadium = (block, site) => {
    block(9643, youthCentre);
    site(createSiteFrame(...trackOrigin), buildStadiumTrack, 762, 99);
    site(createSiteFrame(...stadiumGate), entrance, 356, 7.5);
    site(createSiteFrame(...stadiumPlay), playground, 433, 16);
    site(createSiteFrame(stadiumPlay[0] + 5.881, stadiumPlay[1]), buildPlaygroundSwings, 228, 5);

    for (const origin of [fitnessCorner, schoolTraining]) {
        site(createSiteFrame(...origin), gym, 372, 8);
    }
};
