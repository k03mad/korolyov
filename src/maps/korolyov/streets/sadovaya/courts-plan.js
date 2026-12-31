import {createPromenadeLayout} from '../../buildings/courtyard-layout.js';

export const court10 = [-3015.981, -1801.3, 0.266];
export const court6 = [-3016.388, -1662.965, -0.032];
export const bins = [-2976.83, -1778.43, 1.489];
export const nearSubstation = [-3048.057, -1784.971, 1.642];
export const taxi = [0.012, 11.344];

export const addSadovayaSubstation = add => {
    add({
        origin: [-3053.397, -1784.48, 0.089],
        loop: [
            [2.947, 3.415],
            [-2.947, 3.415],
            [-2.947, -3.415],
            [2.947, -3.415],
        ],
        kind: 7,
        height: 3.446,
    });

    add({
        origin: [-3016.556, -1688.675, -0.032],
        loop: [
            [3.38, 3.136],
            [-3.38, 3.136],
            [-3.38, -3.136],
            [3.38, -3.136],
        ],
        kind: 7,
        height: 3.328,
    });
};

export const northernPlay = [
    ['swing', 6.647, -3.914, 3.925, 1.905, -1.545],
    ['twin', -0.544, 0.411, 6.703, 5.869, 0],
    ['rope', 6.452, 3.208, 4.118, 4.113, 0],
    ['seesaw', -5.904, 5.081, 3.527, 0.537, 0.014],
    ['swing', -6.949, -1.276, 3.925, 1.905, 1.567],
    ['hut', -3.807, -4.615, 1.549, 1.451, 0.013],
];

export const southernPlay = [
    ['slide', 0.26, 0.332, 6.682, 5.722, 0.584],
    ['swing', -3.398, 5.295, 3.927, 1.905, 0.033],
    ['sand', -3.142, -9.352, 3.159, 3.157, 0.016],
    ['hut', 4.798, 5.923, 1.575, 1.519, 0],
    ['seesaw', -3.689, -4.618, 3.547, 0.548, 0.322],
    ['round', 4.233, -4.372, 1.909, 1.907, 0],
];

const toyHeights = {
    sand: 0.323,
    slide: 4.216,
    twin: 4.096,
    seesaw: 1.034,
    swing: 2.613,
    rope: 2.943,
    hut: 2.084,
    round: 0.878,
};

export const courtEdges = (north, draw) => {
    const x = north ? 9.697 : 6.714;
    const z = north ? 6.821 : 7.77;

    for (const s of [-1, 1]) {
        if (north) {
            draw(-x, s * z, -1.272, s * z);
            draw(1.319, s * z, x, s * z);
            const door = s < 0 ? -3.482 : 0.105;
            draw(s * x, -z, s * x, door - 1.144);
            draw(s * x, door + 1.144, s * x, z);
        } else if (s < 0) {
            draw(-3.957, -z, x, -z);
            draw(-x, -z, -x, z);
        } else {
            draw(-x, z, x, z);
            draw(x, -z, x, -0.133);
            draw(x, 2.427, x, z);
        }
    }
};

const preparePlayArea = ({estate, frame, block, tileArea}, origin, toys, x, z) => {
    const {f, bench, plantedBed} = estate(frame(...origin));
    tileArea(f, -x, -z, x, z);

    for (const [kind, u, v, w, l, a] of toys) {
        const height = toyHeights[kind];
        block(f, u, v, w, l, height, 'rail', a);
    }

    if (origin === court10) {
        for (const u of [0.453, 3.461]) {
            bench(u, -z + 0.473);
        }

        bench(-3.592, z - 0.494, Math.PI);
        bench(x - 0.479, 0.348, Math.PI * 0.5);
    } else {
        bench(x - 0.523, -1.642, Math.PI * 0.5);
        bench(-x + 0.553, 0.893, -Math.PI * 0.5);
        bench(-0.096, -z - 1.024, Math.PI);
    }

    plantedBed(-x - 1.401, z * 0.664, 1.271, 2, 1.894);
    plantedBed(x - 1.581, -z - 1.734, 1.424, 2, 2.866);

    courtEdges(origin === court10, (u, v, r, t) => {
        block(
            f,
            (u + r) * 0.5,
            (v + t) * 0.5,
            Math.hypot(u - r, v - t) + 0.05,
            0.109,
            origin === court10 ? 0.557 : 0.768,
            'rail',
            Math.atan2(t - v, r - u),
        );
    });

    return f;
};

const paveTrail = (path, f, points, width, tone = 2) => {
    for (let i = 1; i < points.length; i++) {
        path(f, ...points[i - 1], ...points[i], width, tone);
    }
};

