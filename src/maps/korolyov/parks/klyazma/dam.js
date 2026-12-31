import {buildConstructionSite} from '../../../../city/infrastructure/construction/site-fixtures.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {rechnayaEarthworks} from './dam-plan.js';

const spillway = (builder, road) => {
    const {box, rod, metal, matte, concrete, ground, lamp, level} = builder;
    const half = road.length * 0.5;
    const height = z => ground(0, z) + road.lift(half - z);
    const h = height(0);
    const zinc = 0x9a_9d_97;
    const dark = 0x53_57_56;

    for (const s of [-1, 1]) {
        const x = s * (road.half + 0.654);
        box(concrete, 0xa9_a7_9f, x, h - 0.439, 0, 0.736, 1.14, 9.689);

        for (let i = -1; i <= 1; i++) {
            const z = i * 3.153;
            const y = height(z);
            box(concrete, i === 0 ? 0xc1_bb_b2 : 0xb5_b3_ac, x, y + 0.392, z, 0.316, 0.869, 3.137);
            box(concrete, 0x93_91_8a, x, y + 0.121, z, 0.469, 0.36, 3.144);
        }

        for (const e of [-1, 1]) {
            const length = half - 4.726;
            const y = height((half - length * 0.5) * e);
            box(metal, zinc, x, y + 0.537, (half - length * 0.5) * e, 0.123, 0.307, length + 0.18);

            for (const dy of [0.434, 0.616]) {
                box(
                    metal,
                    0xbc_c0_bc,
                    x - 0.074 * s,
                    y + dy,
                    (half - length * 0.5) * e,
                    0.073,
                    0.102,
                    length + 0.193,
                );
            }

            for (let i = 0; i < 3; i++) {
                box(
                    metal,
                    dark,
                    x + 0.147 * s,
                    y + 0.327,
                    (5.117 + i * length * 0.412) * e,
                    0.094,
                    0.774,
                    0.125,
                );
            }
        }
    }

    // the two lifting beams stand over the upstream lip, clear of the single lane
    for (const x of [-4.78, -3.58]) {
        for (const z of [-4.32, -1.61, 1.63, 4.32]) {
            box(metal, dark, x, h + 0.422, z, 0.111, 3.536, 0.142);
            box(metal, zinc, x + 0.051, h + 0.653, z, 0.079, 3.075, 0.068);
        }

        box(metal, zinc, x, h + 2.202, 0, 0.079, 0.263, 9.382);

        for (const y of [2.068, 2.338]) {
            box(metal, 0x73_75_73, x, h + y, 0, 0.231, 0.036, 9.443);
        }
    }

    for (const z of [-4.32, -1.61, 1.63, 4.32]) {
        box(metal, zinc, -4.18, h + 2.306, z, 1.66, 0.111, 0.193);
        box(concrete, 0x83_85_79, -4.18, h - 0.559, z, 2.717, 1.744, 0.446);
    }

    box(metal, dark, -4.18, h + 2.959, -0.98, 0.109, 6.071, 0.11);
    rod(metal, zinc, [-4.18, h + 5.372, -0.98], [-3.211, h + 5.774, -0.98], 0.049);
    box(matte, dark, -3.19, h + 5.784, -0.98, 0.591, 0.128, 0.302, 0, 0, 0.159);
    box(lamp, 0xff_e9_cf, -3.178, h + 5.731, -0.98, 0.493, 0.084, 0.269, 0, 0, 0.159);
    level(157);

    for (const z of [-3.02, 0, 3.04]) {
        box(metal, 0x50_57_51, -4.118, h - 0.521, z, 0.134, 1.169, 2.841);
        rod(metal, zinc, [-4.118, h - 0.034, z], [-4.118, h + 2.443, z], 0.05);
        box(metal, dark, -4.118, h + 2.419, z, 0.22, 0.21, 0.359);
    }

    level();
};

export const buildRybkhozDam = (site, cityData) => {
    const road = cityData.plan.roads[2851];
    const p = road.at(road.length * 0.5);
    site(createSiteFrame(p.x, p.z, p.a), builder => spillway(builder, road), 398);

    buildConstructionSite(
        site,
        createSiteFrame(...rechnayaEarthworks.origin),
        rechnayaEarthworks,
        155,
    );
};
