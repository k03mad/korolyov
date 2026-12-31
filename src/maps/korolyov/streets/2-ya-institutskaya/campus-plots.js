// projected corners of the buildings that face the campus forecourt
const footprint = (x, z, a, loop) => {
    const c = Math.cos(a);
    const s = Math.sin(a);
    return loop.flatMap(([u, v]) => [(x + u * c - v * s) * 10, (z + v * c + u * s) * 10]);
};

export const getCampusTowerFootprint = () =>
    footprint(-4569.8, -1782.56, 0.016, [
        [-11.86, -25.976],
        [11.86, -25.976],
        [11.86, 25.976],
        [-11.86, 25.976],
    ]);

export const getCampusDormitoryFootprint = () =>
    footprint(-4637.03, -1707.65, 0.008, [
        [-39.21, -19.871],
        [-22.234, -19.871],
        [-22.234, 0.169],
        [21.52, 0.169],
        [21.52, -19.871],
        [39.21, -19.871],
        [39.21, 19.871],
        [-39.21, 19.871],
    ]);

export const getCampusMainHallFootprint = () =>
    footprint(-4630.22, -1519.42, 0.011, [
        [-76.93, -33.112],
        [-25.12, -33.112],
        [-25.12, -36.164],
        [24.981, -36.164],
        [24.981, -33.112],
        [76.93, -33.112],
        [76.93, 31.516],
        [59.22, 31.516],
        [59.22, -15.685],
        [25.144, -15.685],
        [25.144, 32.19],
        [-24.741, 32.19],
        [-24.741, -15.685],
        [-59.631, -15.685],
        [-59.631, 31.516],
        [-76.93, 31.516],
    ]);
