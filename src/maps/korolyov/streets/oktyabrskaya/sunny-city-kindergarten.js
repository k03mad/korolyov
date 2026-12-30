import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {buildCampusFlag} from '../../buildings/facades/campus.js';
import {tracedWalls, rampFlight} from '../../buildings/facades/civic-facades.js';

import {
    sunnyCityKindergartenSheds,
    sunnyCityPlayEquipment,
} from './sunny-city-kindergarten-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const yellow = 0xf5_df_31;
const honey = 0xd4_9d_48;
const cream = 0xef_e9_d7;
const milk = 0xe6_e5_db;
const steel = 0xa9_a8_a2;
const cherry = 0xba_21_61;
const jade = 0x06_96_55;
const ash = 0x55_44_41;
const grey = 0x6a_68_62;
const azure = 0x25_75_b5;
const red = 0xc3_49_2e;
const moss = 0x38_74_44;
const sky = 0x36_50_5a;
const hues = [honey, yellow, cherry, jade, cream];
const top = 8.762;

const lights = (builder, w, i) => {
    const {box, metal} = builder;
    const n = Math.max(Math.round(w / 2.614), 2);
    const south = i === 1 || i === 3;
    const front = i === 1 || i === 0;

    buildElevation(builder, {
        w,
        n,
        x: 0,
        z: 0.067,
        base: 0.668,
        h: 7.928,
        width: 0,
        tile: wallFinish.squares,
        color: front ? 0xee_d9_a2 : cream,
    });

    box(builder.concrete, ash, 0, -0.038, 0.052, w + 0.032, 1.411, 0.199);
    box(metal, milk, 0, 8.618, 0.081, w + 0.193, 0.162, 0.369);
    box(metal, yellow, 0, 8.228, 0.134, w + 0.057, 0.577, 0.157);
    const width = w / n;

    for (let k = 0; k < n; k++) {
        const u = (k + 0.5 - n * 0.5) * width;

        if (i === 2 && k < 2) {
            continue;
        }

        for (let j = 0; j < 2; j++) {
            const y = 2.756 + j * 3.409;
            let color;

            if (south && i === 3) {
                color = j ? cream : 0xe8_c2_92;
            } else {
                color = cream;
            }

            const large = i === 4 || i === 5;
            box(builder.matte, color, u, y - 0.113, 0.114, width - 0.018, 3.396, 0.12);
            const WW = width * (large ? 0.631 : 0.43);
            box(metal, milk, u, y, 0.241, WW + 0.194, 2.403, 0.155);
            box(builder.glass, sky, u, y, 0.318, WW, 2.219, 0.059);
            box(metal, milk, u, y + 0.539, 0.361, WW, 0.076, 0.057);

            if (large) {
                box(metal, milk, u, y, 0.371, 0.076, 2.274, 0.053);
            }

            box(metal, milk, u, y - 1.189, 0.346, WW + 0.222, 0.073, 0.291);
        }

        const offset = u + width * 0.497;

        if (k < n - 1 && w > 7) {
            for (let j = 0; j < 6; j++) {
                let color;

                if (front) {
                    color = hues[(i * 2 + (k % 2 ? j : 0) + k) % 5];
                } else if (i === 5 && (k + j) % 4 === 1) {
                    color = hues[(i + k + j) % 4];
                } else {
                    color = j < 3 ? 0xea_c8_8e : 0xf1_df_bc;
                }

                box(
                    builder.matte,
                    color,
                    offset,
                    1.571 + 1.141 * j,
                    0.217,
                    width * 0.422,
                    1.116,
                    0.073,
                );
            }
        }
    }

    builder.level(211);

    for (let loopIndex = 0; loopIndex < 7; loopIndex++) {
        box(metal, 0xb7_aa_86, 0, 1.007 + loopIndex * 1.14, 0.186, w, 0.017, 0.041);
    }

    builder.level();
};

const barred = (builder, a, b, height, z) => {
    const {metal, box} = builder;
    const n = Math.ceil((b - a) / 0.124);

    for (const h of [height + 0.166, height + 1.123]) {
        box(metal, steel, (a + b) * 0.5, h, z, b - a, 0.055, 0.038);
    }

    builder.level(214);

    for (let i = 0; i <= n; i++) {
        box(metal, steel, a + (i * (b - a)) / n, height + 0.635, z, 0.024, 1.052, 0.024);
    }

    builder.level();
};

