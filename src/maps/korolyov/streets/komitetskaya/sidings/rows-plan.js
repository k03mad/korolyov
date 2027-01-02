export const groveRow = {
    origin: [-855.282, -1373.471, -0.06191],
    width: 70.862,
    depth: 7.328,
    height: 3.018,
    count: 20,
};

export const stationRow = {
    origin: [-989.333, -1369.714, -0.03913],
    width: 159.278,
    depth: 12.746,
    height: 3.085,
    count: 44,
};

export const addSidingGarages = add => {
    const row = ({origin, width, depth, height}, number, entry) => {
        const x = width * 0.5,
            z = depth * 0.5;

        add({
            origin,
            loop: [
                [-x, -z],
                [x, -z],
                [x, z],
                [-x, z],
            ],
            height,
            kind: 1,
            number,
            street: 'Комитетская улица',
            entry,
        });
    };

    row(groveRow, '2', [1206, 495.834]);
    row(stationRow, '4', [1217, 53.561]);
};

export const placeSidingVisitors = (park, frame) => {
    const f = frame(...stationRow.origin);

    for (const [x, z, angle] of [
        [78.095, -9.376, -0.103],
        [75.181, -9.123, Math.PI - 0.082],
        [72.074, -8.918, -0.047],
    ]) {
        park(...f.at(x, z), f.a + angle, false, -0.041, true);
    }
};
