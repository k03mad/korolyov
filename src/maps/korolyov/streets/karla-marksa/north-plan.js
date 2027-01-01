import {stationYard} from './station-yard-plan.js';

const [cx, cz, a] = stationYard;
const c = Math.cos(a);
const s = Math.sin(a);
const {PI} = Math;

// две попутные полосы от Стрекалова до Циолковского
export const alignMarksaStreet = (links, sides) => {
    links[638][2] = 67;
    links[638][3] = 2;

    const corner = [-30_125, -7632];
    sides[863][1].splice(20, 2, ...corner);

    sides[779][1].splice(
        4,
        10,
        ...corner,
        -30_035,
        -8199,
        -29_943,
        -8934,
        -29_908,
        -9155,
        -29_875,
        -9420,
        -29_740,
        -10_459,
    );

    sides[779][1].splice(-2, 2, -29_571, -11_526, -29_566, -11_675, -29_548, -11_744);
    const zebra = [-29_545, -10_613];

    sides[781][1].splice(
        6,
        12,
        -29_851,
        -8492,
        -29_757,
        -8983,
        -29_633,
        -9969,
        -29_628,
        -10_003,
        -29_595,
        -10_081,
        -29_535,
        -10_587,
        ...zebra,
        -29_511,
        -10_859,
        -29_402,
        -11_630,
    );

    sides[815][1].splice(0, 2, ...zebra);
    sides[865][1].splice(-2, 2, -29_633, -9969);
};

export const marksaSteps = [151.375, 18.547, 0.027];

const ease = t => {
    const k = Math.max(0, Math.min(1, t));
    return k * k * (3 - 2 * k);
};

// у северного торца дома 10 тротуар на пять ступеней выше въезда во двор
export const marksaBank = {
    bounds: [-2998, -1069, -2961, -1003],
    offset(x, z) {
        const u = (x - cx) * c + (z - cz) * s;
        const v = (z - cz) * c - (x - cx) * s;
        const edge = u + 0.027 * (v - marksaSteps[1]);
        const across = ease((edge - 139.12) / 9.97) * ease((156.071 - edge) / 3.345);
        return 0.62 * across * ease((v - 17.678) / 1.535) * ease((62.3 - v) / 38.2);
    },
};

export const agencyX = 47.192;

export const porchSizes = new Map([
    [2411, [4, 4, 3, 2, 1, 1]],
    [2410, [6, 4, 4, 3, 2, 1]],
]);

export const northPorch = (id, i) => {
    const n = porchSizes.get(id)[i];
    return [n, 1.173 + (n - 1) * 0.306];
};

export const sideLanding = (id, i) => id === 2410 && i < 2;

const prepareRear = (cityData, {estate, block, path, glow, apron}, id) => {
    const {f, bench, railing, plantedBed, tree} = estate(id, PI);
    const b = cityData.architecture[id];
    const d = b.l * 0.5;
    const red = id === 2410;

    for (let i = 0; i < 6; i++) {
        const x = (b.w * (i - 2.5)) / 6;
        const [n, end] = northPorch(id, i);
        const curb = d + (red ? 5.172 : 6.143) + i * 0.148;
        glow(f, x + 0.92, d + 0.28, n * 0.143 + 2.108);

        if (sideLanding(id, i)) {
            const run = (n - 1) * 0.317;
            const left = -1.047 - run;
            const right = i === 0 ? 1.047 : -left;
            block(f, x + (left + right) * 0.5, d + 0.802, right - left, 1.603, n * 0.143);

            for (const sign of i === 0 ? [-1] : [-1, 1]) {
                const u = x + sign * (1.847 + run);
                path(f, u, d + 0.806, u, curb, 1.482, 1);
                apron(f, u - 0.785, d + 0.071, u + 0.79, d + 1.663, -0.024, cityData.plantingCover);
            }

            if (i === 1) {
                railing(x - 1.865, d + 2.188, x + 1.865, d + 2.188, 0x3e_84_9c, 0.544);
            }
        } else {
            block(f, x, d + end * 0.5, 1.932, end, n * 0.143);
            path(f, x, d + end + 0.074, x, curb, 1.797, 1);
        }

        for (const sign of [-1, 1]) {
            for (let k = 0; k < 4; k++) {
                const u = x + sign * (4.183 + 1.163 * k);

                plantedBed(
                    u,
                    d + 1.973 + 0.262 * Math.sin(u),
                    0.79 + 0.159 * Math.sin(u * 1.77),
                    red ? 2 : 1,
                );
            }

            if (red && i < 5 && sign === 1) {
                railing(x + 3.838, d + 3.275, x + b.w / 6 - 3.719, d + 3.275, 0x3d_86_9b, 0.482);
            }
        }

        if (!red || i === 2 || i === 5) {
            tree(x - 5.714, d + 2.272, 10.753 + Math.sin(i) * 2.136, i % 2 ? 6 : 0, true);
        }
    }

    if (red) {
        bench((b.w * 5) / 12 - 2.063, d + 1.401, 0);
        bench((b.w * 5) / 12 + 2.174, d + 1.43, 0);
    }
};

