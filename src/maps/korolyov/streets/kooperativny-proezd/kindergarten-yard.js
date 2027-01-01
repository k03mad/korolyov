import {
    kooperativnayaOrigin,
    gardenGate,
    gateWidth,
    gardenLights,
    kindergartenShelters,
    yardToys,
} from './kooperativnaya-plan.js';
import {buildPlayEquipment} from './playground.js';
import {buildSchoolGate} from './schoolyard.js';

const sides = [-1, 1];
const brown = 0x77_4c_3c;
const amber = 0xe6_ae_41;
const teal = 0x39_79_77;
const white = 0xed_e6_d7;

const buildSunshade = (builder, w, l, tint) => {
    const {box, metal, matte, level} = builder;
    box(matte, 0xb6_95_74, 0, 0.043, 0, w, 0.317, l);
    box(matte, white, 0, 1.128, l / 2 - 0.085, w, 1.929, 0.121);

    for (const s of sides) {
        box(matte, tint, s * (w / 2 - 0.133), 0.689, 0, 0.146, 1.015, l);

        for (let i = 0; i < 4; i++) {
            const x = (i / 3 - 0.5) * (w - 0.214);

            box(
                metal,
                tint,
                x,
                1.413 - s * 0.154,
                s * (l / 2 - 0.109),
                0.112,
                2.528 - s * 0.297,
                0.116,
            );
        }
    }

    const slope = 0.599 / l;
    box(metal, brown, 0, 2.646, 0, w + 0.429, 0.134, l + 0.527, 0, slope);
    level(165);
    box(matte, tint, 0, 2.047, l / 2 - 0.193, w - 0.327, 0.258, 0.102);

    for (let i = 0; i < 8; i++) {
        const x = ((i - 3.5) * w) / 8;

        box(
            matte,
            i % 2 ? tint : amber,
            x,
            1.273,
            l / 2 - 0.161,
            0.519,
            0.451,
            0.067,
            0,
            0,
            Math.PI / 4,
        );
    }

    for (let x = -w / 2; x <= w / 2 + 0.148; x += 0.277) {
        box(metal, 0x93_65_4e, x, 2.731, 0, 0.042, 0.051, l + 0.539, 0, slope);
    }

    box(matte, tint, 0, 0.522, l / 2 - 0.439, w - 0.348, 0.094, 0.451);

    for (const x of [-w * 0.394, 0, w * 0.394]) {
        box(metal, teal, x, 0.348, l / 2 - 0.454, 0.082, 0.373, 0.318);
    }

    level();
};

const buildSandbox = ({box, matte}) => {
    box(matte, 0xdb_c1_8f, 0, 0.066, 0, 3.065, 0.222, 2.894);

    for (const s of sides) {
        box(matte, teal, s * 1.605, 0.166, 0, 0.172, 0.38, 3.028);
        box(matte, amber, 0, 0.166, s * 1.483, 3.262, 0.38, 0.142);

        for (const v of sides) {
            box(matte, brown, s * 1.427, 0.366, v * 1.363, 0.538, 0.069, 0.509);
        }
    }
};

const buildPlayAreas = builder => {
    const {pose, ground, level, drum, metal} = builder;

    for (const [i, [x, z, w, l]] of kindergartenShelters.entries()) {
        pose(x, ground(x, z), z, 0, () => buildSunshade(builder, w, l, i % 2 ? teal : brown));
    }

    for (const [x, z] of gardenLights) {
        const y = ground(x, z);
        drum(metal, 0x56_56_4c, x, y + 1.573, z, 0.038, 3.237, 0.072, 7);
        drum(metal, brown, x, y + 3.156, z, 0.124, 0.222, 0.076, 7);

        builder.orb(
            builder.lamp,
            builder.light(0xff_f4_d5),
            x,
            y + 3.435,
            z,
            0.249,
            0.249,
            0.249,
            10,
        );
    }

    level(213);

    for (const [type, x, z, a] of yardToys) {
        if (type === 'sandbox') {
            pose(x, ground(x, z), z, a, () => buildSandbox(builder));
        } else {
            buildPlayEquipment(builder, type, x, z, a, 0.012);
        }
    }

    level();
};

export const registerKindergartenYard = (site, frame) => {
    const f = frame(...kooperativnayaOrigin);
    site(f, buildPlayAreas, 346, 115);

    site(
        frame(...f.at(gardenGate, 8.38), f.a + Math.PI),
        builder => buildSchoolGate(builder, gateWidth),
        238,
        3,
    );
};