// open landings on either side of the pastel wing, with real sight lines through the arches
const stair = (builder, x, z, a = PI) => {
    const {box, metal, matte} = builder;

    builder.pose(x, 0, z, a, () => {
        const depth = 4.332;

        for (const s of sides) {
            const u = s * 1.992;

            for (const v of [-1.826, 1.826]) {
                box(matte, yellow, u, 4.291, v, 1.124, 8.896, 0.795);
                box(builder.concrete, ash, u, 0.141, v, 1.132, 0.651, 0.823);

                for (let i = 1; i < 7; i++) {
                    box(
                        matte,
                        0xd1_b1_35,
                        u,
                        1.217 * i,
                        v + Math.sign(v) * 0.397,
                        1.124,
                        0.016,
                        0.025,
                    );
                }
            }

            box(matte, yellow, s * 2.311, 7.594, 0, 0.448, 2.24, depth + 0.082);
            box(matte, yellow, s * 2.321, 3.876, 0, 0.454, 1.238, depth + 0.087);
        }

        box(matte, yellow, 0, 8.289, 0, 5.104, 1.192, 4.533);
        box(metal, milk, 0, 8.911, 0, 5.327, 0.146, 4.713);

        for (const s of sides) {
            builder.pose(0, 0, s * 2.261, s < 0 ? PI : 0, () => {
                box(matte, yellow, 0, 7.982, -0.048, 5.112, 0.872, 0.268);

                const curve = Array.from({length: 17}, (_, j) => {
                    const innerAngle = (j * PI) / 16;

                    return [
                        -1.188 * Math.cos(innerAngle),
                        6.188 + 1.328 * Math.sin(innerAngle),
                        0.118,
                    ];
                });

                builder.skin(matte, yellow, [curve, curve.map(([u]) => [u, 7.788, 0.118])], true);

                for (const t of sides) {
                    box(matte, yellow, 1.438 * t, 6.957, -0.081, 0.524, 1.592, 0.329);
                }

                arch(builder, 0, 6.189, 0.12, 1.181, 0.369, {
                    fill: 0,
                    width: 0.456,
                    rise: 1.324,
                    rim: yellow,
                    top: 0,
                    underside: honey,
                });

                for (const t of sides) {
                    box(matte, yellow, 1.373 * t, 6.049, -0.041, 0.404, 0.955, 0.343);
                }

                box(matte, yellow, 0, 5.381, 0, 3.193, 0.897, 0.333);
                box(matte, yellow, 0, 3.212, 0, 3.011, 0.527, 0.29);
                barred(builder, -1.546, 1.546, 3.434, 0.029);
            });
        }

        box(matte, honey, 0, 3.394, 0, 5.006, 0.232, 4.139);
        box(matte, cream, 0, 1.719, -1.396, 4.384, 0.217, 1.282);

        for (const s of sides) {
            for (let i = 0; i < 10; i++) {
                const dz = 1.054 - i * 0.225;

                box(
                    metal,
                    grey,
                    s * 0.763,
                    (s < 0 ? 0.159 : 3.37) - s * 0.169 * i,
                    dz,
                    1.426,
                    0.176,
                    0.261,
                );
            }

            builder.rod(
                metal,
                steel,
                [s * 0.157, s < 0 ? 1.172 : 4.418, 1.049],
                [s * 0.157, s < 0 ? 2.708 : 2.912, -1.187],
                0.067,
            );
        }

        builder.level(177);
        box(builder.lamp, builder.light(0xff_e6_be), 0, 3.203, 0.149, 0.529, 0.042, 0.217);
        box(builder.lamp, builder.light(0xff_e8_be), 0, 7.664, 0.073, 0.463, 0.049, 0.189);
        builder.level();
    });
};

const front = builder => {
    const {box, metal} = builder;

    builder.pose(10.169, 0, -1.589, PI, () => {
        const half = 7.788;
        box(builder.matte, yellow, 0, 7.78, 1.548, 2 * half, 0.859, 3.697);
        box(builder.matte, yellow, 0, 4.174, 1.459, 2 * half, 0.417, 3.557);

        for (const x of [-7.533, -3.767, 0, 3.767, 7.533]) {
            box(builder.matte, yellow, x, 4.103, 2.937, 0.546, 8.293, 0.545);
            box(metal, ash, x, 0.368, 2.94, 0.584, 0.998, 0.586);
        }

        barred(builder, -7.593, 7.593, 4.315, 3.023);
        box(builder.matte, honey, -1.952, 1.97, 0.336, 4.082, 4.077, 0.206);

        buildShopBay(builder, -1.945, 0.514, 3.205, 0.717, 2.796, {
            n: 4,
            sill: 0.032,
            transom: 2.29,
            id: 6,
            door: 1,
            leaves: 2,
            frame: milk,
        });

        box(builder.concrete, grey, -1.961, 0.318, 2.196, 3.771, 0.826, 3.359);

        for (let j = 0; j < 5; j++) {
            box(
                builder.concrete,
                grey,
                -1.964,
                0.616 - 0.143 * j,
                4.001 + 0.331 * j,
                3.79,
                0.215,
                0.381,
            );
        }

        rampFlight(builder, -0.19, 0.737, 2.167, 7.437, 0.718, 1.432, -PI * 0.5);
        box(metal, cherry, -4.615, 2.614, 3.239, 1.46, 1.081, 0.105);
        builder.panel(builder.letters('СОЛНЕЧНЫЙ'), milk, -4.609, 2.767, 3.311, 1.326, 0.286);
        builder.panel(builder.letters('ГОРОД'), milk, -4.609, 2.478, 3.315, 0.787, 0.218);
        builder.panel(builder.letters('№ 39'), milk, -4.61, 2.232, 3.319, 0.497, 0.176);

        for (const x of [-6.024, 2.11, 5.33]) {
            box(builder.lamp, builder.light(0xff_e8_b3), x, 3.912, 1.847, 0.52, 0.057, 0.301);
        }
    });
};