export const prepareMarksaNorth = (cityData, helpers) => {
    const {estate, block, path, tileArea} = helpers;
    const street = cityData.plan.roads[638];
    // места для посадок и стоянок отсчитывались от старого края проезжей части
    street.vergeCover = cityData.plantingCover;

    street.vergeJunctions = street.crosses.map(j =>
        j.node.max <= street.half
            ? {
                  d: j.d,
                  node: {
                      max: Math.max(
                          street.vergeHalf,
                          ...j.node.edges.filter(e => e.road !== street).map(e => e.road.half),
                      ),
                  },
              }
            : j,
    );

    street.treeGaps = [
        {side: 1, from: 12, to: 243},
        {side: -1, from: 14, to: 180},
    ];

    for (const id of porchSizes.keys()) {
        prepareRear(cityData, helpers, id);
    }

    const {f, tree, plantedBed} = estate(2411);
    const z = cityData.architecture[2411].l * 0.5;
    block(f, agencyX + 1.396, z + 0.897, 4.729, 1.794, 1.598);
    tileArea(f, agencyX - 1.354, z + 1.814, 52.61, z + 4.067, 2);
    tileArea(f, 50.997, z - 0.641, 52.876, z + 2.267, 2);
    path(f, 51.984, z + 2.996, 60.162, z + 4.913, 1.895, 1);
    path(f, 50.327, z + 2.992, 50.245, z + 5.491, 1.871, 1);

    for (const id of porchSizes.keys()) {
        const {f: front, plantedBed: bed, tree: plant} = estate(id);
        const red = id === 2410;

        for (let i = 0; i < (red ? 16 : 15); i++) {
            const mid = -46 + i * 5.826;
            const v = red ? 14.161 + 0.016 * mid : 13.967 + 0.034 * mid;
            plant(mid, v, 12.757 + 3.194 * Math.cos(mid), i % 3 === 0 ? 6 : 0, true);

            if (i % 2 === 0) {
                plant(
                    mid + 2.572,
                    red ? v + 0.421 : v - 4.771,
                    9.754 + 2.333 * Math.sin(mid),
                    0,
                    true,
                );
            }

            for (let k = 0; k < 4; k++) {
                bed(
                    mid + 1.418 * k,
                    8.118 + 0.225 * Math.sin(i + k),
                    1.179 + 0.281 * Math.cos(k + i),
                    2,
                );
            }
        }

        if (!red) {
            path(front, 40.431, z + 4.364, 48.725, z + 3.28, 1.914, 1);
        }
    }

    for (let j = 0; j < 4; j++) {
        plantedBed(41.129 + j * 1.394, z + 2.162, 1.188, 2);
    }

    tree(41.477, z + 5.865, 14.436, 6, true);

    const yard = estate({x: cx, z: cz, a});
    const [u, v, angle] = marksaSteps;
    block(yard.f, u, v + 0.278, 2.117, 2.262, 0.663, 'stone', angle);
    block(yard.f, u + 1.037, v + 0.28, 0.114, 2.797, 1.428, 'rail', angle);
    yard.tree(154.372, 21.763, 15.389, 6, true);
};
