import {random} from '../../../../core/planar.js';
import {getStreetDetails} from '../../data/street-details.js';

const {PI} = Math;

// the line of sight follows the alley from the chapel, across the square to the flame
export const prepareVictorySquareGrounds = (cityData, {frame, tiles, block, glow, hedge}) => {
    const {paving, monument} = getStreetDetails().civic;
    const p = i => [paving[2 * i] * 0.1, paving[2 * i + 1] * 0.1];

    const [x, z] = p(25),
        [u, v] = p(26);

    const angle = Math.atan2(v - z, u - x);
    const axis = frame(0, 0, angle);
    const corners = [];

    for (let i = 0; i < monument.length; i += 2) {
        corners.push(axis.local(monument[i] * 0.1, monument[i + 1] * 0.1));
    }

    const centre = i =>
        0.5 * (Math.min(...corners.map(q => q[i])) + Math.max(...corners.map(q => q[i])));

    const f = frame(...axis.at(centre(0) - 0.456, centre(1) - 0.15), angle);
    const along = (alongX, alongZ, a = 0) => frame(...f.at(alongX, alongZ), f.a + a);
    const edge = i => f.local(...p(i));
    const plane = (a, b, c, d) => tiles(f, [a, b, c, d], 7, -0.006);

    const strip = (stripX, stripZ, stripU, stripV) =>
        plane([stripX, stripZ], [stripU, stripZ], [stripU, stripV], [stripX, stripV]);

    const tank = along(-13.11, 107.11, -PI * 0.5);
    const gun = along(-13.861, 153.316, -PI * 0.5);
    const scout = along(14.448, 136.716, PI * 0.5);
    const bust = along(-15.084, 177.124, -PI * 0.5);
    const honourStar = along(-28.529, 26.466, -PI * 0.5);
    const lamps = [];
    const benches = [];
    const list = {f, tank, gun, scout, bust, honourStar, lamps, benches};
    cityData.victory = list;
    // keep the long side courses in register with the bands running out from the star
    strip(-27.553, 10.554, 27.331, 52.151);
    strip(-17.31, 52.151, 17.146, 63.431);
    strip(-29.62, 24.205, -27.553, 28.727);
    strip(-47.307, 10.554, -27.553, 15.976);
    strip(-47.311, 15.976, -37.305, 39.981);
    strip(-37.305, 36.191, -27.553, 39.981);
    strip(-6.481, 7.77, 6.418, 10.554);
    strip(27.331, 39.406, 47.628, 45.618);
    strip(39.287, 7.045, 43.424, 39.406);
    strip(27.331, 6.731, 43.424, 9.662);
    strip(5.791, 157.484, 14.812, 160.728);
    const west = [4.866, 63.431];
    const east = [-4.297, 63.431];

    const last = [
        [6.014, 177.124],
        [5.734, 207.133],
    ];

    const rows = [
        [east, west],
        [edge(18), [4.979, edge(18)[1]]],
        [edge(15), [4.917, edge(15)[1]]],
        [[-4.428, edge(32)[1]], edge(32)],
        [[-4.139, edge(35)[1]], edge(35)],
        [edge(14), [5.557, edge(14)[1]]],
        [edge(11), [5.826, edge(11)[1]]],
        [[-4.213, 177.124], last[0]],
        [[-4.861, 207.133], last[1]],
        [edge(9), [5.75, edge(9)[1]]],
        [
            [-4.96, 264.5],
            [5.174, 264.5],
        ],
        [[-5.003, edge(44)[1]], edge(44)],
        [edge(8), [4.42, edge(8)[1]]],
        [edge(7), [4.051, edge(7)[1]]],
    ];

    for (let i = 1; i < rows.length; i++) {
        plane(rows[i - 1][0], rows[i - 1][1], rows[i][1], rows[i][0]);
    }

    plane(edge(17), edge(18), edge(15), edge(16));
    plane(edge(13), edge(14), edge(11), edge(12));
    plane(edge(32), edge(33), edge(34), edge(35));
    plane(edge(36), edge(37), edge(38), [5.791, edge(38)[1]]);
    plane([-25.627, 166.52], [-3.792, 166.52], [-3.97, 187.526], [-25.627, 187.526]);
    plane([-46.682, 39.981], [-25.582, 39.981], [-25.746, 41.057], [-46.682, 41.057]);
    // the monument, the sloping rolls of honour and their two returns
    block(f, 0, -0.024, 10.726, 6.349, 17.3);
    block(f, 0, 10.382, 11.072, 2.837, 2.412);
    block(f, 0, 15.047, 4.89, 3.966, 0.433);

    for (const s of [-1, 1]) {
        block(f, s * 16.533, 10.414, 22.079, 2.327, 1.559);
        block(f, s * 21.73, 52.132, 8.953, 1.993, 1.336);

        for (const a of [7.03, 16.46, 24.538]) {
            glow(f, s * a, 10.87, 0.17, 0xff_db_9c);
        }

        glow(f, s * 2.345, 11.954, 0.308, 0xff_b0_73);
        glow(f, s * 1.467, 1.979, 11.009, 0xff_c6_6c);
    }

    glow(f, 0, 15.069, 0.524, 0xff_98_3d);
    block(honourStar, 0, 0, 2.431, 0.744, 2.842);
    block(tank, 0, 0, 4.175, 8.611, 3.937);
    block(gun, 0, 0, 5.668, 8.76, 2.82);
    block(scout, 0, 0, 4.172, 7.826, 3.298);
    block(bust, 0, 0, 1.217, 1.225, 4.248);
    block(bust, 0, 0.137, 5.917, 4.568, 0.393);

    for (const s of [-1, 1]) {
        block(bust, s * 5.99, 0.22, 5.971, 6.724, 2.534);
    }

    for (const item of [tank, scout, gun, bust]) {
        glow(item, 0, 4.327, 0.692, 0xff_e6_c1);
    }

    const seat = (seatX, seatZ, a) => {
        const body = block(f, seatX, seatZ, 0.614, 2.287, 0.91, 'rail', a - PI * 0.5);

        if (body) {
            benches.push([seatX, seatZ, a, body]);
        }
    };

    const lamp = (lampX, lampZ) => {
        if (!block(f, lampX, lampZ, 0.143, 0.143, 4.879, 'rail')) {
            return;
        }

        glow(f, lampX, lampZ, 4.242, 0xff_e7_c2);
        lamps.push([lampX, lampZ]);
    };

    for (const s of [-1, 1]) {
        lamp(s * 26.361, 13.773);
        lamp(s * 26.814, 38.213);

        if (s > 0) {
            lamp(37.751, 38.466);
        }

        lamp(s * 17.759, 51.546);

        for (let i = 0; i < 15; i++) {
            const d = 63.611 + 19.231 * i;

            if (d > 97 && d < 186) {
                continue;
            }

            const innerX = s * 5.926 + 0.28;
            lamp(innerX, d);

            if (i < 11 || i % 2 === 0) {
                seat(s * 4.286 + 0.4, d + 3.066, s * PI * 0.5);
            }
        }

        for (const innerX of [6.453, 10.521, 14.517]) {
            seat(s * innerX, 62.346, PI);
        }

        for (const [innerX, innerZ] of [
            [-13.145, 107.06],
            [-13.947, 153.1],
            [14.414, 136.8],
        ]) {
            const k = innerX > 0 ? 1 : -1;
            seat(innerX, innerZ + 4.859 * s, s < 0 ? 0 : PI);
            lamp(innerX - k * 7.124, innerZ + 4.964 * s);
        }

        seat(-19.1, 177.061 + 9.874 * s, s < 0 ? 0 : PI);
        lamp(-6.142, 177.123 + 9.839 * s);
    }

    const plant = (plantX, plantZ, h, type = 0) =>
        cityData.linedTrees.push([...f.at(plantX, plantZ), h, type, true, false]);

    const rng = random(99_221);

    // mature blue spruce islands to the left of the central figures
    for (const [innerX, innerZ, h] of [
        [-32.011, 18.53, 13.469],
        [-31.82, 24.896, 14.876],
        [-31.943, 30.639, 14.334],
        [-34.82, 33.458, 11.312],
        [-24.596, 103.851, 14.541],
        [-24.616, 109.567, 15.016],
        [-23.473, 151.32, 12.916],
        [-23.473, 157.218, 15.677],
        [-19.39, 144.328, 11.75],
        [-15.716, 142.316, 12.433],
        [26.111, 128.538, 14.181],
        [24.772, 141.913, 15.167],
        [12.73, 145.687, 11.36],
        [19.73, 145.533, 13.677],
        [12.417, 166.78, 14.69],
        [10.61, 161.564, 12.853],
        [-7.762, 214.121, 8.831],
        [20.733, 193.52, 10.342],
    ]) {
        plant(innerX, innerZ, h, 4);
    }

    // white birch clusters border the clear lawn beside Oktyabrsky Boulevard
    for (const [innerU, innerV] of [
        [30.41, 12.372],
        [34.183, 18.526],
        [32.121, 30.631],
        [36.171, 29.638],
        [37.682, 22.706],
        [50.914, 16.524],
        [48.601, 13.388],
        [49.067, 9.924],
        [34.657, 8.094],
        [24.712, -2.061],
        [17.372, -2.351],
        [27.72, -9.144],
        [-12.22, -7.522],
    ]) {
        const n = 2 + Math.floor(rng() * 4);

        for (let i = 0; i < n; i++) {
            plant(innerU + 2.421 * (rng() - 0.5), innerV + i * 1.324, 12.236 + rng() * 6.67, 6);
        }
    }

    // each end of the formal gardens is open onto a paved side aisle
    for (const s of [-1, 1]) {
        for (const [a, b] of [
            [66.67, 99.93],
            [116.41, 129.48],
            [162.229, 205.821],
            [220.33, 307.19],
        ]) {
            const innerX = 6.522 * s + 0.258;

            if (s > 0 || a > 205) {
                hedge(f, innerX, a, innerX, b, 0.682, 4);
            }
        }

        for (const d of [75.328, 94.712]) {
            const innerX = 0.25 + s * 8.455;
            hedge(f, innerX, d, innerX + s * 13.26, d, 0.663, 4);
        }

        for (let i = 0; i < 11; i++) {
            const d = 68.242 + i * 2.745;

            for (const row of [0, 1]) {
                if (row || (i !== 4 && i !== 6)) {
                    let rowOffset;

                    if (row) {
                        rowOffset = 19.109;
                    } else {
                        rowOffset = i === 5 ? 17.652 : 9.381;
                    }

                    const innerX = s * rowOffset;

                    plant(
                        innerX + 0.879 * (rng() - 0.5),
                        d + 0.881 * rng(),
                        2.706 + 1.423 * rng(),
                        3,
                    );
                }
            }
        }

        for (let i = 0; i < 10; i++) {
            plant(s * 9.101 + 0.52, 218 + i * 10.66, 6.49 + rng() * 3.643, i % 4 === 0 ? 4 : 2);
        }
    }

    for (const [innerX, innerZ, innerU, innerV] of [
        [-20.2, 116.55, -6.4, 116.35],
        [-20.2, 142.67, -6.4, 142.37],
        [30.151, 129.232, 32.927, 145.67],
        [29.842, 123.424, 39.43, 136.72],
        [28.991, 90.315, 28.592, 99.143],
        [28.517, 101.382, 28.517, 103.871],
        [28.627, 105.641, 28.816, 110.12],
        [29.202, 113.094, 29.622, 116.98],
        [30.266, 120.073, 30.548, 121.926],
        [36.849, 159.662, 15.68, 159.522],
        [38.886, 171.378, 22.347, 175.621],
        [24.671, 189.356, 36.681, 179.91],
        [21.517, 128.73, 6.924, 128.63],
        [19.67, 144.328, 7.443, 144.127],
        [23.43, 141.883, 23.43, 145.437],
        [-6.816, 96.584, -6.816, 74.247],
        [-26.278, 167.822, -26.278, 186.224],
    ]) {
        hedge(f, innerX, innerZ, innerU, innerV, 0.892, 4);
    }

    plant(21.316, 112.686, 9.346, 0);
    plant(21.972, 96.048, 12.457, 6);
    plant(24.678, 96.219, 13.94, 6);
    plant(26.149, 98.71, 14.839, 6);
    plant(37.788, 167.854, 10.781, 4);

    for (const [innerX, innerZ] of [
        [43.713, 188.849],
        [39.351, 190.668],
        [33.66, 201.07],
        [33.071, 206.83],
        [27.186, 201.628],
        [19.62, 211.353],
        [35.933, 210.334],
        [19.649, 223.118],
    ]) {
        plant(innerX, innerZ, 17.334 + rng() * 4.767, 6);
    }

    for (const [innerX, innerZ] of [
        [-13.458, 82.322],
        [14.351, 94.94],
        [14.479, 102.642],
        [14.542, 87.411],
    ]) {
        block(
            f,
            innerX,
            innerZ,
            innerX < 0 ? 0.64 : 0.52,
            innerX < 0 ? 8.03 : 2.748,
            2.222,
            'rail',
        );
    }

    list.centre = along(0.213, 108.523);

    list.lawn = (lawnX, lawnZ) => {
        if (lawnZ < -640 || lawnZ > -286 || lawnX < -2344 || lawnX > -2153) {
            return false;
        }

        const lawnU = (lawnX - f.x) * f.c + (lawnZ - f.z) * f.s,
            lawnV = (lawnZ - f.z) * f.c - (lawnX - f.x) * f.s;

        const getOffset = () => {
            if (lawnV < 65) {
                return 58;
            }

            return lawnV < 207 ? 54 : 15;
        };

        const getLawnOffset = () => {
            if (lawnV < 65) {
                return 33;
            }

            return lawnV < 206 ? 24 : 11;
        };

        return lawnV > -5 && lawnV < 312 && lawnU > -getLawnOffset() && lawnU < getOffset();
    };
};