const visitBays = ({architecture}, frame, visit) => {
    const row = (origin, x, z, a, slots, step = 2.662) => {
        visit(frame(...origin.at(x, z), origin.a + a), slots, step);
    };

    row(frame(...bins), -8.157, -1.784, Math.PI, [true, false, true]);
    row(frame(-3053.397, -1784.48, 0.089), 0.518, 6.532, 0, [true, false, true], 2.587);

    for (const id of [2570, 2571]) {
        const b = architecture[id];
        const f = frame(b.x, b.z, b.a);

        if (id === 2570) {
            row(f, b.w * 0.25 - 0.276, 26.83, -0.015, [true, true, false, true]);
        } else {
            for (let i = 0; i < 3; i++) {
                row(
                    f,
                    (i - 1) * b.w * 0.25 - 0.275,
                    25.521 - i * 0.528,
                    -0.028,
                    i === 2 ? [true, true, false, true] : [true, false, true, true],
                );
            }
        }
    }
};

const prepareParking = (cityData, {frame, apron, kerb}) => {
    visitBays(cityData, frame, (f, spaces, step) => {
        const half = spaces.length * step * 0.5 + 0.311;
        apron(f, -half, -2.962, half, 4.118, -0.024, cityData.plantingCover);

        kerb(
            f,
            [
                [-half, 2.938],
                [-half, -2.746],
                [-half + 0.341, -2.997],
                [half - 0.332, -2.997],
                [half, -2.761],
                [half, 2.917],
            ],
            0.136,
        );
    });
};

export const placeSadovayaCars = (cityData, park, frame) => {
    visitBays(cityData, frame, (f, spaces, step) => {
        for (const [index, occupied] of spaces.entries()) {
            if (!occupied) {
                continue;
            }

            const x = (index + 0.5 - spaces.length / 2) * step;

            park(
                ...f.at(x, 0.07 * Math.sin(f.x + index)),
                f.a + 0.032 * Math.sin(x) + (index % 2 ? Math.PI : 0),
                false,
                -0.022,
                true,
            );
        }
    });
};

const prepareCourt10 = (cityData, helpers) => {
    const {estate, frame, path, apron, block} = helpers;
    const f = preparePlayArea(helpers, court10, northernPlay, 9.673, 6.808);

    // footpaths from all four approaches converge on the hard surface
    paveTrail(
        path,
        f,
        [
            [-45.55, -14.95],
            [-27.692, -10.038],
            [-16.776, -5.382],
            [-9.606, -3.492],
        ],
        1.436,
    );

    paveTrail(
        path,
        f,
        [
            [30.46, -31.93],
            [10.78, -8.692],
            [10.98, 7.551],
            [24.122, 7.384],
            [30.407, 11.841],
            [37.682, 17.465],
            [51.86, 15.41],
        ],
        1.324,
    );

    path(f, 9.576, 0.137, 11.035, 0.081, 1.434, 2);

    paveTrail(
        path,
        f,
        [
            [-20.66, 34.55],
            [-10.659, 10.28],
            [-6.852, 8.314],
            [10.98, 7.551],
        ],
        1.394,
    );

    path(f, -0.017, 8.137, 0.016, 6.693, 1.581, 2);

    const g = frame(-3005.56, -1811.62, 0);
    const {tree, plantedBed} = estate(g);

    for (let i = 0; i < 13; i++) {
        for (let j = 0; j < 7; j++) {
            const x = -35.67 + i * 5.621 + 1.573 * Math.cos(i * 0.963 + j * 2.345);
            const z = -8.231 + j * 6.831 + 1.421 * Math.sin(i * 1.654 - j * 1.312);

            if ((x > -27 && x < 8 && z > -3 && z < 26) || z > 32 || (i > 10 && z > 21)) {
                continue;
            }

            if ((3 * i + 5 * j) % 7 > 1) {
                tree(x, z, 12.273 + 3.717 * Math.sin(i + j * 3.626), i % 4 ? 0 : 6);
            }

            if ((i + j) % 3 === 1) {
                plantedBed(x - 0.583, z + 0.817, 1.312, 2, 2.733);
            }
        }
    }

    // the parking bay starts to the east of the substation
    const bank = frame(-3053.397, -1784.48, 0.089);
    apron(bank, -6.88, -4.891, 4.113, 8.114, -0.024, cityData.plantingCover);
    const waste = frame(...nearSubstation);
    block(waste, 0, 0, 6.693, 2.411, 2.513);
    apron(waste, -3.884, -4.657, 3.994, 3.693, -0.024, cityData.plantingCover);
    const bin = frame(...bins);
    block(bin, 0, 0, 6.653, 2.384, 2.55);
    apron(bin, -4.371, -6.46, 4.091, 1.824, -0.024, cityData.plantingCover);
};

