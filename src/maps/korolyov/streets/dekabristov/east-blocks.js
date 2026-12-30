import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildBalconies,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildRooftopEquipment,
    buildShowcaseBay,
    buildOfficeLights,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildEntryLights,
    buildStoop,
    buildCladding,
    buildCargoDoor,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildPlaygroundArbour, buildSpringRider} from '../50-letiya-vlksm/youth-playground.js';
import {buildPreschoolPlayShelter} from '../sadovaya/preschool-yard.js';

const {PI} = Math,
    both = [-1, 1];

const blue = 0x50_84_ac;
const pale = 0xe6_e1_d8;
const white = 0xee_ee_ea;
const ash = 0xba_b9_b6;
const tin = 0x78_79_7e;
const red = 0xb5_59_43;
const cream = 0xe1_d1_b3;
const iron = 0x49_3e_37;
const tile = wallFinish.rib;
const h = 2.823;

// белые жилые секции между улицей Декабристов и проспектом
const blueFront = (builder, w, number, entrances, south, seed) => {
    const sections = Math.max(1, Math.round(w / 24.624));
    const span = w / sections;
    const {box, metal} = builder;

    for (let i = 0; i < sections; i++) {
        const u = (i + 0.5 - sections * 0.5) * span;

        const n = 7,
            step = span / n;

        for (let j = 0; j < n; j++) {
            const x = u + (j - 3) * step;
            const k = seed + j * 0.107 + i * 83;
            const stair = entrances && j === 3;

            const loggia = entrances
                ? j === 1 || j === 5
                : j === 0 || j === 3 || j === 4 || j === 6;

            let base;

            if (stair) {
                base = 2;
            } else {
                base = loggia ? 1 + ((j + i) % 2) : 12;
            }

            const tone = stair || (j === 4 && south) ? blue : 0xd9_d8_d6;

            let selectedWidth;

            if (stair) {
                selectedWidth = 0;
            } else {
                selectedWidth = j % 3 === 0 ? 2.151 : 1.482;
            }

            buildElevation(builder, {
                w: step,
                x,
                z: 0.048,
                base: 0.603,
                h,
                n: 1,
                rows: base,
                width: selectedWidth,
                kind: wallStyle.grout,
                tile,
                color: tone,
                seed: k,
            });

            if (stair) {
                buildElevation(builder, {
                    w: step,
                    x,
                    z: 0.074,
                    base: 0.603 + h * 2,
                    h,
                    n: 1,
                    rows: 10,
                    width: 0.993,
                    height: 1.158,
                    tile: wallFinish.tile,
                    color: blue,
                    kind: wallStyle.landing,
                    seed: k,
                });

                box(metal, 0x59_77_89, x, 1.926, 0.081, 5.234, 3.456, 0.246);
                buildShowcaseBay(builder, x, 0.283, 4.983, 0.162, 6, 5, 1, white, 2.822, 2);
                box(metal, 0x78_96_9b, x, 3.293, 0.698, 5.706, 0.621, 1.554);
                buildEntryLights(builder, x, 2.937, 1.085, 4.864);
                buildStoop(builder, x, 0.118, 5.014, 0.197, 2, 0.162, 1.166);
                addAddressPlate(builder, 'Космонавтов', number, x - 3.267, 2.49, 0.195);
                buildRainPipe(builder, x - step * 0.5, 34.338, 0.186);
            } else if (loggia) {
                buildBalconies(builder, {
                    x,
                    z: 0.078,
                    w: step - 0.041,
                    depth: 0.726,
                    n: 3,
                    base: 0.603 + h * base,
                    h,
                    rows: 12 - base,
                    color: ash,
                    seed: k,
                    tile: wallFinish.slab,
                    kind: wallStyle.balcony,
                });

                for (const s of both) {
                    box(
                        builder.matte,
                        0xc3_c3_ba,
                        x + s * (step * 0.5 - 0.041),
                        17.81 + base * h * 0.5,
                        0.624,
                        0.104,
                        h * (12 - base) + 0.17,
                        0.668,
                    );
                }
            }
        }
    }
};

