import {prepareGrabinaFitness} from './fitness-court.js';

const yard = [-2810.4, -1487.25, -0.0132566];

export const getFitnessFrame = frame => {
    const f = frame(...yard);
    return frame(...f.at(1.484, -9.6), f.a);
};

export const placeGrabinaCourtCars = (park, frame) => {
    const court = frame(...yard);

    for (const [x, z, a] of [
        [-4.34, 18.272, 2.025],
        [-5.58, 20.974, -1.076],
        [-6.876, 23.658, 2.043],
        [6.921, 21.64, -1.233],
        [6.033, 24.426, 1.832],
        [-12.296, 25.146, -1.448],
        [14.099, 24.215, 0.131],
        [-43.994, 10.664, -0.017],
        [-43.953, 3.319, 0.043],
        [-43.967, -5.074, 3.171],
    ]) {
        park(...court.at(x, z), court.a + a, false, -0.024, true);
    }
};

const prepareStairs = (cityData, id, {estate, apron, glow, block}) => {
    const house = cityData.architecture[id];
    const {f} = estate(id);
    const end = house.w / 3;
    const front = id === 2627;
    const z = house.l * 0.5;
    const dir = front ? 1 : -1;

    for (const x of [-end, 0, end]) {
        const raised = front && x < 0;
        const landing = front ? 1.842 : 1.381;
        const length = raised ? 2.798 : landing;
        block(f, x, dir * (z + length * 0.5), raised ? 2.313 : 2.223, length, 2.429);
        glow(f, x, dir * (z + 1.328), raised ? 2.906 : 2.312);
    }

    if (front) {
        block(f, (-4 * house.w) / 15, z + 0.953, 2.184, 1.852, 0.654);
        block(f, (2.613 * house.w) / 15, z + 0.837, 3.517, 1.662, 1.477);
        block(f, -end, -z - 1.024, 2.885, 2.011, 2.836);
        block(f, -end, -z - 2.224, 2.338, 0.454, 0.428);
        block(f, 0, -z - 0.464, 1.977, 0.884, 2.489);
        block(f, end, -z - 1.094, 2.696, 2.199, 2.813);
    } else {
        block(f, house.w * 0.5 - 1.837, z + 0.837, 3.517, 1.662, 1.477);
        block(f, 0, z + 0.979, 2.228, 1.883, 2.464);

        for (const i of [-3, 2, 4, 6]) {
            block(f, (-i * house.w) / 15, -z - 0.506, 1.344, 0.997, 0.451);
        }
    }

    for (const x of front ? [-end, 0, end] : [0]) {
        glow(f, x, -dir * (z + 1.313), 2.614);
    }

    for (const s of [-1, 1]) {
        const back = front ? 12.257 : 10.796;
        const length = s === dir ? 11.468 : back;

        apron(
            f,
            -28.991,
            s > 0 ? z - 0.148 : -length,
            30.468,
            s > 0 ? length : -z + 0.148,
            -0.024,
            cityData.plantingCover,
        );
    }
};

export const prepareGrabinaCourts = (cityData, helpers) => {
    const {estate, apron, path, frame} = helpers;
    const court = frame(...yard);
    const {tree, plantedBed, bench} = estate(court);
    const pave = (x, z, u, v) => apron(court, x, z, u, v, -0.024, cityData.plantingCover);
    prepareStairs(cityData, 2626, helpers);
    prepareStairs(cityData, 2627, helpers);

    prepareGrabinaFitness(cityData, getFitnessFrame(frame), helpers);
    path(court, -34.923, -29.181, 16.854, -29.08, 1.696);
    path(court, 16.854, -29.08, 36.371, -33.114, 1.596);
    path(court, 12.234, -30.817, 12.261, -9.105, 1.453);
    path(court, 12.261, -9.105, 2.137, 13.314, 1.621);
    path(court, 2.137, 13.314, -2.856, 29.789, 1.576);
    path(court, -15.425, 1.348, -16.217, 29.624, 1.421);
    path(court, -15.425, 1.348, -15.513, -22.146, 1.42);
    path(court, -15.513, -22.146, -15.27, -30.479, 1.368);
    path(court, -15.456, -12.358, -6.216, -12.134, 1.417);
    path(court, -15.424, 1.398, -6.262, -4.764, 1.493);
    path(court, 8.925, -10.567, 15.815, -10.737, 1.393);
    path(court, 12.838, 17.426, 15.627, 17.481, 1.364);
    path(court, 13.753, -29.229, 13.457, -47.722, 1.451);
    pave(-10.108, 19.771, 11.741, 29.028);
    pave(-7.353, 15.687, 2.757, 20.633);
    pave(-13.988, 24.72, -6.983, 29.775);
    pave(11.426, 22.079, 17.825, 29.817);
    pave(-45.473, -10.838, -41.264, 14.284);
    pave(-39.772, -30.689, -33.671, -26.173);
    pave(-37.442, -28.625, -32.612, 28.667);
    bench(-44.618, 20.552, -Math.PI / 2);
    bench(-44.345, -16.389, -Math.PI / 2);

    for (const [x, z] of [
        [-13.366, -23.281],
        [-11.481, -15.921],
        [-11.348, -7.236],
        [-7.84, 0.41],
        [-6.437, -20.127],
        [0.449, -25.243],
        [11.692, -21.258],
        [7.019, -27.542],
        [-8.093, 12.511],
        [-13.241, 19.141],
        [-13.61, 6.382],
        [-5.722, 4.762],
        [1.046, 6.934],
        [7.486, 6.316],
        [13.112, 12.116],
        [6.144, 14.552],
        [10.721, 19.492],
        [-43.687, -21.373],
        [-44.237, 24.966],
        [-48.428, 17.114],
        [-48.883, 4.387],
        [-46.88, -9.713],
        [-49.337, -22.451],
        [-21.876, -36.79],
        [-11.869, -34.751],
        [-5.286, -33.998],
        [-1.765, -40.016],
        [9.248, -37.186],
        [18.125, -35.731],
        [27.473, -38.235],
    ]) {
        tree(
            x,
            z,
            8.457 + 3.475 * Math.sin(z * 1.832) + 2.418 * Math.cos(x),
            Math.cos(z * 2.7) > 0.393 ? 6 : 0,
        );
    }

    for (const [x, z] of [
        [-12.412, 9.33],
        [-10.484, 20.677],
        [-12.436, 17.332],
        [-8.964, 5.76],
        [0.021, 1.977],
        [9.694, 5.012],
        [9.563, 2.642],
        [9.062, 9.263],
        [-10.583, -18.151],
        [-14.241, -17.252],
        [-11.267, -26.296],
        [-7.482, -24.647],
        [3.581, -25.615],
        [8.276, -21.218],
        [-13.538, -9.153],
        [-9.222, -6.237],
        [-45.977, 17.493],
        [-45.775, 14.918],
        [-46.862, -9.288],
        [-46.373, -13.251],
    ]) {
        plantedBed(x, z, 1.243 + 0.287 * Math.sin(z), 2, 1.469);
    }
};
