import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildCladdingSheets} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const sand = 0xe0_aa_6b;
const ochre = 0xe4_9e_32;
const joint = 0x9c_6c_3c;
const plaster = 0xee_d0_8f;
const cream = 0xf5_f1_e6;
const slate = 0x45_4c_4c;
const sill = 0xd5_bc_8a;
const top = 11.26;
const panes = [0x4c_58_65, 0x4e_58_5e, 0x57_62_72, 0x42_49_54, 0x6a_73_77];

const buildHotelRoom = (builder, x, y, w, k) => {
    const {box, metal, matte, glass, level} = builder;
    box(matte, joint, x, y, 0.112, w + 0.165, 1.687, 0.062);
    box(metal, plaster, x, y, 0.146, w + 0.114, 1.634, 0.121);
    box(metal, cream, x, y, 0.194, w - 0.025, 1.511, 0.063);
    box(glass, panes[k % panes.length], x, y, 0.231, w - 0.153, 1.394, 0.027);

    for (const s of [-1, 1]) {
        box(metal, cream, x + (s * w) / 6, y, 0.264, 0.067, 1.412, 0.056);
    }

    box(metal, sill, x, y - 0.786, 0.246, w + 0.161, 0.079, 0.367, 0, 0.108);
    level(130);

    if (k % 3 === 0) {
        const u = x + w * 0.423;

        for (let i = 0; i < 5; i++) {
            box(
                matte,
                i % 2 === 0 ? 0xaf_ae_a5 : 0x9c_9b_94,
                u - i * 0.084,
                y,
                0.248,
                0.082,
                1.376,
                0.012,
            );
        }
    }

    level();
};

const buildGlazedLobby = (builder, x, w, base, door) => {
    const {metal, box, panel, letters, level} = builder;
    const width = door ? Math.min(w, 2.117) : w;
    const h = 3.394 - base;

    buildShopBay(builder, x, 0.163, width, base, h, {
        n: door ? 2 : 3,
        id: 6,
        door: door ? 0 : -1,
        leaves: 2,
        frame: cream,
        sill: door ? 0.099 : 0.235,
        transom: h - 0.622,
        tint: door ? 0x9e_a9_ab : 0xb1_a9_a1,
    });

    box(metal, cream, x, base + 1.108, 0.304, width, 0.071, 0.061);

    if (!door) {
        return;
    }

    const u = x - width * 0.253;
    level(104);
    box(metal, 0xf5_f4_ef, u, base + 2.344, 0.319, 0.564, 0.298, 0.03);

    for (const [i, text] of ['ГОСТИНИЦА', 'СТАНЦИЯ'].entries()) {
        panel(letters(text), 0x30_3e_4d, u, base + 2.405 - i * 0.119, 0.338, 0.479, 0.106);
    }

    level();
};

const buildRoofLights = (builder, width) => {
    const {box, metal, level} = builder;
    level(192);

    for (let i = 0; i < 7; i++) {
        const x = ((i - 3) * width) / 7;
        box(metal, slate, x, top + 0.085, -0.162, 0.053, 0.182, 0.064);
        box(metal, slate, x, top + 0.187, -0.124, 0.303, 0.202, 0.083, 0, 0.443);
        box(metal, 0xc0_c3_b5, x, top + 0.182, -0.069, 0.25, 0.124, 0.021, 0, 0.443);
    }

    level();
};

export const buildStationHotel = (builder, building) => {
    const {box, metal} = builder;
    const loop = corners(building, builder.f);

    buildArcadeShell(
        builder,
        loop,
        top,
        sand,
        (i, width, base) => {
            const curved = i >= 2 && i <= 6;
            const facade = i === 7;
            const bottom = base + 0.392;

            buildCladdingSheets(
                builder,
                sand,
                0,
                0.044,
                width + 0.052,
                bottom,
                top - bottom,
                0.729,
                0.653,
                joint,
            );

            box(metal, 0x8e_4d_3a, 0, base - 0.037, 0.053, width + 0.105, 0.868, 0.079);
            box(metal, 0xe3_e1_ce, 0, top + 0.027, 0.012, width + 0.115, 0.062, 0.243);

            if (!curved && !facade && i !== 0) {
                return;
            }

            if (curved || facade) {
                buildCladdingSheets(
                    builder,
                    ochre,
                    0,
                    0.079,
                    width + 0.067,
                    top - 1.024,
                    1.027,
                    0.722,
                    0.52,
                    joint,
                );
            }

            // боковые секции остекления повторяют пять граней закругления
            let columns = [i === 2 ? -0.297 : 0];

            if (facade) {
                columns = [-12.112, -6.087, 0.013, 5.927, 12.112];
            } else if (!curved) {
                columns = [-19.262, -13.223, -7.167, -1.237, 4.611, 10.622, 16.891];
            }

            const w = curved ? Math.min(width - 0.762, 2.812) : 2.392;

            for (const [j, x] of columns.entries()) {
                const lo = curved ? 3.381 : bottom;

                if (facade || curved) {
                    buildCladdingSheets(
                        builder,
                        ochre,
                        x,
                        0.107,
                        w + 0.144,
                        lo,
                        top - 1.025 - lo,
                        (w + 0.144) / 3,
                        0.65,
                        joint,
                    );
                }

                if (curved) {
                    buildGlazedLobby(builder, x, w, base, i === 3);
                } else {
                    buildHotelRoom(builder, x, 2.148, w, j + 1);
                }

                buildHotelRoom(builder, x, 5.632, w, i + j);
                buildHotelRoom(builder, x, 8.941, w, i + j + 2);
            }

            if (!facade) {
                return;
            }

            buildRoofLights(builder, width);

            buildChannelLetters(
                builder,
                'ГОСТИНИЦА',
                -7.952,
                10.466,
                0.121,
                9.731,
                0.952,
                0xff_ea_e1,
                0xc6_37_36,
                0.182,
                1.19,
            );
        },
        sill,
    );
};
