import {buildPlayHouse, buildSandbox} from '../../../../../city/furniture/small-playground.js';
import {mat} from '../../../../../city/furniture/sports-ground.js';
import {buildPreschoolPlayShelter} from '../../sadovaya/preschool-yard.js';

import {
    frontSections,
    houses,
    north,
    playAreas,
    sandboxes,
    sheds,
    shelters,
    south,
} from './grounds.js';
import {serviceGate, wicket} from './walkways.js';

const rust = 0xaa_50_30;
const green = 0x31_5e_50;
const iron = 0x49_49_41;
const sides = [-1, 1];

const buildShed = ({box, plaster, metal}, w, d) => {
    box(plaster, 0xcc_c6_b6, 0, 1.111, 0, w, 2.797, d);
    box(metal, 0x76_61_54, 0, 2.564, 0, w + 0.387, 0.174, d + 0.364, 0, 0.052);
    box(metal, 0x5c_63_58, 0, 1.067, d * 0.5 + 0.039, 1.763, 2.243, 0.151);
    box(metal, iron, 0, 1.122, d * 0.5 + 0.135, 0.074, 2.205, 0.073);
};

const buildFrontFrame = ({box, metal}, w) => {
    for (const s of sides) {
        box(metal, rust, s * (w * 0.5 - 0.043), 0.952, 0.061, 0.071, 1.849, 0.058);
        box(metal, rust, s * (w * 0.5 - 0.241), 0.959, 0.067, 0.067, 1.563, 0.067);
        box(metal, rust, 0, 0.952 + s * 0.886, 0.061, w, 0.071, 0.059);
        box(metal, rust, 0, 0.959 + s * 0.747, 0.067, w - 0.411, 0.069, 0.069);
        box(metal, rust, 0, 0.952 + s * 0.813, 0.073, 0.064, 0.175, 0.064);
        box(metal, rust, s * (w * 0.5 - 0.154), 0.954, 0.075, 0.22, 0.059, 0.042);
    }
};

const buildWicket = ({box, line, metal}) => {
    box(metal, 0x21_40_39, 0, 0.987, 0, 1.193, 1.907, 0.061);
    box(metal, green, 0, 1.968, 0.033, 1.368, 0.095, 0.134);

    for (const s of sides) {
        box(metal, green, s * 0.607, 0.896, 0, 0.095, 2.152, 0.129);
        box(metal, rust, s * 0.687, 0.93, 0.01, 0.081, 2.064, 0.109);
        const spiral = [];

        for (let i = 0; i <= 17; i++) {
            const t = i * 0.475;
            const r = 0.029 + 0.0062 * i;
            spiral.push([s * (0.147 + Math.cos(t) * r), 0.93 + Math.sin(t) * r, 0.086]);
        }

        spiral.push([s * 0.415, 0.838, 0.086], [s * 0.553, 0.857, 0.086]);
        line(metal, 0x63_8d_76, spiral, 0.024, 0.021);
    }

    for (let i = -3; i <= 3; i++) {
        const x = i * 0.158;
        box(metal, 0x57_87_73, x, 0.992, 0.073, 0.023, 1.863, 0.027);
        const ring = [];

        for (let j = 0; j <= 12; j++) {
            const a = (j * Math.PI) / 6;
            ring.push([x + 0.074 * Math.cos(a), 1.826 + 0.092 * Math.sin(a), 0.075]);
        }

        line(metal, 0x62_85_74, ring, 0.019, 0.019);
    }

    box(metal, iron, 0.629, 1.159, 0.088, 0.085, 0.172, 0.061);
};

const buildServiceGate = ({box, metal}) => {
    for (const s of sides) {
        box(metal, green, 1.03 * s, 0.919, 0, 2.027, 1.77, 0.061);
        box(metal, rust, s * 2.087, 0.928, 0, 0.093, 2.074, 0.133);

        for (let i = 0; i < 13; i++) {
            box(metal, 0x3e_6e_5f, (0.091 + 0.158 * i) * s, 0.919, 0.048, 0.057, 1.76, 0.054);
        }
    }
};

const buildPlanter = ({box, concrete, drum}) => {
    box(concrete, 0xd1_c7_b5, 0, 0.081, 0, 0.386, 0.163, 0.386);
    drum(concrete, 0xdd_d4_c4, 0, 0.329, 0, 0.417, 0.391, 0.122, 8);
    drum(concrete, 0x57_4d_3a, 0, 0.528, 0, 0.369, 0.032, 0.372, 8);
};

export const gardenOrigin = [271, 130];

export const buildBerezkaGarden = builder => {
    const [cx, cz] = gardenOrigin;
    const {box, metal, level} = builder;

    const place = (x, z, a, render) =>
        builder.pose(x - cx, builder.ground(x - cx, z - cz), z - cz, a, () => render(builder));

    for (const [x, z, u, v] of playAreas) {
        mat(builder, x - cx, z - cz, u - cx, v - cz, 0x95_88_69, 0.027);
    }

    for (const [x, z, a] of shelters) {
        place(x, z, a, b => buildPreschoolPlayShelter(b, 0x72_92_99));
    }

    for (const [x, z, w, d] of sheds) {
        place(x, z, z > 130 ? Math.PI : 0, b => buildShed(b, w, d));
    }

    level(261);

    for (const [x, z] of sandboxes) {
        place(x, z, 0, buildSandbox);
    }

    for (const [x, z] of houses) {
        place(x, z, 0, b => buildPlayHouse(b, false));
    }

    for (const [x, u] of frontSections) {
        const n = Math.max(1, Math.round((u - x) / 2.712));
        const w = (u - x) / n;

        for (let i = 0; i < n; i++) {
            place(x + (i + 0.5) * w, south, 0, b => buildFrontFrame(b, w));
        }
    }

    place(wicket, south, 0, buildWicket);
    place(serviceGate, south, 0, buildServiceGate);

    place(wicket, north, 0, () => {
        for (const x of [-1.77, -0.512, 1.77]) {
            box(metal, green, x, 0.925, 0, 0.086, 2.146, 0.115);
        }

        box(metal, green, 0, 1.022, 0, 3.546, 0.075, 0.099);
    });

    for (const s of sides) {
        for (const z of [151.81, 159.452]) {
            place(wicket + s * 2.481, z, 0, buildPlanter);
        }

        for (let i = 0; i < 9; i++) {
            place(wicket + s * 2.165, 151.307 + 1.626 * i, 0, b =>
                b.box(b.concrete, 0xd8_cf_ba, 0, 0.016, 0, 0.154, 0.257, 1.613),
            );
        }
    }

    level();
};
