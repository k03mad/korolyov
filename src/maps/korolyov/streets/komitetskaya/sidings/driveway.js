import {groveRow, stationRow} from './rows-plan.js';

const plantBirches = ({tree, plantedBed}) => {
    // в полосе между тротуаром и грунтовым проездом есть просвет у поворота к настилу
    for (let i = 0; i < 32; i++) {
        const x = -42.6 + i * 2.489;
        const z = -13.526 - x * 0.056 + 0.212 * Math.sin(i * 3.481);
        const h = 1.992 + 0.471 * Math.sin(i * 2.14);
        plantedBed(x, z, h, 2, Math.min(1.74, (1.776 + 0.211 * i) / h));

        if (i % 3 !== 1 && i !== 3) {
            tree(x, z, 6.672 + 2.013 * Math.cos(i * 1.72), i % 3 === 0 ? 2 : 0, true, false, true);
        }
    }

    for (const [x, z, h] of [
        [-45.636, -4.35, 9.382],
        [-42.724, -4.516, 10.48],
        [-35.404, -11.871, 12.506],
        [-27.042, -12.24, 13.119],
        [-14.773, -12.866, 10.351],
        [-4.334, -13.619, 14.028],
        [8.294, -14.481, 10.448],
        [19.561, -15.248, 13.671],
        [26.865, -16.295, 11.027],
    ]) {
        tree(x, z, h, 3, true, false, true);
    }

    for (let i = 0; i < 5; i++) {
        plantedBed(
            -46.125 + i * 2.18,
            -3.928 + 0.167 * Math.sin(i),
            2.084 + 0.316 * Math.cos(i),
            2,
            1.592,
        );
    }
};

export const prepareSidingYards = (cityData, {tiles, frame, estate, entry}) => {
    const f = frame(...stationRow.origin);

    const east = cityData.plan.roads[1206],
        west = cityData.plan.roads[1217];

    const cover = east.vergeCover;
    west.vergeCover = cover;

    const edge = (road, d) => {
        const p = road.at(d, -road.half + 0.038);
        return f.local(p.x, p.z);
    };

    entry(1217, -1, 0, 135.52);
    entry(1206, -1, 540.376, east.length);

    // в месте стыка двух дорог кромка асфальта меняет угол и ширину
    const front = -stationRow.depth * 0.5 + 0.132;
    const seam = edge(east, east.length);

    tiles(
        f,
        [
            edge(west, 135.61),
            edge(west, 132),
            edge(west, 115),
            edge(west, 68),
            edge(west, 12),
            edge(west, 0),
            seam,
            [seam[0], front],
            [-80.813, front],
        ],
        'asphalt',
        -0.027,
        cover,
    );

    tiles(
        f,
        [
            seam,
            edge(east, 568),
            edge(east, 555),
            edge(east, 547),
            edge(east, 540.256),
            [88.145, -9.364],
            [83.618, -5.13],
            [79.374, -4.297],
            [79.374, front],
            [seam[0], front],
        ],
        'asphalt',
        -0.027,
        cover,
    );

    // въезд в промежуток между рядами и проезд вдоль задних ворот
    tiles(
        f,
        [
            [-85.828, -7.739],
            [-79.56, -7.861],
            [-79.56, 6.426],
            [79.593, 6.426],
            [79.593, -4.544],
            [84.152, -5.251],
            [85.439, 10.408],
            [79.293, 12.279],
            [-83.71, 12.138],
            [-85.249, 9.643],
        ],
        'clearing',
        -0.031,
        cover,
    );

    const g = frame(...groveRow.origin);

    tiles(
        g,
        [
            [-50.167, -10.676],
            [-44.714, -10.084],
            [-30.132, -10.229],
            [21.866, -10.913],
            [32.192, -10.259],
            [36.291, -8.853],
            [36.758, -5.365],
            [35.26, -3.491],
            [-35.156, -3.491],
            [-36.858, -5.414],
            [-40.21, -6.192],
            [-44.782, -5.796],
            [-47.84, -5.462],
            [-50.978, -6.346],
        ],
        'clearing',
        -0.029,
        cover,
    );

    plantBirches(estate(g));

    for (const [i, t] of cover) {
        if (!cityData.plantingCover.has(i)) {
            cityData.plantingCover.set(i, t);
        }
    }
};
