import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

import {buildBrickFace, buildBrickOffice} from './brickwork.js';
import {addPrecinctEntrances} from './entrances.js';
import {parkingAxis} from './migration-office-plan.js';
import {buildMigrationOffice} from './migration-office.js';
import {buildPatrolLine} from './patrol-yard.js';
import {buildPrecinctYard} from './precinct-gates.js';
import {buildVisitorParking} from './visitor-parking.js';
import {buildGarageCanopy, buildWorkshops} from './workshops.js';

const iron = 0x34_3b_40;
const brick = 0xdc_d6_c8;
const white = 0xe0_de_d4;

const buildBasement = builder => {
    const {box, metal, matte, level} = builder;

    for (const [x, w] of [
        [-12.117, 11.858],
        [9.827, 16.912],
    ]) {
        box(matte, 0x48_3e_38, x, 0.719, 0.064, w, 1.184, 0.109);
        box(metal, 0xb0_b3_b0, x, 1.378, 0.583, w + 0.176, 0.069, 1.196, 0, 0.341);
        level(148);
        const n = Math.ceil(w / 2.258);

        for (let i = 0; i < n; i++) {
            const u = x + w * ((i + 0.5) / n - 0.5);
            box(matte, 0x26_25_25, u, 0.624, 0.153, 1.529, 0.952, 0.103);

            for (let j = 0; j < 9; j++) {
                box(metal, iron, u + (j - 4) * 0.178, 0.611, 0.217, 0.022, 0.932, 0.032);
            }
        }

        const count = Math.floor(w / 0.205);

        for (let i = 0; i < count; i++) {
            box(
                metal,
                0x92_94_96,
                x + w * ((i + 0.5) / count - 0.5),
                1.414,
                0.586,
                0.033,
                0.044,
                1.197,
                0,
                0.341,
            );
        }

        level();
    }
};

const buildSouthWall = builder => {
    const {box, rod, metal, level} = builder;
    box(builder.matte, 0x84_43_3d, 0, 0.26, 0.092, 13.512, 1.346, 0.074);
    box(metal, 0xd1_cd_c1, 0, 0.933, 0.091, 13.569, 0.064, 0.151);
    buildCondenser(builder, 1.417, 4.582, 0.138);
    level(153);
    box(metal, 0x8d_25_27, -2.433, 0.788, 0.328, 0.967, 0.874, 0.418);

    for (const d of [-1, 1]) {
        box(metal, iron, -2.434 + d * 0.423, 0.781, 0.551, 0.028, 0.719, 0.026);
    }

    const lead = [
        [-5.576, 3.317, 0.126],
        [-3.72, 2.966, 0.317],
        [0.946, 3.046, 0.37],
        [3.928, 3.64, 0.286],
        [6.423, 3.306, 0.176],
    ];

    builder.line(metal, iron, lead, 0.026, 0.023, 5);

    const coil = Array.from({length: 43}, (_, i) => [
        6.068 + 0.275 * Math.cos(i * 0.449),
        3.314 + 0.275 * Math.sin(i * 0.449),
        0.178 + i * 0.003,
    ]);

    builder.line(metal, iron, coil, 0.056, 0.054, 6);
    rod(metal, iron, [6.367, 3.452, 0.315], [6.302, 1.477, 0.178], 0.029, 0.026, 5);
    level();
};

const buildStreetPlate = builder => {
    const {level, box, metal, letters, panel} = builder;

    const x = -19.09;
    const blue = 0x29_3d_62;

    level(116);
    box(metal, blue, x, 3.536, 0.113, 1.222, 0.443, 0.068);
    box(metal, white, x, 3.536, 0.145, 1.191, 0.401, 0.036);
    panel(letters('улица'), blue, x, 3.644, 0.175, 0.332, 0.113);
    panel(letters('Б.Комитетская'), blue, x, 3.494, 0.175, 1.014, 0.182);
    box(metal, iron, x + 0.32, 3.825, 0.238, 0.053, 0.058, 0.328);

    builder.pose(x + 0.317, 3.844, 0.472, -0.684, () => {
        box(metal, white, 0, 0, 0, 0.142, 0.144, 0.327, 0, 0.357);
        box(metal, iron, 0, -0.055, 0.16, 0.118, 0.121, 0.023, 0, 0.357);
    });

    level();
};

const buildPrecinct = (builder, b) => {
    const {box, metal} = builder;
    const top = b.height - 0.484;

    const {w: l, l: w} = b;

    buildBrickOffice(builder, {w, l, top, brick, skirt: 0x74_77_76}, (span, dir, short) => {
        const street = !short && dir < 0;

        buildBrickFace(builder, {
            w: span,
            base: 1.074,
            h: 3.162,
            top: short ? b.height : top,
            n: short ? 2 : 12,
            border: short ? span * 0.25 : 0,
            width: 1.667,
            height: 1.689,
            grille: street || dir > 0 ? 3 : 2,
            color: brick,
            door: street ? 5 : undefined,
            seed: short ? 0.173 : 0.327,
        });

        if (short) {
            if (dir > 0) {
                buildSouthWall(builder);
            } else {
                box(metal, 0x77_3a_39, 6.248, 4.945, 0.193, 0.153, 5.617, 0.149);
                buildCondenser(builder, 6.051, 3.314, 0.244, -1, 0.823);
            }
        } else if (street) {
            buildBasement(builder);
            buildStreetPlate(builder);
        }
    });

    addPrecinctEntrances(builder, w, l);
};

export const registerPrecinct = (block, site, frame, cityData) => {
    block(3269, buildPrecinct, Math.PI * 0.5, 1160);
    block(3284, buildMigrationOffice, Math.PI, 1081);
    block(3287, buildWorkshops, 0, 815);
    const garage = getCourtyardEdgeFrame(frame, cityData.architecture[3287], 6);
    site(garage, buildGarageCanopy, 568, 24);
    const b = cityData.architecture[3269];
    const yard = frame(b.x, b.z, b.a + Math.PI * 0.5);
    site(yard, buildPrecinctYard, 611, 62);
    site(yard, buildPatrolLine, 397, 39);
    site(frame(...parkingAxis), buildVisitorParking, 583, 67);
};