const pavilion = (builder, x, z, a, n) => {
    const {box, metal, matte} = builder;

    builder.pose(x, builder.ground(x, z), z, a, () => {
        for (const s of sides) {
            for (const u of [-4.396, 0, 4.396]) {
                box(metal, yellow, u, 1.292, s * 1.953, 0.114, 2.689, 0.106);
            }

            box(metal, 0xb5_ca_bc, s * 2.321, 2.818, 0, 4.738, 0.112, 4.819, 0, 0, -s * 0.142);
            box(matte, moss, s * 4.391, 0.668, 0, 0.121, 1.47, 3.92);
        }

        box(matte, moss, 0, 0.728, -1.983, 8.837, 1.427, 0.118);
        box(matte, grey, 0, 0.056, 0, 8.872, 0.237, 4.088);

        for (const s of sides) {
            box(matte, yellow, s * 4.477, 0.829, 0, 0.091, 0.908, 0.904, 0, 0.784);
            box(matte, red, s * 4.53, 0.825, 0, 0.096, 0.685, 0.693, 0, 0.784);
        }

        for (let i = 0; i < 5; i++) {
            const u = 1.616 * (i - 2);
            box(matte, hues[(n + i) % 5], u, 0.534, -1.414, 1.466, 0.221, 0.612);

            for (const s of sides) {
                box(metal, yellow, u + 0.481 * s, 0.298, -1.535, 0.077, 0.62, 0.411);
            }
        }

        builder.level(244);

        for (let i = 0; i < 15; i++) {
            box(metal, yellow, (i - 7) * 0.586, 1.388, -1.941, 0.038, 2.348, 0.038);
        }

        builder.level();
    });
};

const toy = (builder, u, v, i) => {
    const {box, metal} = builder;

    builder.pose(u, builder.ground(u, v), v, 0.291 * i, () => {
        for (const s of sides) {
            for (const z of [-0.815, 0.815]) {
                box(metal, yellow, 0.796 * s, 0.732, z, 0.117, 1.525, 0.107);
            }

            box(builder.matte, i % 2 ? red : azure, 0.785 * s, 0.448, 0, 0.105, 1.015, 1.706);

            box(
                metal,
                (i + 1) % 3 ? red : azure,
                0.482 * s,
                1.688,
                0,
                1.18,
                0.088,
                2.115,
                0,
                0,
                -s * 0.532,
            );

            box(builder.matte, yellow, 0.632 * s, 0.474, 0.801, 0.326, 0.872, 0.082);
        }

        box(builder.matte, red, 0, 1.301, -0.79, 1.606, 0.256, 0.068);
        box(builder.matte, red, 0, 0.272, -0.79, 1.641, 0.539, 0.061);
        box(metal, honey, 0, 0.135, 0, 1.652, 0.192, 1.746);
    });
};

export const buildSunnyCityKindergarten = (builder, building) => {
    tracedWalls(builder, building, top, cream, (i, w) => lights(builder, w, i));
    stair(builder, -35.439, -9.104);
    stair(builder, -13.212, -3.912);
    stair(builder, 27.761, -3.985);
    front(builder);

    for (const x of [-26.349, -6.564, 20.387]) {
        builder.box(builder.matte, 0xc0_ad_9a, x, 9.184, 5.875, 3.277, 1.233, 2.874);
        builder.box(builder.metal, grey, x, 9.855, 5.875, 3.448, 0.153, 3.088);
    }

    buildCampusFlag(builder, -25.937, -16.544, 0, 7.638);

    for (const [j, g] of sunnyCityKindergartenSheds.entries()) {
        pavilion(builder, ...g, j);
    }

    for (const [i, t] of sunnyCityPlayEquipment.entries()) {
        toy(builder, ...t, i);
    }
};
