export const angledBlockIds = [2841, 3132, 56];
export const ANGLED_BLOCK_FLOOR_HEIGHT = 2.814;

export const getAngledBlockLayout = () => {
    const hinge = [-1.389, -1.589];
    const bend = 0.51882;

    const sections = [-1, 1].map(side => {
        const a = side < 0 ? 0 : bend;
        const w = side < 0 ? 39.826 : 39.797;
        const d = side < 0 ? 16.421 : 16.136;

        const c = Math.cos(a),
            s = Math.sin(a);

        const x = hinge[0] + c * side * w * 0.5 + s * d * 0.5,
            z = hinge[1] + s * side * w * 0.5 - c * d * 0.5;

        return {side, a, x, z, w, d};
    });

    return {hinge, bend, sections};
};

// the planted walk joins the recessed entrance to the main pavement, between pairs of parking pockets
const gardens = (id, t, helpers) => {
    const {f, tree, plantedBed, railing, bench} = t;
    const {hedge, block} = helpers;
    const first = id === 2841;
    const corner = id === 56;
    let colour;

    if (corner) {
        colour = 0x9e_a1_75;
    } else {
        colour = first ? 0x66_80_5c : 0x5c_78_71;
    }

    let near;

    if (first) {
        near = 24.71;
    } else {
        near = corner ? 10.649 : 19.423;
    }

    let depth;

    if (first) {
        depth = 33.464;
    } else {
        depth = corner ? 24.132 : 28.724;
    }

    const serviceCut = corner ? -13.09 : -26.823;
    const fence = (x, z, u, v) => railing(x, z, u, v, colour, 0.564);
    const path = (...args) => helpers.path(f, ...args);
    path(-1.841, 2.121, corner ? -13.771 : -15.137, depth - 3.038, 2.586);
    path(corner ? -30.221 : -34.373, 2.219, -4.378, 2.176, 1.809);
    path(1.056, 3.664, 22.591, 16.046, 1.624);
    let left;

    if (first) {
        left = -44.773;
    } else {
        left = corner ? -24.952 : -42.919;
    }

    for (const [x, z, h, k] of [
        [-12.972, 6.348, 14.881, 3],
        [-17.872, 9.744, 13.964, 0],
        [-25.163, 4.633, 14.538, 3],
        [-34.146, 8.558, 15.389, 6],
        [-37.765, 3.562, 11.882, 2],
        [-43.872, 7.361, 12.773, 0],
        [-45.823, -4.162, 16.73, 3],
        [-47.123, -14.761, 15.336, 6],
        [5.016, 11.56, 14.777, 6],
        [9.752, 13.263, 11.338, 3],
        [14.726, 16.514, 13.455, 0],
        [27.876, 19.51, 13.161, 3],
        [33.162, 21.811, 15.334, 6],
        [37.455, 14.678, 13.344, 3],
        [43.363, 11.367, 17.652, 0],
        [44.708, -0.788, 12.641, 3],
        [36.745, -8.197, 9.815, 6],
    ]) {
        let horizontalOffset;

        if (first) {
            horizontalOffset = 0.969;
        } else {
            horizontalOffset = corner ? -0.511 : 2.732;
        }

        const u = x + horizontalOffset * Math.sin(z);
        let verticalOffset;

        if (first) {
            verticalOffset = 0.411;
        } else {
            verticalOffset = corner ? 1.175 : -0.862;
        }

        const v = z + verticalOffset * Math.cos(x);

        if (corner && u < -30 && u > -36) {
            continue;
        }

        tree(u, v, h, k);
    }

    for (const s of [-1, 1]) {
        for (let i = 0; i < 6; i++) {
            const d = (i + 0.55) / 6;
            const u = s > 0 ? 4.641 + d * 34.165 : left + (serviceCut - left) * d;
            const v = near + u * 0.104 + (corner ? 2.379 : 0) + 1.891 * Math.sin(u);

            if (!corner || u < 5) {
                tree(u, v, 12.735 + 2.144 * Math.sin(u * 1.7), i % 2 ? 6 : 3);
            }
        }
    }

    for (const [x, z] of [
        [-24.3, -21.167],
        [-19.8, -22.659],
        [-13.564, -23.53],
        [-10.182, -20.71],
        [-4.689, -22.78],
        [5.111, -20.754],
        [10.913, -16.925],
        [19.89, -13.6],
        [27.637, -9.173],
    ]) {
        const n = x * 0.451 + id;
        tree(x, z + 0.951 * Math.cos(n), 12.912 + 2.131 * Math.sin(n), Math.cos(n) > 0.16 ? 3 : 6);

        for (let j = 0; j < 3; j++) {
            plantedBed(
                x - 0.776 + j * 0.731,
                z + 0.692 * Math.cos(j + n),
                0.932 + 0.48 * Math.cos(x + j),
            );
        }
    }

    // edging stops at the paved paths from the road
    const mid = corner ? -25.979 : -12.124;
    fence(mid, 5.013, -7.068, 5.177);
    fence(2.044, 6.291, 16.587, 14.756);
    bench(-10.177, 1.027);
    bench(-20.973, 1.063);
    bench(6.179, 4.776, 0.528);

    for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const x = -1.945 + s * (3.125 + i * 0.666);
            const z = 2.721 + 0.598 * s;
            plantedBed(x, z, 0.648 + i * 0.117, 2);
        }
    }

    if (!corner) {
        const offset = first ? 5.051 : 0;
        tree(4.411, 18.733 + offset, 18.079, 6);
        tree(-16.43, 18.972 + offset, 15.214, 0);
        tree(-32.657, 12.517 + offset, 16.411, 6);
        tree(32.337, 25.973 + offset, 11.277, 3);
        tree(-44.671, 19.326 + offset, 10.367, 3);
        hedge(f, -41.122, 1.028, -24.339, 0.847, 0.761, 11);
        fence(-42.453, 10.462, -25.34, 12.37);
        fence(21.026, 17.296, 31.287, 23.373);
        return;
    }

    path(-51.469, 4.042, -30.918, 3.461, 2.173);
    path(-32.472, corner ? 3.291 : 2.284, -34.131, 16.739, 1.849);
    // mature trees, a waist-high railing and the poster case at the exposed end of the avenue
    fence(-51.017, 13.774, -35.457, 15.829);
    fence(-32.767, 16.014, -14.079, 18.539);
    fence(-11.108, 18.819, -5.063, 19.747);
    hedge(f, -46.76, 9.397, -37.679, 10.854, 0.674, 11);

    for (const [x, z, h, k] of [
        [-55.161, 8.179, 12.368, 3],
        [-52.236, -2.712, 11.351, 6],
        [-53.434, -10.972, 16.997, 6],
        [-53.106, -25.728, 10.931, 2],
        [-46.941, 11.274, 15.944, 3],
        [-43.27, 8.346, 18.456, 6],
        [-40.661, 10.964, 16.822, 3],
        [-37.23, 7.657, 11.193, 0],
        [-29.269, 11.761, 12.239, 6],
        [-27.073, 13.327, 17.142, 3],
        [-23.162, 12.792, 13.784, 0],
        [-20.749, 10.491, 15.944, 6],
        [-15.191, 15.219, 12.672, 3],
        [-8.349, 11.64, 12.336, 6],
    ]) {
        tree(x, z, h, k);
    }

    for (let i = 0; i < 36; i++) {
        const x = -49.361 + i * 1.01;

        if (Math.abs(x + 33.384) < 1.879) {
            continue;
        }

        const z = 18.559 + x * 0.121;
        plantedBed(x, z, 0.446 + 0.352 * Math.cos(i * 0.641), 2);
    }

    block(f, -56.723, 5.277, 0.296, 2.876, 3.541, 'rail');
};

