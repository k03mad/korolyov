import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {mat} from '../../../../city/furniture/sports-ground.js';
import {
    buildClassroomWindows,
    buildSchoolRoof,
    buildSchoolVestibule,
} from '../../buildings/facades/campus.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';
import {buildHelicalSlide} from '../../parks/playgrounds/playground-equipment.js';
import {buildPreschoolPlayShelter} from '../sadovaya/preschool-yard.js';

import {playAreas, shelters} from './lukomorye-plan.js';

const orange = 0xe6_7a_2e;
const cream = 0xe8_e6_d9;
const lime = 0xb3_ca_52;
const plum = 0x70_51_4b;
const grey = 0x41_4a_4d;

const nursery = (builder, b) => {
    const {box, metal, matte, ground, pose, panel, letters} = builder;

    tracedWalls(builder, b, 11.947, cream, (i, w) => {
        const n = Math.max(2, Math.round(w / 3.511));
        const dx = w / n;

        for (let row = 0; row < 3; row++) {
            for (let j = 0; j < n; j++) {
                const x = (j + 0.5 - n * 0.5) * dx;
                const band = row === 1 && j % 3 === 0;
                let color = band ? lime : cream;

                if (i <= 2) {
                    color = i === 2 && j === 0 ? cream : orange;
                } else if (i === 3 && j > n - 3) {
                    color = orange;
                } else if (i === 4 && j >= 2 && j <= 4) {
                    color = row === 0 ? plum : lime;
                }

                buildClassroomWindows(builder, x, 0.119, dx, 1, 1, {
                    base: 0.543 + row * 3.579,
                    h: 3.579,
                    cap: row === 2 ? 0.673 : 0,
                    height: 2.17,
                    width:
                        i === 1 || (row === 0 && i === 4 && j === 3)
                            ? 0
                            : Math.min(2.225, dx - 0.914),
                    kind: wallStyle.transom,
                    tile: wallFinish.slab,
                    color,
                    baseWall: row === 0,
                    plinth: grey,
                });
            }
        }

        if (i === 4) {
            box(matte, plum, -2.163, 1.914, 0.137, 4.847, 4.101, 0.287);

            buildSchoolVestibule(builder, -2.163, 0.313, 0, {
                w: 3.354,
                steps: 3,
                h: 2.912,
                base: 0.489,
                tint: plum,
                frame: cream,
                rail: true,
                roof: 3.846,
                depth: 1.415,
                stoop: 1.318,
            });

            ramp(builder, -0.421, 1.027, 0.489, 4.883);
            box(metal, 0xd4_b1_6f, -4.227, 2.483, 0.372, 0.791, 0.641, 0.081);
            panel(letters('ДЕТСКИЙ САД'), 0x4c_32_23, -4.227, 2.559, 0.421, 0.667, 0.094);
            panel(letters('№ 68 ЛУКОМОРЬЕ'), 0x4c_32_23, -4.227, 2.421, 0.421, 0.711, 0.097);
            addAddressPlate(builder, '4-й Институтский пр-д', '1', w * 0.5 - 1.42, 3.719, 0.251);
        } else if (i === 0) {
            buildSchoolVestibule(builder, -0.361, 0.203, 0, {
                w: 2.154,
                steps: 2,
                solid: true,
                base: 0.326,
                tint: orange,
                door: cream,
                roof: 3.134,
                depth: 1.421,
            });
        }
    });

    buildSchoolRoof(builder, 0, 3.071, 31.862, 20.049, 12.049, 3);
    buildSchoolRoof(builder, -10.16, -10.087, 11.46, 6.111, 12.092, 1);
    box(matte, orange, -8.843, 12.234, -8.678, 4.662, 2.374, 4.77);
    box(metal, grey, -8.843, 13.43, -8.678, 4.768, 0.13, 4.903);

    for (const [x, z, a] of shelters) {
        pose(x, ground(x, z), z, a, () => buildPreschoolPlayShelter(builder, 0x52_83_78), 0.84);
    }

    for (const [j, [x, z]] of playAreas.entries()) {
        mat(builder, x - 3.917, z - 2.925, x + 3.718, z + 3.041, j % 2 ? 0x8e_4d_43 : 0x5d_76_60);

        pose(
            x,
            ground(x, z),
            z,
            j % 2 ? Math.PI : 0,
            () => buildHelicalSlide(builder, j % 2 === 0),
            0.444,
        );
    }

    builder.level(168);

    pose(22.339, ground(22.339, 14.879), 14.879, -1, () => {
        for (const s of [-1, 1]) {
            box(metal, grey, s * 1.257, 1.083, 0, 0.142, 2.494, 0.158);
        }

        box(metal, grey, 0, 2.214, 0, 2.717, 0.176, 0.25);
        box(matte, cream, -0.537, 1.507, 0.107, 0.544, 0.366, 0.046);
        panel(letters('ВИДЕОНАБЛЮДЕНИЕ'), grey, -0.537, 1.513, 0.136, 0.461, 0.065);
    });

    builder.level();
};

const substation = (builder, b) => {
    const {box, metal, matte} = builder;
    const blue = 0x2a_85_bd;
    const black = 0x33_49_54;
    box(matte, 0xca_b9_a2, 0, 1.191, 0, b.w, 3.322, b.l);
    box(metal, blue, 0, 2.864, 0, b.w + 0.21, 0.173, b.l + 0.238);

    for (const x of [-3.892, 0, 3.892]) {
        const z = 1.742;
        box(metal, black, x, 1.269, z, 2.556, 2.57, 0.134);
        box(metal, blue, x, 2.579, z + 0.131, 2.598, 0.135, 0.435);

        for (const s of [-1, 1]) {
            box(metal, blue, x + s * 0.613, 1.277, z + 0.078, 1.198, 2.411, 0.087);
            box(metal, black, x + s * 0.094, 1.227, z + 0.153, 0.072, 0.186, 0.091);

            for (const y of [0.484, 2.021]) {
                box(metal, 0x18_68_91, x + s * 0.613, y, z + 0.137, 0.8, 0.59, 0.059);
                builder.level(101);

                for (let j = -3; j <= 3; j++) {
                    box(metal, blue, x + s * 0.613, y + j * 0.074, z + 0.174, 0.822, 0.028, 0.053);
                }

                builder.level();
            }
        }

        builder.panel(builder.letters('⚠'), black, x + 0.651, 1.283, z + 0.154, 0.299, 0.305);
    }
};

export const registerLukomorye = block => {
    block(1446, nursery, Math.PI, 984);
    block(1507, substation, Math.PI, 382);
};
