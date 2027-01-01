import {buildSeesaw} from '../../../../../city/furniture/slide-tower.js';
import {buildPlayHouse, buildSandbox} from '../../../../../city/furniture/small-playground.js';
import {mat} from '../../../../../city/furniture/sports-ground.js';
import {buildPreschoolPlayShelter} from '../../sadovaya/preschool-yard.js';

import {blueShed, gardenLights, gardenToys, gates, playAreas, verandas} from './school-site.js';

const {PI} = Math;
const iron = 0x40_41_40;
const gold = 0xcb_9a_2d;
const slate = 0x68_71_73;
const colors = [0xc0_3e_32, 0x39_81_b4, 0xe6_ac_43];

const buildSphereLamp = ({metal, lamp, light, drum, orb}) => {
    drum(metal, iron, 0, 1.569, 0, 0.058, 3.713, 0.072, 8);
    drum(metal, iron, 0, 3.478, 0, 0.128, 0.18, 0.08, 9);
    orb(lamp, light(0xff_f0_df), 0, 3.695, 0, 0.211, 0.222, 0.211, 9);
};

const buildGate = ({metal, box}) => {
    for (const z of [-2.298, -1.11, 2.298]) {
        box(metal, gold, 0, 0.864, z, 0.107, 2.217, 0.131);
        box(metal, iron, 0, 1.979, z, 0.147, 0.049, 0.16);
    }

    box(metal, gold, 0, 0.739, 0, 0.067, 0.043, 4.59);
    box(metal, iron, 0, 1.036, -1.277, 0.123, 0.202, 0.104);
};

const buildShed = ({box, metal}) => {
    box(metal, 0x1d_77_b5, 0, 1.123, 0, 5.441, 2.464, 3.296);
    box(metal, slate, 0, 2.426, 0, 5.726, 0.168, 3.686, 0, 0.068);

    for (const s of [-1, 1]) {
        for (let i = 0; i < 24; i++) {
            box(metal, 0x30_85_be, (i - 11.5) * 0.229, 1.181, s * 1.654, 0.059, 2.282, 0.038);
        }

        box(metal, 0x45_96_cc, s * 2.688, 1.158, 0, 0.116, 2.419, 3.339);
    }
};

export const gardenOrigin = [73, 200];

export const buildPreschoolGarden = builder => {
    const [cx, cz] = gardenOrigin;
    const {pose, ground, level, box, metal} = builder;

    const place = (x, z, a, render, scale = 1) =>
        pose(x - cx, ground(x - cx, z - cz), z - cz, a, () => render(builder), scale);

    level(397);

    for (const [x, z, u, v] of playAreas) {
        mat(builder, x - cx, z - cz, u - cx, v - cz, 0x80_7c_65, 0.025);
    }

    for (const [i, [x, z, k]] of verandas.entries()) {
        place(
            x,
            z,
            i < 2 ? 0 : PI,
            b => {
                buildPreschoolPlayShelter(b, colors[k]);
                box(metal, slate, 0, 2.812, 0, 7.777, 0.059, 4.645, 0, -0.065);
            },
            0.892,
        );
    }

    for (const [x, z] of gardenLights) {
        place(x, z, 0, buildSphereLamp);
    }

    place(...blueShed, buildShed);
    level(246);

    for (const [x, z] of gates) {
        place(x, z, 0, buildGate);
    }

    const toys = {
        house: b => buildPlayHouse(b, false),
        slide: b => buildPlayHouse(b, true),
        seesaw: buildSeesaw,
        sandbox: buildSandbox,
    };

    for (const [type, x, z, a] of gardenToys) {
        place(x, z, a, toys[type], type === 'seesaw' ? 0.812 : 1);
    }

    level();
};
