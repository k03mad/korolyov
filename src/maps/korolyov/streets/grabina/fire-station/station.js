import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildBoxVan} from '../../../../../traffic/vehicles/delivery-van.js';

import {deliveryBay} from './forecourt-plan.js';
import {buildStationEntry, buildTurnout, sash, scarlet, chalk, cobalt} from './turnout.js';

const cap = 0x65_69_6a;
const base = 0x41_45_4b;
const {PI} = Math;

// white fascia with a narrow shadow line under the rolled top edge
const cornice = (builder, y, width, h = 0.727) => {
    const {box, metal, matte} = builder;
    box(matte, 0xe7_e5_df, 0, y, 0.105, width + 0.195, h, 0.253);
    box(metal, 0xb6_b9_b9, 0, y - h * 0.5, 0.108, width + 0.262, 0.079, 0.321);
    box(matte, chalk, 0, y + h * 0.429, 0.133, width + 0.318, 0.123, 0.383);
    box(metal, cap, 0, y + h * 0.5 + 0.058, 0.139, width + 0.416, 0.07, 0.421);
};

const wall = (builder, w, top, face, belt = true) => {
    buildElevation(builder, {
        w,
        z: 0.018,
        base: 0.486,
        h: top - 0.486,
        width: 0,
        color: scarlet,
        tile: wallFinish.whiteBrick,
    });

    builder.box(builder.concrete, base, 0, -0.116, 0.019, w + 0.023, 1.228, 0.102);

    if (belt) {
        cornice(builder, 4.729, w, 0.941);
    }

    cornice(builder, top - 0.367, w);
    face?.(builder);
};

const mass = (builder, left, back, right, front, top) => {
    const w = right - left;
    const d = front - back;
    const x = (left + right) * 0.5;
    const z = (front + back) * 0.5;
    builder.box(builder.matte, scarlet, x, (top - 1.11) * 0.5, z, w, top + 1.11, d);
    builder.box(builder.metal, cap, x, top + 0.036, z, w + 0.2, 0.128, d + 0.19);
};

const detailTower = (builder, x) => {
    sash(builder, 0, 1.975, 2.218, 2.286);
    const {box, matte, metal} = builder;
    box(matte, chalk, 0, 6.239, 0.328, 2.607, 4.161, 0.222);
    box(matte, scarlet, 0, 6.119, 0.46, 1.187, 3.349, 0.111);
    box(matte, 0xe4_e1_d7, 0, 8.35, 0.352, 2.816, 0.153, 0.346);
    box(matte, chalk, 0, 8.477, 0.366, 2.942, 0.123, 0.432);
    box(metal, 0x81_81_7c, 0, 8.582, 0.369, 3.015, 0.071, 0.478);
    builder.level(158);
    box(metal, 0x80_31_2f, 0, 6.903, 0.577, 0.069, 0.874, 0.094);
    box(builder.lamp, builder.light(0xff_f1_dc), 0, 7.393, 0.634, 0.254, 0.187, 0.178);
    const corner = Math.sign(x) * 2.831;
    box(metal, 0xb1_27_34, corner, 2.269, 0.106, 0.108, 4.235, 0.143);
    builder.level();
};

