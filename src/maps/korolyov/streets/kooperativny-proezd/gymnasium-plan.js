import {prepareSchoolyard} from './schoolyard-plan.js';

// оси нового корпуса развёрнуты от проезда, локальная ось z направлена к площадкам
export const primaryWings = [
    [-29.98, -22.27, -26.84, 6.09, 9.016],
    [-26.84, -22.27, -3.2, 9.56, 9.016],
    [-29.98, 13.35, -26.84, 22.29, 12.378],
    [-26.84, 9.56, 28.313, 22.29, 12.378],
    [18.2, 1.65, 28.313, 9.56, 12.378],
    [28.313, 1.65, 39.59, 22.29, 8.788],
    [39.59, 1.65, 43.32, 22.29, 4.587],
];

export const getPrimarySchoolOutline = b =>
    [
        [-29.98, -22.27],
        [-3.2, -22.27],
        [-3.2, 9.56],
        [18.2, 9.56],
        [18.2, 1.65],
        [43.32, 1.65],
        [43.32, 22.29],
        [-29.98, 22.29],
        [-29.98, 13.35],
        [-26.84, 13.35],
        [-26.84, 6.09],
        [-29.98, 6.09],
    ].flatMap(([x, z]) => [10 * (b.x - x * b.c + z * b.s), 10 * (b.z - z * b.c - x * b.s)]);

export const bridge = {x: -36.71, z: -14.653, w: 13.53, l: 3.18, clearance: 3.884, top: 8.906};
export const oldCanopy = {x: 8.04, z: 21.886, w: 9.604, l: 10.33, clearance: 4.197, top: 5.013};

export const prepareGymnasium9 = (cityData, helpers) => {
    const {estate, frame, block, glow} = helpers;
    prepareSchoolyard(cityData, helpers);
    const {f} = estate(113);
    const {f: primary} = estate(5692, Math.PI);

    const cover = (axes, part, y) => {
        const {x, z, w, l, clearance} = part;

        const roof = {
            ...frame(...axes.at(x, z), axes.a),
            cap: y + clearance,
            left: -w * 0.5,
            right: w * 0.5,
            half: l * 0.5,
            wide: true,
        };

        cityData.roofs.add(roof, roof.x, roof.z, w + 2, l + 2);
    };

    cover(f, oldCanopy, cityData.architecture[113].y);
    cover(primary, bridge, cityData.architecture[5692].y);

    cover(
        primary,
        {x: -28.41, z: 9.72, w: 3.14, l: 7.26, clearance: 3.774},
        cityData.architecture[5692].y,
    );

    for (const x of [-42.061, -31.214]) {
        block(primary, x, bridge.z, 0.691, 2.573, bridge.clearance);
    }

    for (const x of [4.85, 11.23]) {
        block(f, x, 24.76, 0.895, 0.894, oldCanopy.clearance);
    }

    block(f, 8.04, 20.845, 7.36, 8.14, 0.694);
    block(primary, -28.43, 9.72, 3.124, 7.129, 0.487);
    block(f, 8.04, 25.69, 5.464, 1.614, 0.621);
    block(f, 1.118, 20.23, 6.53, 1.911, 0.711);
    block(primary, -30.679, 9.72, 1.464, 5.502, 0.408);
    block(primary, 44.438, 10.318, 2.073, 3.407, 0.508);
    block(primary, -30.97, -12.531, 1.93, 2.646, 0.554);
    block(primary, -1.401, -16.998, 3.246, 5.742, 4.234, 'rail');

    for (const z of [-12.762, -2.01, 8.781]) {
        block(primary, -1.169, z, 0.247, 0.247, 4.26);
    }

    glow(f, 8.04, 21.28, 4.044);
    glow(primary, -28.581, 9.721, 3.674);
};