export const buildDekabristovEastFlats = (builder, building) => {
    const {box, metal, matte} = builder;
    const height = 0.603 + 12 * h + 0.483;
    const block = building.id === 5199;

    buildArcadeShell(builder, corners(building, builder.f), height, ash, (i, w) => {
        if (w > 18.064) {
            const entrance = block ? i === 6 || i === 1 : i === 0;
            blueFront(builder, w, building.number, entrance, block, building.seed * 44 + i);
        } else {
            buildElevation(builder, {
                w,
                z: 0.054,
                h,
                n: 1,
                rows: 12,
                width: 0,
                tile: wallFinish.concrete,
                base: 0.603,
                color: 0xd6_d2_cc,
                kind: wallStyle.grout,
                seed: building.seed + i,
            });

            for (let j = 1; j < w / 3.37; j++) {
                box(
                    matte,
                    0xb7_b0_a7,
                    j * 3.37 - w * 0.5,
                    height * 0.5,
                    0.087,
                    0.064,
                    height,
                    0.068,
                );
            }

            if (w > 9) {
                addAddressPlate(builder, 'Космонавтов', building.number, 0, 4.352, 0.126);
            }
        }

        box(metal, tin, 0, height - 0.032, 0.019, w + 0.076, 0.111, 0.331);
    });

    if (block) {
        for (const x of [-26, 13, 35]) {
            builder.pose(x, 0, 36.18, 0, () =>
                buildRooftopEquipment(builder, 15.389, 9.769, height, 1),
            );
        }

        builder.pose(-10, 0, -12.131, PI * 0.5, () =>
            buildRooftopEquipment(builder, 23.137, 8.6, height, 1),
        );
    } else {
        buildRooftopEquipment(builder, building.w, building.l, height, 2);
    }
};

const slopeStair = (builder, x, z, y, w) => {
    const {box, metal, rod} = builder;
    const n = 18;
    const rise = y / n;
    const step = 0.254;
    const run = n * step;
    box(metal, red, x, y - 0.111, z + 0.731, w, 0.216, 1.448);

    for (const s of both) {
        box(metal, red, x + w * 0.468 * s, y * 0.5, z + 1.364, 0.086, y, 0.085);

        rod(
            metal,
            red,
            [x + w * 0.489 * s, y - 0.165, z + 1.429],
            [x + w * 0.489 * s, -0.165, z + 1.43 + run],
            0.141,
            0.089,
        );

        for (const u of [0.432, 0.889]) {
            builder.line(
                metal,
                red,
                [
                    [x + w * 0.493 * s, y + u, z + 0.132],
                    [x + w * 0.493 * s, y + u, z + 1.431],
                    [x + w * 0.493 * s, u, z + 1.43 + run],
                ],
                0.044,
                0.044,
                6,
            );
        }

        for (let i = 0; i <= n; i += 2) {
            box(
                metal,
                red,
                x + w * 0.493 * s,
                y - i * rise + 0.394,
                z + 1.431 + i * step,
                0.052,
                0.99,
                0.049,
            );
        }
    }

    for (let i = 0; i < n; i++) {
        box(
            metal,
            0xb3_73_5f,
            x,
            y - rise * (i + 1) - 0.047,
            z + 1.43 + (i + 0.5) * step,
            w,
            0.089,
            step,
        );
    }
};

const littleGable = (builder, x, w, base, rows, door) => {
    const {box, metal, matte} = builder;
    const half = w * 0.512;

    for (let i = 0; i < rows; i++) {
        const yy = base + i * 3.472;
        const lo = yy + 2.886;

        if (i === 1 && door) {
            box(metal, red, x, yy + 1.124, 0.244, w - 0.128, 2.421, 0.163);
            box(metal, 0x85_35_2c, x, yy + 1.187, 0.354, 1.156, 2.333, 0.126);
            box(metal, pale, x + 0.411, yy + 1.092, 0.471, 0.154, 0.062, 0.157);
            slopeStair(builder, x, 0.271, yy, 1.566);
        } else {
            buildOfficeLights(builder, x, 0.089, 2, yy + 0.951, (w - 0.187) * 0.5, 1.692, white);
            box(metal, red, x, yy + 0.947, 0.282, w + 0.123, 0.192, 0.364);
        }

        const a = [x - half, lo, 0.467],
            b = [x, lo + 0.703, 0.467],
            c = [x + half, lo, 0.467];

        builder.skin(matte, red, [
            [
                [a[0], lo - 0.236, 0.467],
                [x, lo - 0.236, 0.467],
                [c[0], lo - 0.236, 0.467],
            ],
            [a, b, c],
        ]);

        builder.line(metal, 0x86_49_39, [a, b, c], 0.094, 0.149);

        for (const s of both) {
            box(metal, red, x + s * (half - 0.042), yy + 1.784, 0.271, 0.093, 2.385, 0.493);
        }
    }
};