// similar apartments, but the end house has businesses above a raised service floor
export const prepareAngledBlockYards = (cityData, helpers) => {
    const {estate, frame, block, glow} = helpers;
    const plan = getAngledBlockLayout();

    for (const id of angledBlockIds) {
        const b = cityData.architecture[id];

        const t = estate(id),
            {f} = t;

        gardens(id, t, helpers);
        const {hinge, bend} = plan;

        b.volumes = plan.sections.map(part => {
            const [x, z] = f.at(part.x, part.z);
            return {x, z, width: part.w, depth: part.d, a: f.a + part.a, height: 47.944};
        });

        const step = frame(...f.at(...hinge), f.a + bend * 0.5);
        const [x, z] = step.at(0, -8);
        b.volumes.push({x, z, width: 9.362, depth: 15.812, a: step.a, height: 50.362});
        block(step, 0, -13.513, 9.365, 5.655, 49.331);
        block(step, 0, 0.837, 4.657, 2.273, 3.717);
        block(step, 0, 2.289, 3.119, 0.727, 0.384);
        glow(step, 0, 1.882, 2.732, 0xff_cb_98);
        helpers.path(step, -2.827, 3.319, 2.827, 3.319, 2.814);

        if (id === 56) {
            block(f, -34.09, -0.843, 6.772, 1.97, 3.688);
            block(f, -32.143, 1.107, 2.311, 2.138, 1.056);
            glow(f, -34.131, 0.519, 3.679);
            helpers.path(f, -38.49, 3.291, -30.143, 3.291, 3.768);
        }
    }
};