const buildWestWing = builder => {
    const {box, metal} = builder;

    builder.pose(14.85, 0, -6.378, -PI / 2, () => {
        wall(builder, 12.756, 10.363);

        for (let i = 0; i < 3; i++) {
            const x = -4.231 + i * 3.335;
            sash(builder, x, 6.483, 2.281, 2.159);
            box(builder.matte, chalk, x, 8.741, 0.074, 0.557, 0.59, 0.133);
            box(builder.matte, cap, x, 8.741, 0.166, 0.386, 0.421, 0.084);

            for (const s of [-1, 1]) {
                const u = x + s * 0.721;
                sash(builder, u, 1.793, 1.032, 2.189, 2, i !== 1 && !(i === 2 && s < 0));

                if (i !== 1) {
                    continue;
                }

                builder.level(127);

                for (let j = 0; j < 5; j++) {
                    box(
                        metal,
                        0xb2_b3_b1,
                        u - 0.408 + j * 0.204,
                        1.787,
                        0.385,
                        0.026,
                        2.149,
                        0.035,
                    );
                }

                builder.level();
            }
        }

        const u = 4.651;
        box(metal, base, u, 1.299, 0.133, 1.279, 2.411, 0.223);
        box(metal, 0x28_2e_35, u, 2.817, 0.733, 2.145, 0.152, 1.618, 0, 0.191);
        box(metal, cap, u, 2.688, 1.472, 2.166, 0.177, 0.105);

        for (let i = 0; i < 3; i++) {
            box(
                builder.concrete,
                base,
                u,
                0.106 - i * 0.068,
                0.197 + 0.347 * i,
                1.446,
                0.439 - i * 0.125,
                0.359,
            );
        }
    });

    builder.pose(15.393, 0, -15.192, -PI / 2, () => {
        wall(builder, 4.872, 10.574);
        sash(builder, 0, 7.021, 1.021, 3.64, 1);
        box(metal, chalk, 0, 6.381, 0.308, 1.074, 0.075, 0.078);
    });

    builder.pose(14.81, 0, -19.646, -PI / 2, () => wall(builder, 4.035, 5.206, null, false));

    builder.pose(11.06, 0, -21.663, PI, () => {
        wall(builder, 7.5, 5.206, null, false);

        for (const x of [-1.815, 1.813]) {
            box(metal, 0x8c_27_2f, x, 1.885, 0.055, 3.205, 3.621, 0.083);
            box(metal, cap, x, 3.741, 0.102, 3.289, 0.113, 0.182);
        }
    });

    builder.pose(0.767, 0, -17.393, PI, () => {
        wall(builder, 13.159, 9.978);

        for (const x of [-4.689, -1.563, 1.563, 4.689]) {
            sash(builder, x, 6.527, 1.902, 2.089);
            sash(builder, x, 1.978, 1.899, 2.077);
        }
    });
};

const buildEastWing = builder => {
    // the long return faces the service lane, with the old brick lookout at the far end
    builder.pose(-14.864, 0, -15.114, PI / 2, () => {
        wall(builder, 30.228, 10.363);

        for (const x of [-12.953, -10.097, -7.244, -0.015, 3.713, 7.455, 11.233]) {
            sash(builder, x, 6.472, 1.576, 2.145);
            sash(builder, x, 1.902, 1.498, 2.059);
            builder.box(builder.matte, chalk, x, 8.673, 0.094, 0.461, 0.487, 0.186);
        }

        builder.box(builder.matte, scarlet, -3.701, 7.632, 0.299, 4.981, 5.356, 0.671);

        builder.pose(-3.701, 0, 0.645, 0, () => {
            cornice(builder, 10.105, 4.982);
            cornice(builder, 4.727, 4.982, 0.941);
            sash(builder, 0, 7.011, 1.08, 3.425, 1);
        });
    });

    builder.pose(-5.744, 0, -21.783, -PI / 2, () => {
        wall(builder, 8.78, 10.363);

        for (const x of [-2.923, 0, 2.923]) {
            sash(builder, x, 6.413, 1.66, 2.023);
            sash(builder, x, 1.91, 1.659, 2.021);
        }
    });

    const {box, metal, matte} = builder;
    mass(builder, -14.873, -36.576, -5.745, -30.228, 10.067);
    mass(builder, -11.536, -37.869, -4.213, -26.173, 5.127);
    box(matte, 0x94_75_61, -10.65, 7.687, -33.411, 8.569, 5.925, 6.419);
    box(metal, base, -10.65, 10.669, -33.411, 8.977, 0.212, 6.896);
    box(matte, 0xcd_91_68, -11.747, 11.925, -33.787, 5.691, 2.711, 5.331);
    box(metal, base, -11.747, 13.374, -33.787, 6.101, 0.22, 5.757);

    builder.pose(-10.65, 0, -36.63, PI, () => {
        buildElevation(builder, {
            w: 8.569,
            z: 0.021,
            base: 4.759,
            h: 5.826,
            width: 0,
            color: 0xbb_9d_86,
            tile: wallFinish.silicate,
        });

        for (const x of [-2.559, 0, 2.559]) {
            sash(builder, x, 7.295, 1.258, 2.452, 2);
        }
    });

    for (const z of [-32.101, -34.902]) {
        box(matte, 0x3e_36_31, -14.97, 7.207, z, 0.083, 2.564, 1.447);
        box(builder.glass, 0x61_65_69, -15.018, 7.201, z, 0.034, 2.389, 1.271);
    }

    builder.pose(-7.875, 0, -37.869, PI, () => wall(builder, 7.323, 5.127, null, false));

    builder.pose(-4.213, 0, -32.021, -PI / 2, () => {
        wall(builder, 11.696, 5.127, null, false);

        for (const x of [-3.483, 0, 3.483]) {
            box(metal, 0x92_23_36, x, 1.927, 0.176, 3.174, 3.755, 0.182);
        }
    });
};

