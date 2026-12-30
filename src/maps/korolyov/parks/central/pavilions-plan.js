import {
    centralParkOrigin,
    createCentralParkFrame,
    centralParkPizzeriaPosition,
    kosmosPavilionPosition,
    centralParkLectureHallPosition,
    centralParkNoticeBoardPosition,
    centralParkRidesPosition,
    centralParkRinkPavilionPosition,
    centralParkArena,
    centralParkArenaLamps,
} from './layout.js';

const {PI} = Math;

export const prepareCentralParkPavilions = (
    {frame, estate, tiles, pave, glow, block, hedge},
    walk,
) => {
    const {f, tree, plantedBed, bench} = estate(centralParkOrigin);

    const patch = (x, z, u, v, k = 2, h = -0.017) =>
        tiles(
            f,
            [
                [x, z],
                [u, z],
                [u, v],
                [x, v],
            ],
            k,
            h,
        );

    const d = createCentralParkFrame(frame, ...centralParkPizzeriaPosition);
    patch(32.475, -43.831, 54.348, -24.731);
    patch(45.801, -24.731, 54.222, -20.41, 3);
    patch(54.336, -43.773, 72.376, -37.856, 3);
    block(d, 2.235, 1.462, 3.362, 2.889, 0.586);
    block(d, 5.926, 1.007, 4.149, 1.588, 0.422, 'rail');
    block(d, 9.408, -8.818, 2.71, 3.519, 0.593);
    block(d, 9.132, -4.105, 1.512, 5.894, 0.402, 'rail');
    block(d, 8.729, -14.376, 0.197, 4.113, 0.948, 'rail');

    // paving below the café terrace
    for (let i = 0; i < 5; i++) {
        tree(
            55.531 + i * 3.667,
            -39.539 + Math.sin(i) * 0.348,
            3.473 + 0.596 * Math.cos(i),
            4,
            true,
            true,
        );
    }

    for (const x of [-4.396, 1.134, 5.635]) {
        glow(d, x, 1.263, 3.346, 0xff_bb_75);
    }

    patch(54.215, -22.107, 66.042, -18.831, 3);
    patch(65.847, -22.136, 72.267, -19.813, 3);
    patch(59.911, -18.843, 65.742, -13.968, 2);
    glow(d, 9.444, -9.613, 3.334, 0xff_db_ac);
    glow(d, 9.926, -14.825, 2.813, 0xff_dd_aa);
    walk(f, 33.261, -42.411, 71.94, -42.774, 4);
    walk(f, 43.97, -28.141, 43.802, -21.145, 1);

    for (const [x, z] of [
        [29.474, -23.669],
        [43.42, -20.409],
        [51.96, -18.111],
        [58.032, -12.434],
        [54.491, -15.029],
        [62.731, -9.334],
        [47.544, -7.381],
        [34.473, -16.951],
    ]) {
        tree(x, z, 11.316 + 3.377 * Math.sin(z), x % 2 < 1 ? 6 : 1, true);
        plantedBed(x - 1.159, z + 2.847, 1.691, 2);
    }

    hedge(f, 64.154, -16.724, 64.033, -4.11, 0.937, 11);
    const m = createCentralParkFrame(frame, ...kosmosPavilionPosition);
    patch(107.952, -23.871, 115.195, -8.282, 4);
    patch(110.133, -8.291, 112.657, 4.53, 2);

    tiles(
        f,
        [
            [107.92, -23.831],
            [113.119, -39.512],
            [119.681, -40.463],
            [115.192, -23.84],
        ],
        4,
        -0.014,
    );

    block(m, -0.131, 1.651, 5.247, 3.012, 4.826);
    block(m, -6.376, 1.988, 7.218, 1.403, 0.521, 'rail');
    glow(m, -0.059, 2.836, 4.217, 0xff_ba_70);
    glow(m, 10.719, 3.68, 1.893, 0xff_e6_c6);

    for (const [x, z] of [
        [113.94, -10.193],
        [113.82, -13.391],
        [113.724, -16.674],
        [114.519, -24.437],
        [115.791, -27.881],
        [116.78, -31.226],
        [117.904, -34.628],
        [119.078, -37.935],
    ]) {
        tree(x, z, 2.089 + Math.sin(z) * 0.289, 4, true, true);
        plantedBed(x, z, 0.807, 0);
    }

    for (const [x, z] of [
        [106.531, -5.037],
        [104.869, -5.543],
        [97.124, -6.102],
        [92.91, -8.129],
        [90.943, -2.889],
        [119.215, -5.163],
        [125.43, -13.557],
        [137.06, -25.089],
        [119.821, -25.951],
        [119.281, -13.771],
        [127.676, -7.187],
        [137.561, -9.613],
        [138.835, -32.713],
    ]) {
        tree(x, z, 14.014 + 3.771 * Math.cos(x), Math.abs(z) % 4 < 1 ? 6 : 0, true);
        plantedBed(x + 1.53, z, 1.487);
    }

    walk(f, 114.686, -19.638, 118.444, -33.95, 2);

    for (const z of [-9.36, -13.968]) {
        bench(115.629, z, -PI * 0.5);
    }

    patch(-202.366, -111.834, -186.646, -104.476, 3);
    patch(-202.316, -121.777, -186.646, -113.532, 3);
    patch(-209.188, -114.402, -184.412, -110.876, 2, -0.014);
    patch(-186.648, -120.223, -174.44, -104.556, 3);

    for (const z of [-108.799, -116.137]) {
        glow(f, -184.081, z, 4.118);
    }

    const board = createCentralParkFrame(frame, ...centralParkNoticeBoardPosition);
    block(board, 0, 0, 3.546, 0.204, 2.4, 'rail');

    for (const [x, z] of [
        [-198.59, -104.686],
        [-193.348, -105.047],
        [-185.753, -104.877],
    ]) {
        tree(x, z, 15.218 + Math.sin(x) * 2.17, 0, true);
    }

    walk(f, -223.562, -112.631, -179.042, -112.552, 3);
    const school = createCentralParkFrame(frame, ...centralParkLectureHallPosition);
    block(school, 0.982, 0, 6.884, 5.138, 3.932);
    block(school, -3.341, -1.149, 2.104, 2.844, 3.932);
    block(school, -4.24, 2.39, 0.171, 0.171, 2.893, 'rail');
    glow(school, 1.724, 3.775, 2.827);
    const court = createCentralParkFrame(frame, ...centralParkRidesPosition);
    const [rx, rz, r] = centralParkArena;
    patch(-198.996, -198.293, -126.253, -163.669, 4, -0.038);
    patch(-199.822, -198.129, -198.629, -125.078, 4, -0.038);
    block(court, 0, 0, 2 * rx, 2 * (rz - r), 1.629, 'rail');
    block(court, 0, 0, 2 * (rx - r), 2 * rz, 1.629, 'rail');

    for (const s of [-1, 1]) {
        for (const k of [-1, 1]) {
            const x = (rx - r) * s,
                z = (rz - r) * k;

            block(
                court,
                x + s * 3.077,
                z + k * 3.077,
                9.061,
                4.982,
                1.62,
                'rail',
                -s * k * PI * 0.25,
            );
        }
    }

    for (const [x, z] of centralParkArenaLamps) {
        block(court, x, z, 0.284, 0.274, 9.201, 'rail');
        glow(court, x, z - Math.sign(z) * 2.612, 9.436, 0xe0_f3_ff);
    }

    const stand = createCentralParkFrame(frame, ...centralParkRinkPavilionPosition);
    block(stand, -0.291, -6.356, 26.313, 2.067, 1.679, 'rail');
    block(stand, -15.823, 0.757, 1.649, 7.247, 0.742, 'rail');
    glow(stand, -14.748, 0.216, 3.349, 0xff_d6_95);

    for (const x of [-9.156, 1.293, 10.367]) {
        glow(stand, x, 5.846, 4.664);
    }

    walk(f, -211.93, -187.572, -209.846, -126.675, 3);
    patch(149.119, -38.563, 167.873, -21.071, 2);
    walk(f, 151.735, -35.411, 162.774, -34.826, 2);

    for (const x of [149.686, 154.391, 159.288, 163.616]) {
        bench(x, -28.494, 0);
    }

    for (const [x, z] of [
        [146.752, -29.182],
        [145.872, -20.871],
        [151.844, -18.142],
        [161.795, -17.986],
        [167.857, -19.247],
        [170.921, -23.838],
    ]) {
        tree(x, z, 14.274 + 2.772 * Math.sin(z), x % 3 < 1 ? 5 : 1, true);
        plantedBed(x, z + 1.046, 1.483, 2);
    }

    // service yard behind the perimeter on Gagarina
    pave(f, 273.764, -19.323, 299.124, -1.422);

    for (const x of [270.106, 275.163, 282.371, 287.373, 292.884, 296.839, 301.803]) {
        tree(x, 0.028 + Math.sin(x) * 1.466, 14.571 + 3.326 * Math.cos(x), x % 3 < 1 ? 7 : 0, true);
        plantedBed(x, 1.479, 1.783);
    }
};
