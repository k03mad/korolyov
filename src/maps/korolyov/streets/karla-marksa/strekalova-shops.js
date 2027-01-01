import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {lattice} from '../../../../city/architecture/post-office-entrance.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildOfficeLights,
    buildRooftopEquipment,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildCladding,
    buildEntryLights,
    buildCargoDoor,
} from '../../../../city/architecture/shopfronts/fixtures.js';

const red = 0xc6_38_34;
const gun = 0x53_50_52;
const navy = 0x18_58_99;

export const buildStrekalovaShopRow = (builder, building) => {
    const main = building.id === 2490,
        work = building.id === 2495;

    let high;

    if (main) {
        high = 8.142;
    } else if (work) {
        high = 5.617;
    } else {
        high = building.id === 2491 ? 6.469 : 6.948;
    }

    buildArcadeShell(
        builder,
        corners(building, builder.f),
        high,
        main ? 0xad_b1_b5 : 0xbe_ba_ba,
        (i, w) => {
            let shade;

            if (main) {
                shade = 0xbc_bf_c5;
            } else {
                shade = work ? 0xe2_dd_d4 : 0xd9_df_e2;
            }

            buildCladding(builder, 0, 0.152, w, -0.431, high, shade, 2.164, 0.921, 0x90_92_92);

            if (main) {
                const road = i === 4 || i === 3 || i === 2;
                const n = Math.max(1, Math.floor(w / 6.681));
                const dx = w / n;
                builder.box(builder.metal, 0x85_88_89, 0, 3.958, 0.221, w, 0.117, 0.164);

                for (let k = 0; k < n; k++) {
                    const x = (k + 0.5 - n * 0.5) * dx;
                    buildOfficeLights(builder, x, 0.241, 4, 4.429, 1.129, 2.216);

                    if (road || k % 2) {
                        const front = road && k === 1;

                        if (front) {
                            buildShowcaseBay(builder, x, 0.199, 5.569, 0.118, 5, 5, 2, gun, 3.411);
                        } else {
                            buildOfficeLights(builder, x, 0.235, 5, 0.698, 1.064, 2.29);
                        }
                    } else {
                        buildCargoDoor(builder, x, 0.188, 4.827, 0.059, 3.513, gun);
                    }

                    if (road && k % 3 === 1) {
                        builder.box(builder.metal, gun, x, 3.751, 1.354, dx + 1.462, 0.155, 2.759);

                        for (const s of [-1, 1]) {
                            builder.box(
                                builder.metal,
                                gun,
                                x + s * dx * 0.484,
                                1.837,
                                2.511,
                                0.129,
                                3.805,
                                0.13,
                            );
                        }

                        buildEntryLights(builder, x, 3.632, 1.539, dx, 3);
                    }
                }

                if (i === 2) {
                    addAddressPlate(builder, 'Космонавта Стрекалова', '46', -4.91, 3.671, 0.239);
                }

                return;
            }

            const n = Math.max(1, Math.floor(w / 5.75));

            if (w < 5.49) {
                return;
            }

            for (let j = 0; j < n; j++) {
                const x = w * ((j + 0.5) / n - 0.5);

                builder.box(
                    builder.metal,
                    work ? red : navy,
                    x,
                    high - 0.614,
                    0.246,
                    w / n,
                    0.898,
                    0.237,
                );

                if (!work) {
                    buildOfficeLights(builder, x, 0.232, 3, high - 2.894, 1.099, 1.594);
                }

                if (work || i === 2 || (building.id === 2491 && i === 5)) {
                    buildCargoDoor(
                        builder,
                        x,
                        0.177,
                        Math.min(w / n - 0.559, 4.186),
                        0.074,
                        work ? 4.128 : 3.293,
                        gun,
                    );
                } else {
                    buildOfficeLights(builder, x, 0.228, 3, 1.132, 1.008, 1.462);
                    lattice(builder, x, 1.882, 0.47, 3.123, 1.586, gun);
                }
            }
        },
    );

    buildRooftopEquipment(builder, building.w, building.l, high, main ? 8 : 1);
};
