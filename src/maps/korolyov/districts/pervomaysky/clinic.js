import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildSchoolRoof} from '../../buildings/facades/campus.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

const cream = 0xe3_e1_dd;
const slate = 0x5d_60_66;
const grey = 0x91_93_95;
const handrail = 0xc9_cc_d1;

const clinicSign = builder => {
    const {box, metal, panel, letters, light} = builder;
    box(metal, cream, 0, 4.677, 2.473, 8.059, 1.241, 0.118);
    const blue = light(0x14_40_8c, 1.178);
    const cyan = light(0x10_8a_c4, 1.246);
    panel(letters('НАША'), blue, -2.636, 4.891, 2.56, 1.055, 0.283);
    panel(letters('ПОЛИКЛИНИКА'), blue, -1.879, 4.502, 2.56, 2.595, 0.297);
    box(metal, blue, -0.032, 4.681, 2.579, 0.081, 0.893, 0.075);
    panel(letters('Служба'), cyan, 2.294, 4.904, 2.572, 1.769, 0.327);
    panel(letters('здоровья'), cyan, 2.566, 4.472, 2.572, 2.293, 0.334);

    const heart = builder.graphic(
        'health-heart',
        168,
        153,
        c => {
            c.fillStyle = '#fff';
            c.beginPath();
            c.moveTo(84, 150);
            c.bezierCurveTo(49, 122, 1, 86, 1, 44);
            c.bezierCurveTo(1, -1, 56, -17, 84, 29);
            c.bezierCurveTo(112, -17, 167, -1, 167, 44);
            c.bezierCurveTo(167, 86, 119, 122, 84, 150);
            c.fill();
        },
        true,
    );

    panel(heart, light(0xe3_22_3d), -3.521, 4.759, 2.57, 0.529, 0.484);
    panel(heart, cyan, 0.783, 4.875, 2.57, 0.79, 0.642);

    for (let i = -6; i <= 6; i++) {
        box(
            metal,
            cyan,
            0.783 + i * 0.058,
            4.248 + i * i * 0.005,
            2.55,
            0.104,
            0.104,
            0.09,
            0,
            0,
            i * 0.137,
        );
    }
};

const entrance = builder => {
    const {box, metal, granite} = builder;

    for (let j = 0; j < 4; j++) {
        buildShopBay(builder, (j - 1.5) * 4.624, 0.304, 4.434, 0.806, 3.319, {
            n: 4,
            frame: slate,
            id: 6,
            door: j === 1 || j === 2 ? 1 : -1,
            leaves: 2,
            sill: 0.067,
        });
    }

    for (const x of [-9.228, -4.614, 0, 4.614, 9.228]) {
        box(metal, slate, x, 2.349, 2.102, 0.341, 3.723, 0.414);
    }

    box(metal, 0xb7_b9_ba, 0, 4.655, 1.217, 19.29, 1.267, 2.454);
    box(metal, grey, 0, 5.299, 1.228, 19.411, 0.117, 2.562);
    clinicSign(builder);
    buildStoop(builder, 4.734, 0.257, 8.857, 0.8, 5, 0.16, 2.229);
    box(granite, 0x89_76_6c, -4.485, 0.163, 1.296, 9.587, 1.271, 2.411);
    // two opposed flights with a level return on the west side
    builder.pose(0, 0.399, 0, 0, () => ramp(builder, -0.362, 3.128, 0.406, 6.697, -1, handrail));
    box(granite, 0x82_73_6e, -7.944, 0.042, 3.85, 1.796, 0.721, 2.932);
    ramp(builder, -7.066, 4.57, 0.401, 6.447, 1, handrail);

    for (const v of [3.111, 3.821, 4.537]) {
        box(metal, handrail, -8.818, 0.838, v, 0.054, 0.978, 0.054);
    }

    for (const y of [0.912, 1.296]) {
        box(metal, handrail, -8.814, y, 3.83, 0.051, 0.061, 2.877);

        for (const v of [2.414, 5.23]) {
            box(metal, handrail, -7.956, y, v, 1.776, 0.056, 0.052);
        }
    }
};

export const buildPervomayskyClinic = (builder, b) => {
    const {box, metal} = builder;

    tracedWalls(builder, b, b.height, cream, (i, w) => {
        const front = i === 3;
        const n = [7, 3, 3, 6, 3, 3, 7, 11][i];

        casements(builder, 0, 0.051, w, front ? 2 : 3, {
            n,
            h: 3.88,
            base: front ? 4.458 : 0.578,
            height: 2.039,
            width: 1.877,
            tint: cream,
            tile: wallFinish.tile,
            kind: wallStyle.transom,
            plinth: slate,
            pipe: i !== 3,
            cap: 0.513,
            units: i === 7 ? 4 : 0,
        });

        for (let j = 0; j < n; j++) {
            const mid = ((j + 0.5 - n * 0.5) * w) / n;

            for (let k = front ? 1 : 0; k < 3; k++) {
                const base = 0.578 + k * 3.88;
                box(metal, slate, mid, base + 3.379, 0.092, 1.87, 0.794, 0.073);
                box(metal, slate, mid, base + 0.445, 0.098, 1.87, 0.768, 0.071);
                box(metal, grey, mid, base + 0.884, 0.168, 1.987, 0.072, 0.174);
            }
        }

        if (front) {
            entrance(builder);
        }

        if (i === 1) {
            addAddressPlate(builder, 'Первомайская', '19', 1.567, 3.461, 0.204);
        }

        if (i === 0) {
            box(metal, slate, -1.826, 1.634, 0.157, 1.852, 2.612, 0.221);
            box(metal, grey, -1.827, 3.238, 0.731, 2.437, 0.18, 1.571, 0, 0.067);
            buildStoop(builder, -1.826, 0.172, 2.067, 0.472, 3, 0.157, 0.715);
        }

        for (const h of [0.199, 0.596]) {
            box(metal, slate, 0, b.height + h, -0.222, w + 0.032, 0.04, 0.045);
        }

        const posts = Math.ceil(w / 2.053);

        for (let k = 0; k < posts; k++) {
            box(metal, slate, w * (k / posts - 0.5), b.height + 0.303, -0.223, 0.044, 0.618, 0.045);
        }
    });

    buildSchoolRoof(builder, 0, 5.039, 36.909, 10.578, b.height + 0.074, 3);
};
