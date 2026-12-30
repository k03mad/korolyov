import {createPromenadeLayout} from '../../../buildings/courtyard-layout.js';
import {addBuildingVolumes} from '../../prospekt-korolyova/arcades/arcade-plan.js';

export const staggeredHouseBuildings = [
    [5397, [3, 14, 43.054]],
    [5398, [3, 14, 41.971]],
    [5201, [3, 14, 41.971]],
];

export const staggeredHouseLandings = {
    5398: [-13.145, 13.145],
    5201: [-39.548, -13.212, 13.216, 39.511],
};

export const prepareStaggeredHouseGrounds = (
    cityData,
    {estate, pad, path, glow, pave, apron, block},
) => {
    const walk = createPromenadeLayout(cityData, 8619);

    const pale = estate(5397),
        {f} = pale;

    addBuildingVolumes(cityData.architecture[5397], f, [
        [-41, -0.92, 24.997, 12.531, 43.054],
        [24.995, -12.529, 41.026, 6.593, 43.054],
    ]);

    pave(f, -46.079, -0.431, -36.368, 17.955);
    path(f, -43.581, 7.057, -53.891, 7.442, 1.884);
    block(f, -39.173, 13.785, 3.319, 2.528, 1.217);
    block(f, -41.036, 13.061, 1.697, 1.687, 2.964);
    glow(f, -40.571, 13.418, 2.874);
    path(f, -35.185, 15.835, 24.925, 16.418, 1.931);

    for (const [x, z] of [
        [-24.782, -1.164],
        [-5.298, -1.136],
        [17.412, -1.117],
    ]) {
        pale.porch(x, z, Math.PI);
        path(f, x, z - 3.177, x - 0.411, -12.544, 2.486);
        pale.bench(x - 4.141, z - 2.321, Math.PI);
    }

    for (const [x, z] of [
        [-35.721, 16.211],
        [-28.12, 17.656],
        [-23.775, 14.541],
        [-16.61, 18.022],
        [-12.342, 14.479],
        [-6.514, 17.958],
        [1.417, 14.56],
        [6.818, 18.686],
        [13.581, 14.56],
        [18.883, 18.72],
        [22.399, 14.623],
        [31.513, 10.451],
    ]) {
        pale.tree(x, z, 7.746 + Math.sin(x) * 1.712, 0, true);
        pale.plantedBed(x - 0.979, z, 0.797);
    }

    for (const [x, u] of [
        [-35.19, -21.224],
        [-19.451, 4.871],
        [6.943, 23.772],
    ]) {
        pale.railing(x, 17.266 + 0.017 * x, u, 17.266 + 0.017 * u, 0x33_73_65, 0.664);
    }

    walk(f, -34.713, 15.777, 21.938, 16.336, 3);

    for (const id of [5398, 5201]) {
        const area = estate(id),
            {f: areaFrame} = area;

        const b = cityData.architecture[id],
            d = b.l * 0.5,
            end = b.w * 0.5,
            street = id === 5201 ? 17.831 : 14.45;

        path(areaFrame, -end + 0.74, d + 4.631, end + 1.566, d + 4.633, 1.893);
        path(areaFrame, -end + 1.148, -d - 1.947, end - 0.347, -d - 1.971, 1.432);

        for (const [i, x] of staggeredHouseLandings[id].entries()) {
            block(areaFrame, x, d + 1.152, 6.824, 2.386, 3.916);
            block(areaFrame, x - 1.727, d + 3.031, 2.364, 1.414, 0.603);
            glow(areaFrame, x - 1.551, d + 2.436, 2.873);
            pave(areaFrame, x - 4.39, d - 0.123, x + 4.31, d + 4.516);
            path(areaFrame, x - 1.623, d + 4.543, x - 1.697, street, 2.224, 2);
            area.bench(x + 4.947, d + 2.721);

            for (const s of [-1, 1]) {
                const u = x + s * (i % 2 ? 7.04 : 10.107);
                area.tree(u, d + 2.715, 6.179 + Math.sin(x + s) * 1.321, i % 2 ? 6 : 0, true);
                area.plantedBed(u + 1.277, d + 2.487, 0.884, 1);

                if (id === 5201 || u < 15) {
                    area.tree(u, -d - 2.624, 8.278 + Math.sin(x * s) * 1.326, i % 2 ? 6 : 0, true);
                }
            }
        }

        walk(areaFrame, -end + 0.818, d + 4.666, end - 0.499, d + 4.649, Math.ceil(end / 11));

        if (id === 5398) {
            apron(areaFrame, -25.614, -19.046, 11.413, -11.029);

            pad(
                areaFrame,
                -4.491,
                -12.836,
                Math.PI - 0.051,
                Array.from('1011101101', c => c === '1'),
                2.731,
            );

            area.railing(-25.952, -9.446, 14.521, -9.399, 0x32_77_6b, 0.759);
        } else {
            for (const u of [-52.113, -26.266, 18.442, 39.281]) {
                pad(areaFrame, u, 24.388 - u * 0.006, Math.PI, [true, false, true], 2.713);
            }

            for (const s of [-1, 1]) {
                area.railing(s * 4.316, -12.373, s * 41.524, -12.373, 0x30_4f_68, 0.76);
            }
        }
    }
};
