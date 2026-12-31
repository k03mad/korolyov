import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {mat} from '../../../../city/furniture/sports-ground.js';
import {
    buildClassroomWindows,
    buildSchoolVestibule,
    buildSchoolRoof,
} from '../../buildings/facades/campus.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';
import {buildHelicalSlide} from '../../parks/playgrounds/playground-equipment.js';
import {buildPreschoolPlayShelter} from '../sadovaya/preschool-yard.js';

import {playRooms, preschoolShelters, preschoolLamps} from './preschool-plan.js';

const timber = 0x9d_7a_5b;
const graphite = 0x64_61_66;
const white = 0xe6_e6_e1;
const dark = 0x34_39_3f;
const scarlet = 0xe3_49_36;
const sun = 0xef_bb_22;
const sky = 0x2a_99_a8;

const panel = (builder, x, w, n, color, width = 1.264, rows = 3) => {
    buildClassroomWindows(builder, x, 0.113, w, n, rows, {
        h: 3.415,
        height: 2.08,
        width,
        base: 0.451,
        cap: rows === 2 ? 4.296 : 0.881,
        kind: wallStyle.anthracite,
        tile: color === timber ? wallFinish.timber : wallFinish.slab,
        color,
        plinth: dark,
        seed: 0.241 + x * 0.007,
    });
};

const stair = (builder, x, w) => {
    buildGlassRibbon(
        builder,
        [
            [x - w * 0.5, 0.204],
            [x + w * 0.5, 0.204],
        ],
        0.47,
        10.209,
        {rows: 5, n: 2, tint: dark, silver: true, split: false},
    );

    for (const s of [-1, 1]) {
        builder.box(builder.metal, dark, x + s * w * 0.5, 5.336, 0.168, 0.113, 9.934, 0.113);
    }
};

const brightFrames = (builder, x) => {
    for (const [i, tone] of [sun, scarlet, sky].entries()) {
        const h = 2.283 + 3.415 * i;

        for (const s of [-1, 1]) {
            builder.box(builder.metal, tone, x + 0.672 * s, h, 0.226, 0.093, 2.27, 0.14);
            builder.box(builder.metal, tone, x, h + s * 1.092, 0.226, 1.429, 0.088, 0.14);
        }
    }
};

const entrance = (builder, x, tint, w = 3.41) =>
    buildSchoolVestibule(builder, x, 0.249, 0, {
        w,
        base: 0.327,
        steps: 2,
        shade: tint,
        door: dark,
        tint,
        roof: 3.141,
        depth: 2.116,
        posts: true,
        rail: true,
    });

const frontage = (builder, i, w) => {
    if (i === 0) {
        panel(builder, 0, w, 1, timber, 0);
        stair(builder, -5.988, 1.91);
        stair(builder, -2.548, 3.126);
        panel(builder, 6.278, 2.88, 1, timber);
        brightFrames(builder, 6.278);
        entrance(builder, 1.371, sky);
    } else if (i === 2) {
        panel(builder, -11.634, 7.63, 1, white, 0, 2);
        builder.box(builder.matte, sun, -11.587, 9.867, 0.209, 7.704, 2.988, 0.116);
        panel(builder, -4.021, 7.569, 3, white, 1.271, 2);
        panel(builder, 2.216, 4.914, 2, scarlet, 1.364, 2);
        panel(builder, 10.07, 10.769, 4, white, 1.081, 2);
        addAddressPlate(builder, 'ул. Академика Легостаева', '6', -13.45, 3.027, 0.262);
    } else if (i === 3) {
        panel(builder, -2.01, w - 4, 9, graphite, 1.28);
        panel(builder, 9.333, 4.02, 2, white, 1.34, 2);
        builder.box(builder.matte, sun, 9.313, 9.763, 0.184, 4.123, 3.057, 0.162);
        stair(builder, -3.266, 2.66);
        stair(builder, 0.546, 1.649);
        brightFrames(builder, -5.954);
        entrance(builder, 6.232, dark, 5.431);
    } else if (i === 7) {
        panel(builder, 0, w, 10, timber, 1.589);

        for (const x of [-10.481, -1.623, 7.82]) {
            builder.box(builder.matte, x < 0 ? white : sun, x, 5.733, 0.164, 0.748, 11.632, 0.193);
        }

        entrance(builder, 6.95, sun);
    } else {
        panel(
            builder,
            0,
            w,
            Math.max(1, Math.round(w / 2.98)),
            i === 4 ? graphite : timber,
            w < 5 ? 0 : 1.381,
        );
    }
};

export const buildLegostaevaPreschool = (builder, building) => {
    const {box, metal, matte, ground} = builder;
    tracedWalls(builder, building, building.height, white, (i, w) => frontage(builder, i, w), dark);
    buildSchoolRoof(builder, -15.571, -1.42, 14.831, 31.29, 11.791, 3);
    buildSchoolRoof(builder, 7.478, 6.49, 30.331, 21.73, 11.792, 4);

    for (const [i, [x, z, a]] of preschoolShelters.entries()) {
        builder.pose(x, ground(x, z), z, a, () =>
            buildPreschoolPlayShelter(builder, i % 3 === 0 ? graphite : timber),
        );
    }

    for (const [i, [x, z, a]] of playRooms.entries()) {
        mat(
            builder,
            x - 6.866,
            z - 3.74,
            x + 6.84,
            z + 4.03,
            i === 0 || i === 3 ? 0x9d_49_4b : 0x61_74_85,
        );

        builder.pose(x, ground(x, z), z, a, () => buildHelicalSlide(builder, i % 2 === 0), 0.619);
    }

    for (const [x, z] of preschoolLamps) {
        const y = ground(x, z);
        box(metal, dark, x, y + 2.422, z, 0.111, 5.483, 0.111);
        builder.rod(metal, dark, [x, y + 5.139, z], [x + 0.602, y + 5.139, z], 0.085);
        builder.drum(matte, dark, x + 0.532, y + 5.076, z, 0.274, 0.251, 0.079, 9);

        builder.drum(
            builder.lamp,
            builder.light(0xff_f4_d1),
            x + 0.532,
            y + 4.952,
            z,
            0.187,
            0.055,
            0.184,
            8,
        );
    }
};
