import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildToddlerPlayground} from '../../../../city/furniture/wooden-playground.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildClassroomWindows, buildSchoolVestibule} from '../../buildings/facades/campus.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {preschoolDoors, preschoolPlayArea, preschoolShelters} from './preschool-4b-plan.js';

const BLUE = 0x67_98_b7,
    DARK = 0x44_59_67,
    WHITE = 0xe3_e5_e4;

const buildPreschool4B = (builder, b) => {
    const {box, metal, matte} = builder;

    tracedWalls(
        builder,
        b,
        b.height,
        WHITE,
        (i, w) => {
            const blank = w < 10.5;
            const bays = Math.max(1, Math.round(w / 3.76));

            buildClassroomWindows(builder, 0, 0.071, w, bays, 2, {
                color: blank ? WHITE : BLUE,
                tile: wallFinish.render,
                base: 0.66,
                h: 3.34,
                height: 2.15,
                width: blank ? 0 : w / bays - 0.64,
                seed: Math.sin(i) * 0.41 + 0.5,
                posts: blank ? 0 : WHITE,
                cap: 0.61,
                plinth: DARK,
                downpipe: !blank,
            });

            if (i === 4) {
                for (const x of preschoolDoors) {
                    buildSchoolVestibule(builder, x + 2.73, 0.21, 0, {
                        w: 3.47,
                        steps: 3,
                        tint: WHITE,
                        shade: DARK,
                        door: BLUE,
                        rail: true,
                        posts: true,
                        base: 0.49,
                        solid: true,
                    });
                }

                box(matte, WHITE, 0, 3.86, 0.24, 10.05, 0.97, 0.23);

                buildChannelLetters(
                    builder,
                    'ШКОЛА № 5   •   КОРПУС 3',
                    0,
                    3.87,
                    0.39,
                    8.52,
                    0.43,
                    DARK,
                );
            }

            if (i === 0) {
                addAddressPlate(builder, b.street, b.number, 1.95, 2.45, 0.21);
            }

            box(metal, DARK, 0, b.height, 0.04, w + 0.19, 0.17, 0.43);
        },
        DARK,
    );

    for (const [x, z] of preschoolShelters) {
        builder.pose(x, builder.ground(x, z), z, 0, () => {
            box(builder.concrete, DARK, 0, 0, 0, 6.82, 0.29, 4.05);
            box(metal, BLUE, 0, 2.65, 0, 7.23, 0.18, 4.32, 0, -0.065);
            box(matte, 0xf2_c8_66, 0, 1.35, -1.92, 6.72, 2.57, 0.11);

            for (const side of [-1, 1]) {
                box(matte, 0xc0_54_40, 3.32 * side, 0.81, 0, 0.13, 1.44, 3.94);
                box(metal, BLUE, 3.32 * side, 1.44, 1.9, 0.14, 2.73, 0.14);
            }

            box(matte, 0xc9_6b_45, 0, 0.47, -1.57, 6.71, 0.14, 0.69);
        });
    }
};

export const registerPreschool4B = (block, site, building) => {
    block(building.id, buildPreschool4B, 0, 921);
    const f = createSiteFrame(building.x, building.z, building.a);
    site(createSiteFrame(...f.at(...preschoolPlayArea), f.a), buildToddlerPlayground, 287, 14);
};
