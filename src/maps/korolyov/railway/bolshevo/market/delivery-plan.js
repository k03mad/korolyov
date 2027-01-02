import {addFenceColliders, getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

// ось повернута вдоль погрузочной рампы, положительное направление идёт к переходу
const loadingAt = [-613.7, -1455.1, 2.09625435];

const workshop = [
    [45.159, -1.62],
    [42.629, -5.64],
    [15.002, -5.944],
    [11.791, -2.783],
    [2.632, -1.636],
    [-0.244, -4.921],
    [-20.067, -5.261],
    [-21.812, -2.081],
    [-41.32, -0.89],
];

export const getDeliveryOutline = xy => {
    const [x, z, a] = loadingAt,
        c = Math.cos(a),
        s = Math.sin(a);

    return [
        ...xy.slice(0, 22),
        ...workshop.flatMap(([u, v]) => [(x + c * u - s * v) * 10, (z + s * u + c * v) * 10]),
    ];
};

export const trackScreen = [
    [-648.845, -1423.652],
    [-643.1, -1432.03],
    [-637.22, -1438.68],
    [-629.28, -1451.07],
    [-619.04, -1467.45],
    [-613.73, -1475.92],
    [-610.09, -1483.06],
    [-602.98, -1496.28],
    [-596.55, -1507.58],
    [-593.24, -1514.26],
    [-589.73, -1523.45],
    [-586.36, -1535.5],
    [-581.96, -1552.37],
    [-576.511, -1570.087],
    [-572.4, -1592.4],
    [-565.9, -1627],
];

export const paymentStand = [-644.13, -1415.04, 0.621];
export const crossingPallets = [-650.229, -1420.836, -0.793];

export const deliveryPosts = [
    [-642.44, -1416.07],
    [-641.2, -1415.47],
    [-639.95, -1414.86],
];

export const dockLocations = [
    // грань, ширина, вылет платформы и число пролётов
    [12, 27.629, 3.649, 5],
    [16, 19.826, 3.202, 4],
];

export const loadingRamp = {x: 10.761, width: 2.156, length: 4.673};

export const loadingStairs = [
    [12, 14.419, 0.861, 1.023],
    [16, 7.297, 1.444, 1.168],
];

export const prepareLoadingLane = (cityData, {frame, block, tiles, glow, pad}) => {
    const origin = frame(0, 0);
    const rear = frame(...loadingAt);
    const building = cityData.architecture[5760];
    const cover = cityData.plantingCover;
    const surf = (f, points) => tiles(f, points, 'asphalt', -0.025, cover);

    surf(origin, [
        [-656.935, -1416.65],
        [-652.452, -1419.976],
        [-648.702, -1423.565],
        [-640.138, -1413.503],
        [-644.426, -1405.238],
        [-654.472, -1407.973],
    ]);

    // у профлиста остаётся узкая полоса земли
    surf(rear, [
        [45.79, 13.89],
        [36, 12.213],
        [26, 11.337],
        [11.3, 10.719],
        [-8, 10.089],
        [-18, 9.779],
        [-26, 10.19],
        [-41, 10.658],
        [-54, 10.761],
        [-61.44, 11.239],
        [-71.15, 12.846],
        [-83.27, 15.947],
        [-83.27, 6.11],
        [-54, 1.932],
        [-42.21, -0.968],
        [33.05, -2.16],
        [46.201, -1.23],
    ]);

    surf(rear, [
        [-83.27, 15.947],
        [-100.07, 20.646],
        [-119.48, 26.541],
        [-129.77, 29.041],
        [-130.041, 23.502],
        [-83.27, 9.146],
    ]);

    addFenceColliders(origin, block, trackScreen, 2.978);

    for (const [x, z] of deliveryPosts) {
        block(origin, x, z, 0.081, 0.081, 0.898, 'rail');
    }

    const [px, pz, angle] = paymentStand;
    block(origin, px, pz, 0.586, 0.107, 1.754, 'rail', angle);

    const [u, v, a] = crossingPallets;
    block(origin, u, v, 1.167, 0.869, 0.493, 'wood', a);

    for (const [id, width, reach] of dockLocations) {
        const f = getCourtyardEdgeFrame(frame, building, id);
        block(f, 0, reach * 0.5, width + 0.346, reach + 0.321, 0.803);
        const [, x, w, length] = loadingStairs.find(item => item[0] === id);
        block(f, x, reach + length * 0.5, w, length + 0.143, 1.476, 'rail');
        glow(f, 0, reach - 1, 4.163, 0xff_ed_cd);

        if (id === 12) {
            const ramp = loadingRamp;

            block(
                f,
                ramp.x,
                reach + ramp.length * 0.5,
                ramp.width + 0.098,
                ramp.length,
                1.116,
                'rail',
            );
        }
    }

    // два ряда на южной стороне, с проходом к металлическому спуску
    pad(rear, 28.564, 1.065, 0.017, [true, true, false, false, false, false, true], 2.723, cover);
    pad(rear, 7.811, 1.113, -0.091, [true, true, false, true], 2.71, cover);
};

export const placeDeliveryCars = (park, borders) => {
    const [x, z, a] = loadingAt;

    const c = Math.cos(a),
        s = Math.sin(a);

    const at = (u, v) => [x + c * u - s * v, z + s * u + c * v];

    const row = (x0, z0, turn, step, places) => {
        const angle = a + turn;

        const dx = Math.cos(turn),
            dz = Math.sin(turn);

        for (let i = 0; i <= places.length; i++) {
            const along = (i - 0.5) * step;
            const [u, v] = at(x0 + dx * along, z0 + dz * along);
            borders.push({x: u, z: v, c: Math.cos(angle), s: Math.sin(angle), shop: true});

            if (places[i]) {
                const t = i * step;

                park(
                    ...at(x0 + dx * t, z0 + dz * t),
                    angle + (i % 2 ? Math.PI : 0) + 0.026 * Math.cos(t * 2.72),
                    false,
                    -0.021,
                    true,
                );
            }
        }
    };

    row(-40.02, 2.151, -0.061, 2.733, [true, false, false, true, false, false, true]);
    row(-13.169, 1.173, 0.017, 2.719, [false, true, true, false]);
    // фургон у торца второй рампы разгружается вдоль проезда
    park(...at(-17.724, 1.971), a - Math.PI / 2, false, -0.023, true, true);
};