const prepareCourt6 = helpers => {
    const {path, estate, block} = helpers;
    const f = preparePlayArea(helpers, court6, southernPlay, 6.696, 7.748);
    block(f, ...taxi, 0.109, 0.114, 2.3, 'rail');

    paveTrail(
        path,
        f,
        [
            [11.617, -12.616],
            [8.013, -5.842],
            [8.102, 8.682],
            [4.606, 9.109],
            [0.278, 23.242],
            [-4.039, 42.589],
            [-11.748, 58.571],
            [-18.94, 72.4],
        ],
        1.106,
    );

    path(f, 6.577, 1.231, 8.128, 1.231, 1.184, 2);
    path(f, -5.764, -13.477, -5.761, -7.65, 1.435, 1);
    const {tree, plantedBed} = estate(f);

    for (let i = 0; i < 10; i++) {
        const z = 13.547 + i * 6.151;
        const x = 1.896 - i * 2.318;
        tree(x + 6.773, z + 0.417, 13.139 + 3.753 * Math.sin(i), i % 3 ? 0 : 6);

        if (i < 8) {
            tree(x - 8.174, z + 0.141, 10.738 + 3.416 * Math.cos(i), 2);
        }

        if (i % 2 === 0) {
            plantedBed(x + 5.774, z + 1.525, 1.331, 2, 2.963);
        }
    }
};

export const prepareSadovayaCourts = (cityData, helpers) => {
    prepareParking(cityData, helpers);
    prepareCourt10(cityData, helpers);
    prepareCourt6(helpers);
    const {estate, block, path, glow, apron} = helpers;
    const stroll = createPromenadeLayout(cityData, 15_166);

    for (const id of [2570, 2571]) {
        const b = cityData.architecture[id];
        const {f, tree, plantedBed, bench} = estate(id);
        const v = b.l * 0.5;
        const north = id === 2570;
        const aisle = v + 3.842;

        path(
            f,
            -b.w * 0.5 - (north ? 17.872 : 8.311),
            aisle,
            b.w * 0.5 + (north ? 10.76 : 8.753),
            aisle,
            1.783,
            1,
        );

        stroll(f, -b.w * 0.421, aisle, b.w * 0.423, aisle, 2);

        for (let i = 0; i < 4; i++) {
            const x = b.w * (i - 1.5) * 0.25;
            const edge = north ? 30.418 - 0.137 * i : 29.005 - 0.525 * i;
            block(f, x, v + 0.713, 2.148, 1.432, 2.933);
            glow(f, x, v + 0.455, 2.635);
            apron(f, x - 1.283, v - 0.09, x + 1.291, aisle + 0.136, -0.024, cityData.plantingCover);
            path(f, x, aisle, x - 0.568, edge, 2.131, 1);

            if (i % 2 === Number(north)) {
                bench(x + 3.361, aisle - 1.541);
            }

            for (const s of [-1, 1]) {
                plantedBed(x + s * 3.731, v + 1.118, 1.147, 2, 3.252);
                plantedBed(x + s * 3.447, aisle + 2.037, 1.358, 2, 3.41);

                tree(
                    x + 5.113 * s,
                    aisle + 3.684,
                    12.473 + 3.731 * Math.sin(x + s),
                    i % 3 === 0 ? 6 : 0,
                );

                if (north || i === 0) {
                    tree(
                        x + 5.473 * s,
                        aisle + 8.441,
                        12.843 + 3.781 * Math.cos(i),
                        s === 1 ? 2 : 0,
                    );
                }
            }

            if (north && i < 2) {
                tree(x + b.w * 0.125, edge - 3.755, 14.249, 0);
            }
        }

        for (let i = 0; i < 16; i++) {
            const x = ((i - 7.5) * b.w) / 16;
            plantedBed(x, -v - 1.751, 1.279, 2, 2.238);

            tree(
                x,
                -v - 3.771 + Math.sin(i),
                11.945 + 3.228 * Math.sin(1.944 * i),
                i % 4 === 0 ? 6 : 0,
            );

            if (north) {
                tree(
                    x - 0.668,
                    -v - 12.118 + 2.27 * Math.cos(i),
                    14.593 + 2.84 * Math.sin(i),
                    i % 3 ? 2 : 0,
                );
            }
        }
    }
};
