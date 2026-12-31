import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {buildStreetBillboard} from '../../../../city/furniture/digital-billboards.js';
import {buildConstructionSite} from '../../../../city/infrastructure/construction/site-fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {cornerDisplay, gorkogoCorner} from './house-64-plan.js';

const PEACH = 0xe7_b8_98;
const TILE = 0x72_43_39;
const PLASTER = 0xdf_b6_a9;
const BRONZE = 0x36_28_20;

const buildAgencyEntrance = (builder, base, w) => {
    const {box, matte, metal} = builder;

    buildShopBay(builder, 0, 0.08, 2.92, base + 0.32, 2.52, {
        door: 1,
        leaves: 2,
        id: 7,
    });

    buildStoop(builder, 0, 0.14, w, base + 0.32, 2, 0.16, 2.25);

    for (const x of [-3.49, -1.69, 1.69, 3.49]) {
        box(matte, PLASTER, x, (3.82 + base) * 0.5, 2.32, 0.46, 3.86 - base, 0.47);
        box(matte, TILE, x, base + 0.29, 2.32, 0.54, 0.58, 0.54);
    }

    box(matte, PLASTER, 0, 4.76, 2.29, w + 0.14, 2.57, 0.59);
    box(metal, TILE, 0, 6.09, 2.29, w + 0.38, 0.14, 0.76);
    box(matte, PLASTER, 0, 3.67, 1.15, w, 0.29, 2.34);
    box(metal, BRONZE, 0, 3.95, 2.62, 6.18, 0.071, 0.077);
    buildChannelLetters(builder, 'ЦЕНТР ОБРЯДОВЫХ УСЛУГ', 0, 4.34, 2.64, 6.11, 0.39, BRONZE);
    box(metal, 0xd1_ab_6e, 0, 5.24, 2.61, 1.86, 0.85, 0.065);

    for (const s of [-1, 1]) {
        box(metal, BRONZE, s * 0.42, 5.14, 2.65, 0.92, 0.12, 0.051, 0, 0, -s * 0.36);
    }

    addAddressPlate(builder, 'улица Горького', '64', 2.72, 2.53, 0.12);
};

export const buildGorkogo64 = (builder, building) => {
    tracedWalls(
        builder,
        building,
        3.88,
        PEACH,
        (i, w, base) => {
            if (i === 3) {
                buildAgencyEntrance(builder, base, w);
            } else if (i === 2) {
                casements(builder, -2.61, 0.06, w - 5.22, 1, {
                    base: base + 0.77,
                    h: 2.91,
                    width: 1.04,
                    height: 1.53,
                    tint: PEACH,
                    n: 2,
                    seed: i,
                });

                buildAirConditioner(builder, 2.81, 2.35, 0.16);
                buildChannelLetters(builder, 'ПАМЯТНИКИ', 5.55, 2.97, 0.17, 4.51, 0.49, 0x9e_22_1d);
            } else if (w > 6) {
                casements(builder, 0, 0.06, w, 1, {
                    base: base + 0.51,
                    h: 3.15,
                    width: 1.26,
                    height: 1.56,
                    tint: PEACH,
                    n: Math.max(1, Math.round(w / 6.84)),
                    cap: 0.23,
                    seed: i,
                });
            }
        },
        TILE,
    );

    buildSlateRoof(builder, building.w + 0.84, building.l + 0.68, 3.99, 2.46, 0x66_5d_5d, 2);
};

export const registerGorkogoCorner = site => {
    const f = createSiteFrame(...gorkogoCorner.origin);
    buildConstructionSite(site, f, gorkogoCorner, 93);

    site(
        f,
        builder => {
            const {box, concrete, ground} = builder;
            const [x, z, a] = cornerDisplay;
            buildStreetBillboard(builder, x, ground(x, z), z, a, 1.17);
            const {points} = gorkogoCorner.fences[0];

            for (let i = 1; i < points.length; i++) {
                const [u, v] = points[i - 1];

                const dx = points[i][0] - u,
                    dz = points[i][1] - v;

                const length = Math.hypot(dx, dz);
                const n = Math.max(1, Math.round(length / 2.54));
                const angle = Math.atan2(dz, dx);

                for (let j = 0; j < n; j++) {
                    const t = (j + 0.5) / n;

                    const px = u + dx * t,
                        pz = v + dz * t;

                    box(
                        concrete,
                        0xa9_a7_9c,
                        px,
                        ground(px, pz) + 0.23,
                        pz,
                        length / n - 0.032,
                        0.69,
                        0.37,
                        angle,
                    );
                }
            }
        },
        584,
        69,
    );
};
