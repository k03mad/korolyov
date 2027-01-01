import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryHouse,
    buildCountryWindow,
} from '../../../../../city/architecture/country-house.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildGardenWalls, buildLeanRoof} from '../../../streets/1-y-grazhdansky/garden-houses.js';

import {buildGardenFronts} from './garden-fronts.js';
import {buildShkolnaya6} from './log-cottage.js';
import {registerSecondLane} from './second-lane.js';
import {schoolStreet} from './street-plan.js';

const {PI} = Math;
const ivory = 0xe6_e0_d0;
const rust = 0x75_4a_42;
const zinc = 0x87_93_9a;

// светлая пристройка к 4А выходит к соседнему огороду
const buildShkolnaya4A = (builder, {w, l, height: h}) => {
    const {box, metal, pose} = builder;
    const wing = 7.398;
    const main = w - wing;

    pose(-wing * 0.5, 0, 0, 0, () => {
        buildGardenWalls(builder, main, l, h, 0xa9_8a_67, wallFinish.timber);

        buildHippedRoof(builder, main, l, h + 0.047, {
            hip: 2.178,
            lift: 2.154,
            tint: rust,
            flues: 1,
            guards: false,
        });

        for (const dir of [-1, 1]) {
            pose(0, 0, dir * l * 0.5, dir > 0 ? 0 : PI, () => {
                for (const x of [-3.964, -1.333, 1.128, 3.719]) {
                    if (dir === -1 && x > 3) {
                        buildCountryDoor(builder, x, 0x68_48_37, rust);
                    } else {
                        buildCountryWindow(builder, x, 1.853, 0.038, 1.367, 1.546, ivory);
                    }
                }
            });
        }

        pose(-main * 0.5, 0, 0, PI * 0.5, () => {
            for (const x of [-3.059, -0.161, 2.904]) {
                buildCountryWindow(builder, x, 1.902, 0.038, 1.245, 1.55, ivory);
            }
        });
    });

    pose(main * 0.5, 0, 0, 0, () => {
        const height = 2.861;
        buildGardenWalls(builder, wing, l, height, 0xd7_d4_bf, wallFinish.whiteBrick);
        pose(0, 0, 0, -PI * 0.5, () => buildLeanRoof(builder, l, wing, height, 0.102, zinc, ivory));

        for (const side of [-1, 1]) {
            pose(0, 0, side * l * 0.5, side < 0 ? PI : 0, () => {
                for (const x of [-1.884, 1.884]) {
                    buildCountryWindow(builder, x, 1.613, 0.029, 1.676, 1.23, ivory, 3);
                }
            });
        }

        box(metal, zinc, wing * 0.5 + 0.147, height, 0, 0.13, 0.141, l + 0.431);
        box(metal, zinc, wing * 0.5 + 0.102, height * 0.5, 4.427, 0.126, height, 0.124);
    });
};

const buildShkolnaya8 = (builder, building) => {
    const {box, metal, pose} = builder;
    const {w, l, height: h} = building;

    buildCountryHouse(builder, building, {
        color: 0xb1_5d_40,
        turn: 0,
        front: [-3.682, -1.093, 1.332, 3.945],
        upper: [-3.681, -0.852, 1.84, 4.047],
        rear: [-3.962, -1.298, 1.388, 3.947],
        door: -3.682,
        rise: 2.287,
        hip: 3.761,
        tile: wallFinish.brick,
        roof: 0x82_8b_92,
        trim: 0x83_4d_39,
        frame: ivory,
        side: 3,
        width: 1.324,
        lintel: 0x64_35_2e,
    });

    for (let i = 0; i < 4; i++) {
        const length = i % 2 ? l : w;

        pose(0, 0, 0, PI * i * 0.5, () => {
            const z = (i % 2 ? w : l) * 0.5;

            for (const y of [0.68, 3.463, h - 0.28]) {
                box(builder.brick, 0x91_49_35, 0, y, z + 0.089, length + 0.211, 0.135, 0.117);
            }

            box(metal, zinc, 0, h - 0.136, z + 0.117, length + 0.277, 0.081, 0.166);
        });
    }
};

export const registerSchoolGardens = (block, site, frame) => {
    block(5948, buildShkolnaya4A, 0, 506);
    block(5945, buildShkolnaya6, 0, 529);
    block(5901, buildShkolnaya8, PI, 597);
    registerSecondLane(block);

    // расстояние до мелких деталей считаем от середины садов между двумя улицами
    const f = frame(...schoolStreet);

    const x = 103,
        z = 18;

    site(
        frame(...f.at(x, z), f.a),
        builder => {
            builder.pose(-x, 0, -z, 0, () =>
                buildGardenFronts({...builder, ground: (u, v) => builder.ground(u - x, v - z)}),
            );
        },
        546,
        95,
    );
};