export const buildKosmonavtov10ADaycare = (builder, building) => {
    const {box, metal, matte, pose} = builder;
    const top = 7.832;

    buildArcadeShell(builder, corners(building, builder.f), top, cream, (i, w) => {
        const blank = w < 5.473;

        buildElevation(builder, {
            w,
            z: 0.042,
            base: 0.443,
            h: 3.568,
            n: Math.max(1, Math.round(w / 3.991)),
            rows: 2,
            width: 0,
            tile: wallFinish.whiteBrick,
            color: 0xdf_d5_c2,
            seed: building.seed + i,
        });

        box(matte, 0xa9_5a_53, 0, 0.142, 0.028, w + 0.047, 0.908, 0.146);
        box(metal, iron, 0, top - 0.099, 0.038, w + 0.117, 0.144, 0.364);

        if (blank) {
            return;
        }

        const n = Math.max(Math.floor(w / 4.147), 2),
            step = w / n;

        for (let j = 0; j < n; j++) {
            const x = step * (j + 0.5 - n * 0.5);
            const entrance = i === 6 || i === 17 || i === 11;

            if (entrance && j === Math.floor(n * 0.5)) {
                buildShowcaseBay(builder, x, 0.214, 2.466, 0.638, 6, 2, 0, red, 2.444, 2);
                buildStoop(builder, x, 0.169, 3.18, 0.652, 5, 0.159, 1.151, true);
                box(metal, 0x94_42_34, x, 3.32, 0.904, 3.353, 0.197, 1.829);

                if (i !== 6) {
                    buildOfficeLights(builder, x, 0.082, 2, 4.891, 1.072, 1.621, white);
                }

                if (i === 17) {
                    addAddressPlate(builder, 'Космонавтов', '10А', x + 2.26, 2.116, 0.202);
                }

                continue;
            }

            if (w > 9 && (j % 3 === 1 || j === 0)) {
                littleGable(
                    builder,
                    x,
                    2.291,
                    0.314,
                    2,
                    (i === 17 && j === 1) || (i === 5 && j === 0),
                );
            } else {
                for (let k = 0; k < 2; k++) {
                    buildOfficeLights(builder, x, 0.075, 2, 1.25 + k * 3.472, 1.034, 1.661, white);
                }
            }
        }

        if (w > 8.351) {
            buildRainPipe(builder, -w * 0.5 + 0.289, top, 0.237);
        }
    });

    for (const [x, z] of [
        [-27.748, -15.166],
        [-3.344, -15.643],
        [3.247, 13.305],
        [28.114, 13.479],
    ]) {
        pose(x, 0, z, 0, () => buildRooftopEquipment(builder, 12.137, 22.341, top, 1));
    }
};

export const buildKosmonavtov10AYard = builder => {
    const {pose, ground} = builder;
    builder.level(341);

    for (const [x, z, a, c] of [
        [-43.278, -28.931, -0.063, 0x6d_a3_96],
        [-40.811, 24.301, -1.472, 0xb5_72_54],
        [37.367, -24.39, -0.017, 0x55_77_a2],
        [54.145, 9.524, 1.684, 0xbd_6e_64],
        [12.417, -27.267, 0.101, 0xb8_92_3d],
    ]) {
        pose(x, ground(x, z), z, a, () => buildPreschoolPlayShelter(builder, c));
    }

    builder.level(238);

    for (const [x, z, k] of [
        [-31.732, 7.138, 2],
        [-39.894, 11.114, 0],
        [-13.663, 32.484, 1],
        [38.337, -5.093, 1],
        [9.071, -20.221, 0],
        [0.399, -44.487, 1],
        [21.742, -35.433, 2],
    ]) {
        pose(x, ground(x, z), z, x * 0.1, () =>
            k === 2 ? buildPlaygroundArbour(builder) : buildSpringRider(builder, 0.164, k),
        );
    }

    builder.level();
};

export const buildDekabristovKitchen = (builder, building) => {
    const top = building.id === 5177 ? 3.907 : 3.767;

    buildArcadeShell(builder, corners(building, builder.f), top, cream, (i, w) => {
        if (i % 2 === 1) {
            buildCladding(builder, 0, 0.016, w, 0.011, top - 0.271, 0xce_c4_af);
            buildCargoDoor(builder, 0, 0.143, 3.356, 0.126, 2.672, 0x80_4d_3f, false);
        } else {
            buildElevation(builder, {
                w,
                z: 0.051,
                base: 0.355,
                h: top - 0.518,
                n: 4,
                width: 1.083,
                height: 0.897,
                color: cream,
                tile: wallFinish.whiteBrick,
                seed: 1.462 * i,
            });
        }
    });
};
