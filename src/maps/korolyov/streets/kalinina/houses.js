import {wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse} from '../../../../city/architecture/low-rise-houses.js';

import {buildKalinina3Shops} from './house-3-shops.js';
import {buildYardPortal} from './yard-portal.js';

const {PI} = Math;
const iron = 0x34_36_33;
const silver = 0x99_9e_9b;
const white = 0xe7_e6_dc;
const plum = 0x79_3f_3c;

// короткие площадки узких дворов между Калинина и Коминтерна
const kalininaDoor = (builder, x, y, i, shade) => {
    const {box, metal, lamp} = builder;
    box(metal, 0x57_53_4c, x, y + 1.195, 0.089, 1.569, 2.38, 0.202);
    box(metal, shade, x, y + 1.21, 0.191, 1.418, 2.178, 0.047);
    box(metal, 0x45_47_3f, x - 0.526, y + 1.195, 0.222, 0.033, 2.223, 0.048);
    box(metal, 0x66_67_62, x, y + 2.644, 0.719, 2.254, 0.166, 1.426, 0, 0.09);
    box(builder.concrete, 0xa6_9e_95, x, y - 0.114, 0.462, 2.119, 0.592, 0.918);
    box(builder.concrete, 0x85_82_80, x, y - 0.164, 0.998, 2.182, 0.341, 0.311);
    box(lamp, builder.light(0xff_e6_bc), x, y + 2.482, 0.492, 0.492, 0.076, 0.199);
    box(metal, 0x28_43_69, x - 1.11, y + 1.914, 0.097, 0.564, 0.447, 0.116);
    builder.level(136);
    builder.panel(builder.letters(`№ ${i + 1}`), white, x - 1.11, y + 1.919, 0.177, 0.417, 0.297);
    box(metal, 0x42_40_39, x + 0.499, y + 1.1, 0.257, 0.117, 0.217, 0.092);
    box(metal, silver, x + 0.388, y + 1.095, 0.252, 0.037, 0.228, 0.088);

    for (const s of [-1, 1]) {
        builder.rod(
            metal,
            iron,
            [x + s * 0.91, y + 2.007, 0.064],
            [x + s * 0.91, y + 2.477, 1.107],
            0.053,
        );
    }

    builder.level();
};

export const buildKalininaFlats = (builder, building) => {
    const {id} = building;
    const pale = id === 2390;
    const corner = id === 2395;
    const tall = id === 2232;
    const yard = pale || id === 2391;

    let color;

    if (pale) {
        color = 0xe1_db_ce;
    } else if (id === 2391) {
        color = 0xbf_a3_80;
    } else {
        color = tall ? 0xea_d6_ac : 0xc2_b3_9f;
    }

    const getBrick = () => {
        if (tall) {
            return wallFinish.stucco;
        }

        return pale ? wallFinish.whiteBrick : wallFinish.silicate;
    };

    buildLowRiseHouse(builder, building, {
        sections: 4,
        color,
        fronts: tall || corner || pale ? [1, 4] : [1],
        backs: corner || yard ? [1, 5] : [0],
        portal: yard ? (p, x, y, i) => buildYardPortal(p, x, y, i, pale) : kalininaDoor,
        base: 0.812,
        h: tall ? 2.945 : 2.808,
        cornice: 0.451,
        door: corner ? 0x69_68_67 : 0x75_44_42,
        liner: pale ? 0x9e_45_47 : plum,
        brick: getBrick(),
        roof: {
            hip: tall ? 5.108 : 3.85,
            lift: tall ? 1.614 : 1.027,
            tint: tall ? 0x7d_77_71 : 0x78_77_77,
            guards: !tall,
            flues: 5,
        },
        paintedRails: pale ? [0xca_c9_c1, 0x97_95_94, 0xb7_b9_b8] : undefined,
    });

    if (corner) {
        builder.pose(0, 0, -building.l * 0.5, PI, () => {
            buildKalinina3Shops(builder, building.l * 0.5);
        });
    }

    for (const side of [-1, 1]) {
        builder.pose(0, 0, building.l * 0.5 * side, side === 1 ? 0 : PI, () => {
            if (tall) {
                return;
            }

            const h = corner && side === -1 ? 3.789 : 3.124;
            builder.box(builder.metal, 0xbf_90_28, 0, h, 0.267, building.w, 0.064, 0.071);
            builder.level(209);

            for (let i = 0; i < 14; i++) {
                const u = building.w * ((i + 0.5) / 14 - 0.5);
                builder.box(builder.metal, 0x63_5f_55, u, h, 0.141, 0.04, 0.046, 0.291);
            }

            builder.level();
        });
    }
};
