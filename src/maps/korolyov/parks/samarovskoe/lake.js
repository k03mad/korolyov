import {mat} from '../../../../city/furniture/sports-ground.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';
import {buildGymnasticRingStation} from '../playgrounds/outdoor-fitness.js';
import {buildHelicalSlide} from '../playgrounds/playground-equipment.js';
import {buildWaterNotice} from '../water-notice.js';

import {
    lakeEntrance,
    playgroundTower,
    workoutBars,
    fitnessStations,
    shadeCanopy,
} from './layout.js';

const iron = 0x26_3c_34;
const ash = 0xbb_88_52;

const canopy = builder => {
    const {metal, matte, box} = builder;

    for (const x of [-2.117, 2.117]) {
        for (const z of [-1.767, 1.767]) {
            box(metal, iron, x, 1.167, z, 0.102, 2.573, 0.102);
        }

        box(metal, iron, x, 2.377, 0, 0.123, 0.147, 3.717);
    }

    for (const z of [-1.769, 1.769]) {
        box(metal, iron, 0, 2.37, z, 4.315, 0.153, 0.127);
    }

    builder.level(137);

    for (let i = 0; i < 26; i++) {
        const z = (i - 12.5) * 0.148;
        box(matte, ash, 0, 2.486, z, 4.474, 0.102, 0.107);
    }

    for (const x of [-2.117, 2.117]) {
        for (let i = 0; i < 16; i++) {
            box(matte, ash, x, 0.368 + i * 0.122, 0, 0.092, 0.073, 3.453);
        }
    }

    builder.level();
};

const exerciseMachine = (builder, press) => {
    const {metal, box, rod, drum} = builder;
    const green = 0x1b_76_52;
    const red = 0x9e_42_3e;
    drum(metal, green, 0, 0.597, 0, 0.085, 1.417, 0.085, 8);
    drum(metal, red, 0, 1.296, 0, 0.099, 0.063, 0.099, 8);
    drum(metal, iron, 0, 0.084, 0, 0.208, 0.163, 0.208, 8);

    for (const s of [-1, 1]) {
        const x = 0.792 * s;
        rod(metal, green, [0, 0.167, 0], [x, 0.497, 0], 0.085);
        box(builder.matte, red, x, 0.493, 0, 0.443, 0.078, 0.494);
        box(builder.matte, red, 1.003 * s, 0.81, 0, 0.096, 0.559, 0.469, 0, 0, 0.157 * s);

        for (const z of [-0.365, 0.365]) {
            rod(metal, green, [0, 1.14, z], [s * 0.414, press ? 1.32 : 0.831, z], 0.05);

            rod(
                metal,
                iron,
                [s * 0.396, press ? 1.32 : 0.836, z],
                [s * 0.639, press ? 1.456 : 0.843, z],
                0.058,
            );

            rod(metal, green, [0, 1.14, 0], [0, 1.14, z], 0.092);
        }
    }
};

const playground = builder => {
    const {pose, ground} = builder;
    mat(builder, 1.04, 10.64, 13.07, 21.115, 0x55_3d_45);
    mat(builder, 13.07, 10.64, 32.293, 17.432, 0x36_36_3c);
    mat(builder, 13.07, 17.432, 21.712, 18.267, 0x36_36_3c);
    const place = ([x, z, a], render) => pose(x, ground(x, z), z, a, () => render(builder));
    place(playgroundTower, p => buildHelicalSlide(p, true));
    place(workoutBars, buildGymnasticRingStation);

    for (const [i, p] of fitnessStations.entries()) {
        place(p, b => exerciseMachine(b, i === 0));
    }

    place(shadeCanopy, canopy);
};

export const buildSamarovskoeLake = site => {
    const f = createSiteFrame(lakeEntrance.x, lakeEntrance.z);
    site(f, playground, 322, 51);

    for (const [x, z, a] of [
        [-18.92, 29.89, -0.167],
        [49.61, 21.418, -0.08],
        [76.2, 19.04, -0.075],
    ]) {
        site(createSiteFrame(...f.at(x, z), a + Math.PI), buildWaterNotice, 161, 2);
    }
};
