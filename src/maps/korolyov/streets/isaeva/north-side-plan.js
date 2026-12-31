import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {rect} from '../../../../core/planar.js';
import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

export const isaeva7Entrances = [8, 10, 12, 14];

// the two covered passages flank the lower children's centre between the towers
export const isaevaBridges = [
    [-16.7, -8.7, 3.4, 13.2],
    [7.3, 15.3, 9.85, 15.2],
];

export const getIsaevaWings = points => [
    [...points.slice(0, 15), [-16.7, 6.4], ...points.slice(46)],
    [
        [-8.7, 9.85],
        [7.3, 9.85],
        [7.3, 17],
        [-8.7, 17],
    ],
    [[15.3, 9.85], ...points.slice(18, 39)],
];

export const addIsaeva3BWalls = (building, add) => {
    const {x, z, c, s, a} = building;

    const frame = {
        at: (u, v) => [x + c * u - s * v, z + s * u + c * v],
        local: (u, v) => [c * (u - x) + s * (v - z), c * (v - z) - s * (u - x)],
    };

    const wings = getIsaevaWings(corners(building, frame));

    const wall = (u, v, w, l, angle, height) => {
        const shape = rect(...frame.at(u, v), w, l, a + angle);
        shape.house = building;
        add(shape, height);
    };

    for (const [index, points] of wings.entries()) {
        for (const [i, [u, v]] of points.entries()) {
            const [p, q] = points[(i + 1) % points.length];

            wall(
                (u + p) / 2,
                (v + q) / 2,
                Math.hypot(p - u, q - v),
                0.21,
                Math.atan2(q - v, p - u),
                index === 1 ? 11.6 : building.height,
            );
        }
    }

    building.gates = isaevaBridges.map(([left, right, back, front]) => {
        const mid = (front + back) / 2;

        for (const u of [left + 0.38, right - 0.38]) {
            wall(u, mid, 0.76, front - back, 0, 10.8);
        }

        const [gx, gz] = frame.at(0, mid);

        return {
            x: gx,
            z: gz,
            c,
            s,
            a,
            half: (front - back) / 2,
            left: left + 0.76,
            right: right - 0.76,
            cap: building.y + 5.12,
        };
    });
};

export const prepareIsaevaNorthSide = (
    cityData,
    {estate, block, glow, frame, path, pave, apron, entry},
) => {
    const {f, bench, plantedBed} = estate(5647);

    for (const [left, right, back, front] of isaevaBridges) {
        apron(f, left, back - 2, right, left < 0 ? 24.6 : 33.91);
        const mid = (right + left) / 2;
        path(f, mid, back - 4, mid, front + 7, 4.9, 1);
        glow(f, mid, (back + front) / 2, 4.87, 0xff_e8_ba);
    }

    entry(2204, -1, 38.6, 47.8);
    entry(2204, -1, 64.5, 73.1);
    pave(f, -8.7, 16.7, 7.3, 27.1);
    block(f, -0.7, 18.18, 5.46, 2.4, 0.64);
    bench(-5.4, 20.1);
    plantedBed(4.72, 20.3, 1.65);

    for (const [x, z] of [
        [-29, 6.41],
        [31.8, 28.12],
    ]) {
        block(f, x, z + 1.57, 5.64, 3.13, 1.04);
        block(f, x + 6.07, z + 0.99, 6.58, 1.5, 0.87);
        pave(f, x - 5, z, x + 9.5, z + 5.71);
        glow(f, x, z + 1.2, 3.97, 0xff_ed_c9);
    }

    for (const [id, i, w] of [
        [5645, 2, 33],
        [5646, 3, 23],
    ]) {
        const shop = getCourtyardEdgeFrame(frame, cityData.architecture[id], i);
        pave(shop, -w / 2, 0, w / 2, 5.2);
        glow(shop, 0, 1.08, 3.04, 0xff_e8_c4);
    }

    const mall = cityData.architecture[5992];
    const main = getCourtyardEdgeFrame(frame, mall, 4);
    const glass = getCourtyardEdgeFrame(frame, mall, 6);
    pave(main, -5.41, 0, 5.41, 5.92);
    pave(glass, -7.3, 0, 7.38, 3.46);
    block(main, 0, 1.88, 5.34, 3.76, 1.01);
    glow(main, 0, 1.18, 4.27);
    path(main, 0, 4.74, 0, 14.78, 2.26, 1);
    const garden = estate(glass);
    garden.railing(-6.62, 3.21, 6.74, 3.21, 0x84_82_7d, 0.63, 7);
    garden.tree(-1.73, 7.92, 9.42, 2);
    garden.tree(3.96, 7.51, 8.67, 2);

    for (let k = -5; k <= 5; k += 2) {
        garden.plantedBed(k, 2.26, 1.12);
    }

    const house = cityData.architecture[5706];

    for (const i of isaeva7Entrances) {
        const door = getCourtyardEdgeFrame(frame, house, i);
        block(door, 0, 1.03, 4.36, 2.1, 3.1);
        pave(door, -2.72, 0, 2.72, 5.72);
        path(door, 0, 2.61, 0, 9.6, 1.92, 1);
        glow(door, 0, 1.81, 2.81, 0xff_e9_c8);
    }

    for (const i of [6, 16]) {
        const shop = getCourtyardEdgeFrame(frame, house, i);
        block(shop, 0, 1.13, 3.72, 1.91, 0.61);
        pave(shop, -3.2, 0, 3.2, 4.65);
    }
};
