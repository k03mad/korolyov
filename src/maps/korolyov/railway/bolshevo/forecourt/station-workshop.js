import {buildRainPipe} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryWindow,
} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';

const {PI} = Math;
const iron = 0x4c_50_56;
const steel = 0x95_9c_a1;
const offWhite = 0xd6_d6_d2;

// с торца у переулка видны односкатная кровля и светлая кладка
export const buildStationWorkshop = (builder, {w, l}) => {
    const {box, metal, matte, level, concrete, skin} = builder;
    const end = w * 0.5;
    const front = l * 0.5;
    const top = 4.526;
    const low = 3.485;
    const pitch = Math.atan2(top - low, l);
    const roofDepth = Math.hypot(l, top - low) + 0.641;
    box(matte, offWhite, 0, low / 2 - 0.333, 0, w, low + 0.666, l);

    for (const dir of [-1, 1]) {
        const face = (width, depth, angle) =>
            builder.pose(0, 0, 0, angle, () =>
                buildElevation(builder, {
                    w: width,
                    z: depth * 0.5 + 0.013,
                    base: 0.319,
                    h: low - 0.329,
                    width: 0,
                    tile: wallFinish.whiteBrick,
                    color: offWhite,
                }),
            );

        face(w, l, dir > 0 ? 0 : PI);
        face(l, w, dir * PI * 0.5);
    }

    box(concrete, steel, 0, 0.154, 0, w + 0.051, 0.435, l + 0.043);
    box(matte, offWhite, 0, (top + low) / 2 - 0.02, front - 0.124, w, top - low + 0.096, 0.248);

    for (const dir of [-1, 1]) {
        const x = end * dir;

        skin(
            matte,
            offWhite,
            [
                [
                    [x, low - 0.06, -front],
                    [x, low - 0.06, front],
                ],
                [
                    [x, low + 0.027, -front],
                    [x, top + 0.028, front],
                ],
            ],
            dir > 0,
        );

        box(metal, iron, x, (top + low) / 2, 0, 0.164, 0.225, roofDepth, 0, -pitch);
        box(metal, steel, x, low + 0.024, 0, 0.041, 0.084, l);
    }

    box(metal, steel, 0, (top + low) / 2, 0, w + 0.221, 0.18, roofDepth, 0, -pitch);
    box(metal, iron, 0, top + 0.013, front + 0.289, w + 0.34, 0.263, 0.095);
    box(metal, iron, 0, low - 0.113, -front - 0.286, w + 0.281, 0.167, 0.143);

    for (const x of [-4.758, 0.172]) {
        buildShutter(builder, x, front + 0.066, 3.737, 0.046, 3.306, 0x71_76_7c, true);
        box(metal, iron, x, 3.815, front + 0.165, 1.377, 0.121, 0.287);

        box(
            builder.lamp,
            builder.light(0xff_f2_e0, 0.642),
            x,
            3.78,
            front + 0.291,
            1.227,
            0.075,
            0.074,
        );
    }

    buildShutter(builder, 3.183, front + 0.079, 1.049, 0.074, 2.117, iron);
    buildCountryWindow(builder, 5.844, 1.768, front + 0.026, 2.326, 1.117, 0xae_b2_ae, 3);

    builder.pose(0, 0, -front, PI, () => {
        for (const s of [-1, 1]) {
            buildRainPipe(builder, s * (end - 0.395), low - 0.06, 0.149, 0.301);
        }
    });

    level(177);

    for (let i = 0; i < 19; i++) {
        box(
            metal,
            0x80_8d_90,
            0.862 * (i - 9),
            (low + top) * 0.5 + 0.111,
            0,
            0.033,
            0.067,
            roofDepth,
            0,
            -pitch,
        );
    }

    for (const s of [-1, 1]) {
        box(metal, steel, s * (end - 0.091), top * 0.5, front + 0.072, 0.117, top, 0.063);
        box(metal, 0x80_80_74, s * end, 3.119, front - 0.33, 0.267, 0.36, 0.344);
    }

    level();
};

export const buildStationGardenHouse = (builder, {w, l, height: h}) => {
    const {box, metal, matte, pose} = builder;
    const front = l * 0.5;
    const trim = 0x69_7d_79;
    box(matte, 0x94_82_70, 0, h * 0.5 - 0.227, 0, w, h + 0.451, l);
    box(builder.concrete, 0x80_7d_73, 0, 0.137, 0, w + 0.091, 0.601, l + 0.097);
    buildGabledRoof(builder, w + 0.489, l + 0.427, h, h + 1.414, steel, trim);

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            for (const x of [-2.264, 1.019]) {
                buildCountryWindow(builder, x, 1.852, 0, 1.198, 1.431, offWhite);
            }
        });

        box(matte, trim, dir * w * 0.491, h * 0.5, front, 0.141, h, 0.143);
    }

    for (const x of [-3.418, 1.166, 3.308]) {
        buildCountryWindow(builder, x, 1.841, front, 1.297, 1.411);
    }

    pose(0, 0, front, 0, () => buildCountryDoor(builder, -1.099, 0x54_62_5a, trim));
    box(builder.brick, 0x99_79_6a, -2.712, h + 1.098, -0.713, 0.611, 2.118, 0.564);
    box(metal, iron, -2.712, h + 2.172, -0.713, 0.724, 0.128, 0.696);
};