const buildWatchHouse = builder => {
    builder.pose(-13.741, 0, 2.688, 0, () => {
        const {box, matte, metal} = builder;
        box(matte, scarlet, 0, 1.206, 0, 3.447, 3.025, 2.831);
        box(metal, cap, 0, 2.834, 0, 3.793, 0.235, 3.157);

        for (const [x, z, a] of [
            [0, 1.417, 0],
            [1.726, 0, -PI * 0.5],
        ]) {
            builder.pose(x, 0, z, a, () => sash(builder, 0, 1.595, 1.385, 1.289, 2));
        }
    });

    const y = builder.ground(-10.84, 4.092);

    for (const x of [-12.023, -10.84, -9.658]) {
        builder.box(builder.metal, cobalt, x, y + 1.024, 4.092, 0.133, 2.223, 0.156);
    }

    builder.box(builder.metal, cobalt, -10.84, y + 0.365, 4.092, 2.408, 0.819, 0.119);
    builder.box(builder.metal, cobalt, -10.84, y + 1.928, 4.092, 2.408, 0.081, 0.113);

    for (let i = 0; i < 14; i++) {
        builder.box(
            builder.metal,
            cobalt,
            -11.914 + i * 0.165,
            y + 1.342,
            4.092,
            0.031,
            1.163,
            0.041,
        );
    }
};

const buildDeliveryVan = builder => {
    const [x, z, a] = deliveryBay;
    const height = v => builder.ground(x - Math.sin(a) * v, z + Math.cos(a) * v) - 0.024;
    const slope = Math.atan2(height(-1.462) - height(1.786), 3.248);

    builder.pose(
        x,
        height(0),
        z,
        a,
        () => {
            buildBoxVan(builder, 0x24_41_72);

            for (const s of [-1, 1]) {
                const graphic = builder.graphic(`postal-blue-${s}`, 512, 273, (ctx, w, h) => {
                    ctx.fillStyle = '#153979';
                    ctx.fillRect(0, 0, w, h);
                    ctx.fillStyle = '#eff4f4';
                    ctx.textAlign = 'center';
                    ctx.font = 'bold 34px Arial';
                    ctx.fillText('ПОЧТА РОССИИ', w * 0.5, 91);

                    for (const [ink, y] of [
                        ['#f4f4f2', 188],
                        ['#c53236', 216],
                    ]) {
                        ctx.strokeStyle = ink;
                        ctx.lineWidth = 19;
                        ctx.beginPath();
                        ctx.moveTo(s > 0 ? 0 : w, y);
                        ctx.lineTo(w * 0.5 + w * s * 0.214, y);
                        ctx.lineTo(s > 0 ? w : 0, y - 131);
                        ctx.stroke();
                    }
                });

                builder.panel(
                    graphic,
                    0xff_ff_ff,
                    s * 1.082,
                    1.92,
                    -0.916,
                    3.856,
                    2.054,
                    -PI * 0.5 * s,
                );
            }
        },
        1,
        slope,
    );
};

export const buildFireStation = builder => {
    mass(builder, -14.85, -17.393, 14.85, -1.624, 9.978);

    for (const s of [-1, 1]) {
        const x = s * 11.761;
        mass(builder, x - 3.089, -12.756, x + 3.089, 0, 10.363);
        builder.pose(x, 0, 0, 0, () => wall(builder, 6.178, 10.363, () => detailTower(builder, x)));
        builder.pose(8.673 * s, 0, -0.812, (PI / 2) * s, () => wall(builder, 1.624, 10.363));
    }

    mass(builder, 7.31, -21.663, 14.81, -17.391, 5.206);
    mass(builder, 7.31, -17.628, 15.393, -12.756, 10.574);
    mass(builder, -14.88, -30.228, -5.744, -12.756, 10.363);
    builder.pose(0, 0, -1.624, 0, () => wall(builder, 17.346, 9.978, null, false));
    buildTurnout(builder);
    buildStationEntry(builder);
    buildWestWing(builder);
    buildEastWing(builder);
    buildWatchHouse(builder);
    builder.level(335);
    buildDeliveryVan(builder);
    builder.level();
};
