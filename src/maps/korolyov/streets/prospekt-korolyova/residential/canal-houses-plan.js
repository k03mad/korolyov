import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

export const canalSlabs = [
    [2668, 6, 27.16],
    [2705, 5, 26.99],
];

export const getSectionCentres = (width, count) =>
    Array.from({length: count}, (_, i) => width * ((i + 0.5) / count - 0.5));

// the middle vertex of the canal footway also joins the two paths at the crossing
export const alignCanalFootway = sides => {
    const point = [-20_528, -5508];
    sides[1100][1].splice(2, 2, ...point);
    sides[1342][1].splice(0, 2, ...point);
    sides[1343][1].splice(-2, 2, ...point);
    sides[1100][1].splice(-2, 2, -20_002, -4046);
    sides[1155][1].splice(2, 2, -20_002, -4046);
    sides[1100][2] = 1.06;
};

export const prepareCanalHouses = (
    cityData,
    {frame, estate, block, path, glow, pave, apron, lot},
) => {
    const {architecture, plan} = cityData;
    const green = 0x38_78_5d;

    for (const [id, count] of canalSlabs) {
        const house = architecture[id];
        const f = getCourtyardEdgeFrame(frame, house, 0);
        const {tree, plantedBed, railing, bench} = estate(f);
        const centres = getSectionCentres(house.w, count);
        const isBrick = id === 2668;
        const edge = house.w * 0.5;
        let left = -edge;
        const garden = isBrick ? 5.49 : 6.14;

        for (const [k, x] of centres.entries()) {
            const depth = isBrick ? 2.54 : 2.99;
            block(f, x, depth / 2, 4.27, depth, 3.04);
            glow(f, x, 1.52, 2.77);
            pave(f, x - 2.67, 0, x + 2.67, 3.19);
            const gate = isBrick ? x : x + 1.12;
            path(f, gate, 1.91, gate, isBrick ? 6.62 : 11.32 + 0.09 * k, 2.42, 1);
            bench(x - 4.52, 1.62);

            if (isBrick) {
                railing(left, garden, x - 1.6, garden, green, 0.64);

                for (const shift of [-1.6, 1.6]) {
                    railing(x + shift, 2.84, x + shift, garden, green, 0.64);
                }

                left = x + 1.6;
                block(f, x + 7.61, 1.19, 2.08, 2.43, 1.63);
            }

            tree(x - 8.12, garden - 1.26, 9.43 + Math.sin(k), k % 2 ? 3 : 6);
            plantedBed(x - 5.31, garden - 1.35, 1.19);
            plantedBed(x + 5.33, garden - 1.95, 1.34);
        }

        if (isBrick) {
            railing(left, garden, edge + 0.83, garden, green, 0.64);

            for (const sign of [-1, 1]) {
                railing(sign * (edge + 0.83), garden, sign * (edge + 0.83), -15.31, green, 0.64);
            }

            path(f, edge + 2.24, 5.64, edge + 2.24, -20.47, 1.76, 1);
            apron(f, -57.42, 11.73, -23.34, 16.67);
            apron(f, 26.42, 11.33, 61.63, 16.31);
            lot(f, -34.11, 14.31);
            lot(f, 36.64, 14.34);
        } else {
            path(f, -edge, 7.53, edge, 7.53, 1.96, 1);
            path(f, edge, 7.53, edge + 13.99, 7.53, 1.98, 1);
            apron(f, 21.24, 16.27, 42.57, 21.71);
            lot(f, 31.43, 19.03);
        }
    }

    const road = plan.roads[844];

    for (let d = 421; d <= 615; d += 6.38) {
        const {x, z, a} = road.at(d, 8.52);

        if (cityData.foot(x, z, 2.85)) {
            continue;
        }

        const {tree, plantedBed} = estate(frame(x, z, a));
        plantedBed(0, 0, 1.91 + 0.46 * Math.cos(d));
        plantedBed(0.1, 2.42, 1.66);
        tree(1.37 + Math.cos(d), 1.09, 12.81 + 1.6 * Math.cos(d), 3);
    }
};
