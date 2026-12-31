import {
    buildBalconies,
    buildEntrance,
    buildCondenser,
    buildTowerRoof,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';
import {buildFactoryMemorial} from '../../landmarks/monuments/factory-workers.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {buildPostOffice, buildCornerAtelier} from './post-office.js';
import {buildServiceCentre} from './service-centre.js';
import {brickEntries, factoryMemorial, highRiseDoors, serviceTower} from './service-plan.js';
import {buildWatchOffice, buildStorageAnnex} from './street-offices.js';
import {buildSubstation126} from './substation-126.js';

const ash = 0xbb_b7_b0;
const ecru = 0xd4_bb_94;
const door = 0x5c_34_27;

const buildPanelTower = (builder, b) => {
    const main = b.id === 9215;
    const brick = b.id === 8875 || b.id === 8876;
    const [entrance, x] = highRiseDoors.get(b.id);
    const top = b.height;

    const decorate = (i, w, base) => {
        const blank = (b.id === 8643 && i === 2) || (b.id === 8642 && i === 2);
        const outer = (!main && i === 4) || (main && i === 2) || (b.id === 8642 && i === 0);
        const n = Math.max(2, Math.round(w / 3.238));
        const first = main && i === 2 ? 1 : 0;
        const h = 2.927;
        const y = 0.824;

        casements(builder, 0, 0.051, w, 9 - first, {
            n,
            width: blank ? 0 : 1.524,
            height: 1.536,
            h,
            base: y + h * first,
            tint: brick ? 0xcd_c0_a2 : ash,
            tile: brick ? wallFinish.silicate : wallFinish.chip,
            kind: wallStyle.panel,
            seed: b.id * 0.37 + i,
            plinth: first ? 0 : 0x55_51_4f,
            cap: top - y - h * 9,
        });

        if (blank) {
            return;
        }

        if (brick && i === 1) {
            for (const sign of [-1, 0, 1]) {
                buildBalconies(builder, {
                    x: sign * 4.603,
                    z: 0.056,
                    w: 4.581,
                    n: 3,
                    base: y,
                    h,
                    rows: 9,
                    depth: sign ? 0.948 : 1.468,
                    seed: b.id + i * 3.33 + sign * 0.762,
                    color: sign ? 0xe6_e6_d9 : 0xcb_cc_9e,
                    tile: wallFinish.rib,
                    sides: true,
                });
            }
        } else if (!brick && (outer || w >= 14)) {
            const places = outer
                ? [-1, 1]
                : [-1, 1].filter(
                      s => Math.abs(s * (w * 0.5 - 2.612) - x) > 3.171 || entrance !== i,
                  );

            for (const s of places) {
                const u = s * (w * 0.5 - (outer ? 2.54 : 2.216));

                buildBalconies(builder, {
                    x: u,
                    z: 0.038,
                    w: outer ? 4.897 : 4.118,
                    n: 3,
                    base: y + h * first,
                    h,
                    rows: 9 - first,
                    depth: 0.894,
                    seed: b.id + i * 6 + s * 0.23,
                    tile: wallFinish.slab,
                    color: 0xd9_d5_c9,
                    sides: false,
                    band: 0x86_83_7a,
                });
            }
        }

        if (w > 12) {
            buildRainPipe(builder, -w * 0.5 + 0.237, top, 0.194);
            buildCondenser(builder, 1.816, y + h * 3.1, 0.112);
            buildCondenser(builder, -2.131, y + h * 5.176, 0.113);
        }

        if (i === entrance) {
            buildEntrance(builder, x, 0.046, base, {color: 0xb1_a8_98, door: 0x43_4a_46});

            addAddressPlate(
                builder,
                brick ? 'Учительская' : 'Советская',
                b.number,
                x + 3.379,
                3.319,
                0.149,
            );
        }
    };

    if (main) {
        buildServiceCentre(builder, b, decorate);
        const [u, v] = builder.f.local(serviceTower.x, serviceTower.z);

        builder.pose(u, 0, v, serviceTower.a - b.a, () =>
            buildTowerRoof(builder, serviceTower.width, serviceTower.depth, top, 0.347),
        );
    } else {
        tracedWalls(builder, b, top, ash, decorate);
        buildTowerRoof(builder, b.w, b.l, top, 0.147);
    }
};

const buildYardPorch = (builder, x, y, double) => {
    const {box, metal, matte} = builder;
    const w = double ? 5.103 : 2.704;
    box(matte, 0xe3_d0_ad, x, y + 1.692, 0.448, w, 2.966, 0.98);
    box(metal, 0x52_51_4c, x, y + 3.19, 0.723, w + 0.289, 0.181, 1.498, 0, 0.056);

    for (const u of double ? [x - 1.534, x + 0.385] : [x]) {
        box(metal, door, u, y + 1.778, 0.978, 1.141, 2.351, 0.114);
        box(metal, 0x90_88_72, u - 0.321, y + 1.773, 1.058, 0.055, 0.344, 0.082);
        box(metal, 0x41_42_3c, u, y + 3.369, 0.077, 0.891, 0.359, 0.093);
    }

    buildStoop(builder, x, 0.968, w - 0.48, y + 0.613, 4, 0.153, 0.921, true);
};

const buildBrickHouse = (builder, b) => {
    const [entrance, doors] = brickEntries.get(b.id);
    const post = b.id === 9168;
    const h = 2.873;
    const y = 0.755;

    tracedWalls(builder, b, b.height, ecru, (i, w, base) => {
        const long = w > 30;
        const front = post && i === 3;
        const side = post && i === 0;
        const n = long ? 24 : 4;
        const tile = wallFinish.silicate;

        const tint =
            b.id === 8637 || b.id === 132 || b.id === 8640 || b.id === 8878 ? 0xd4_c5_a4 : ecru;

        const storage = b.id === 134 && i === 3;
        const annex = b.id === 132 && i === 1;

        casements(builder, 0, 0.052, w, 5, {
            base: y,
            h,
            width: long ? 1.57 : 1.369,
            height: 1.592,
            tile,
            tint,
            n,
            kind: wallStyle.flat,
            cap: b.height - y - 5 * h,
            plinth: 0x71_48_41,
            seed: b.id * 0.211 + i,
        });

        if (long) {
            const positions =
                i === entrance ? [0, 5, 6, 11, 12, 17, 18, 23] : [1, 4, 7, 10, 12, 15, 18, 21];

            for (const j of positions) {
                const x = w * ((j + 0.5) / n - 0.5);
                const start = front || storage ? 2 : 1;

                buildBalconies(builder, {
                    x,
                    z: 0.049,
                    w: 2.594,
                    n: 2,
                    rows: 5 - start,
                    base: y + start * h,
                    h,
                    depth: 0.894,
                    tile: wallFinish.rib,
                    color: [0xd8_da_d2, 0xbc_cd_b3, 0xda_c9_99, 0xad_bb_c5][j % 4],
                    seed: j * 0.658 + b.id,
                });
            }

            buildCondenser(builder, 4.963, 9.547, 0.104);
            buildRainPipe(builder, w * 0.5 - 0.063, b.height, 0.18);
        } else if (
            !side &&
            (((b.id === 9167 || b.id === 8640) && i === 0) || (b.id === 8638 && i === 3))
        ) {
            buildBalconies(builder, {
                x: 0,
                z: 0.066,
                w: 6.42,
                n: 4,
                rows: 4,
                base: y + h,
                h,
                depth: 0.88,
                seed: 0.762,
            });
        }

        if (i === entrance) {
            addAddressPlate(
                builder,
                b.street.replace(' улица', ''),
                b.number,
                -w * 0.5 + 1.228,
                2.788,
                0.167,
            );

            for (const [j, x] of doors.entries()) {
                buildYardPorch(builder, x, base, post && j === 3);
            }
        }

        if (front) {
            buildPostOffice(builder, w);
        }

        if (storage) {
            buildStorageAnnex(builder);
        }

        if (annex) {
            buildWatchOffice(builder);
        }

        if (side) {
            buildCornerAtelier(builder);
        }

        if (i === 2 && post) {
            buildYardPorch(builder, 2.215, base, false);
        }
    });

    buildTowerRoof(builder, b.w, b.l, b.height, 0.395, false);
};

export const registerPublicServices = (block, site) => {
    for (const id of highRiseDoors.keys()) {
        block(id, buildPanelTower);
    }

    for (const id of brickEntries.keys()) {
        block(id, buildBrickHouse);
    }

    block(15_094, buildSubstation126, 0, 544);
    site(createSiteFrame(...factoryMemorial), buildFactoryMemorial, 439, 9);
};
