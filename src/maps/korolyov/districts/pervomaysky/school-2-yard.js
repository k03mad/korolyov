import {mat} from '../../../../city/furniture/sports-ground.js';
import {
    buildClimbingFrame,
    buildHelicalSlide,
} from '../../parks/playgrounds/playground-equipment.js';

const iron = 0x70_76_7c;
const ivory = 0xdb_dd_dd;
const orange = 0xee_82_3d;

const entrance = builder => {
    const {box, metal, matte, ground, letters, panel, pose} = builder;

    pose(9.983, ground(9.983, 50.43), 50.43, 0, () => {
        box(matte, 0xca_cd_c8, 0, 1.314, 0, 6.108, 3.396, 4.478);
        box(metal, iron, 0, 3.019, 0, 6.438, 0.153, 4.794);
        box(metal, ivory, -0.623, 1.87, 2.273, 2.552, 1.388, 0.117);
        box(builder.glass, 0x33_44_51, -0.62, 1.876, 2.354, 2.39, 1.238, 0.051);
        box(metal, ivory, -0.54, 1.846, 2.38, 0.067, 1.252, 0.062);
        box(metal, 0x41_49_50, -3.067, 1.11, 0.639, 0.137, 2.312, 1.146);
        box(metal, ivory, -3.117, 1.581, 0.667, 0.142, 0.84, 0.971);
    });

    pose(4.797, ground(4.797, 53.897), 53.897, 0, () => {
        box(metal, orange, 0, 0.978, 0, 0.22, 2.395, 0.243);
        box(metal, orange, 0, 2.304, 0, 1.789, 0.256, 1.341);
        box(metal, iron, 0, 1.291, 0.053, 0.847, 0.539, 0.326);
        panel(letters('ШКОЛА № 2'), 0xff_ff_ff, 0, 1.32, 0.233, 0.769, 0.148);
    });

    for (const s of [-1, 1]) {
        const x = s * 5.351;

        pose(x, ground(x, 53.776), 53.776, 0, () => {
            box(metal, iron, 0, 0.766, 0, 0.146, 2.226, 0.203);
            box(metal, iron, s * 2.589, 1.773, 0, 5.291, 0.076, 0.093);
            box(metal, iron, s * 2.589, 0.149, 0, 5.291, 0.089, 0.092);
        });
    }
};

export const buildSchool2Yard = (builder, westPlay, eastPlay) => {
    const {drum, orb, lamp, light, metal, level, ground, pose} = builder;
    entrance(builder);

    for (const [x, z] of [westPlay, eastPlay]) {
        mat(builder, x - 8.193, z - 6.92, x + 8.981, z + 7.035, 0x83_4e_46);

        pose(x, ground(x, z), z, -0.56, () => {
            if (x < 0) {
                buildHelicalSlide(builder, true);
            } else {
                buildClimbingFrame(builder, 1);
            }
        });
    }

    level(316);

    for (const s of [-1, 1]) {
        for (const z of [8.764, 15.114, 34.881, 40.46]) {
            const u = s * (z < 20 ? 3.518 : 8.965);
            const y = ground(u, z);
            drum(metal, iron, u, y + 1.659, z, 0.079, 3.716, 0.049, 7);
            orb(lamp, light(0xff_f6_e0), u, y + 3.706, z, 0.236, 0.236, 0.236, 9);
        }
    }

    level();
};
