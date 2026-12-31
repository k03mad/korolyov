import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

export const prepareOboldinoGrounds = (
    cityData,
    {estate, frame, block, tileArea, apron, glow, pad},
) => {
    const hall = getCourtyardEdgeFrame(frame, cityData.architecture[1116], 5);
    apron(hall, -5.745, 0, 4.951, 9.127);
    block(hall, 0, 0.847, 2.146, 1.702, 0.465);
    glow(hall, 0, 1.019, 2.611, 0xff_da_bc);
    const church = estate(1115, Math.PI * 0.5);
    tileArea(church.f, -2.661, 6.133, 2.74, 11.021, 2);
    block(church.f, 0, 6.937, 3.087, 1.541, 0.469);
    glow(church.f, 0, 6.82, 3.118, 0xff_e8_ba);

    for (const s of [-1, 1]) {
        church.plantedBed(s * 2.081, 7.158, 0.863, 1);
        church.railing(s * 1.584, 10.253, s * 5.152, 10.253, 0x47_55_49, 1.163);
        church.railing(s * 5.152, 10.253, s * 5.152, -6.76, 0x47_55_49, 1.169);
    }

    const street = estate({x: 0, z: 0, a: 0});
    const {railing} = street;
    const olive = 0x62_70_58;
    const steel = 0x77_81_75;
    railing(2858, 2297.17, 2855.1, 2276.26, olive, 1.752, 18);
    railing(2855.1, 2276.26, 2861.81, 2262.67, olive, 1.734, 18);
    railing(2860.26, 2258, 2859.4, 2249.869, steel, 1.774, 18);
    railing(2881.26, 2265, 2893.9, 2242.71, steel, 1.863, 18);
    railing(2893.9, 2242.71, 2918.19, 2233.82, steel, 1.956, 18);
    railing(2918.19, 2233.82, 2933.83, 2216.29, olive, 1.959, 18);
    pad(hall, -6.636, -5.393, Math.PI * 0.5, [true, false, true, false], 2.667);

    for (const [x, z, u, v, count] of [
        [2856, 2253, 2846, 2316, 12],
        [2891, 2250, 2887, 2311, 8],
        [2919, 2230, 2935, 2202, 7],
        [2886, 2201, 2844, 2181, 9],
        [2844, 2233, 2832, 2213, 5],
        [2476, 2677, 2467, 2608, 14],
        [2555, 2577, 2539, 2649, 12],
        [2635, 2542, 2847, 2371, 26],
        [2604, 2535, 2795, 2378, 30],
        [1895, 2246, 1956, 2259, 11],
    ]) {
        for (let i = 0; i < count; i++) {
            const t = (i + 0.5) / count;
            const a = x + t * (u - x) + Math.sin(z + i * 37.431) * 4.91;
            const b = z + t * (v - z) + Math.cos(x + i * 21.214) * 4.674;

            if (
                !cityData.street(a, b, 1.757) &&
                !cityData.houseAt(a, b, 1.938) &&
                !cityData.foot(a, b, 1.456)
            ) {
                street.tree(a, b, 9.674 + Math.cos(i + x) * 2.691, i % 3 ? 4 : 6);
            }
        }
    }
};
