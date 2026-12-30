import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {arch, gabled} from '../../../../city/architecture/vaulted-porch.js';
import {parkedResponse} from '../../../../traffic/emergency/responders.js';

const rose = 0xf4_9e_ad;
const brick = 0xb4_4f_56;
const white = 0xf2_ee_e6;
const blue = 0x18_44_8f;
const cobalt = 0x13_2e_59;
const lead = 0x62_5e_57;
const steel = 0x77_7e_81;
const brass = 0xc0_a0_52;
const green = 0x23_59_40;
const wine = 0x83_3e_45;

const {PI} = Math,
    sides = [-1, 1];

const top = 0x9c_a1_a5;
const bays = [-2.712, 2.139, 7.165, 12.113];

const masonry = (builder, x, z, w, base, h, ink = rose) => {
    buildElevation(builder, {
        w,
        x,
        z,
        base,
        h,
        width: 0,
        n: 1,
        rows: 1,
        color: ink,
        tile: wallFinish.whiteBrick,
    });
};

const sash = (builder, x, z, y, w, h, tall = false) => {
    const {box, metal, matte} = builder;
    box(matte, 0x52_3d_3a, x, y, z, w + 0.117, h + 0.13, 0.118);
    box(builder.glass, 0x8b_9b_9e, x, y, z + 0.065, w, h, 0.027);
    const tint = tall ? 0xc1_bc_b2 : white;

    for (const s of [-1, 0, 1]) {
        box(metal, tint, x + s * w * 0.5, y, z + 0.122, s === 0 ? 0.049 : 0.058, h + 0.027, 0.09);
    }

    for (const s of [-1, 1]) {
        box(metal, tint, x, y + s * h * 0.5, z + 0.121, w + 0.059, 0.071, 0.091);
    }

    box(matte, white, x, y - h * 0.5 - 0.087, z + 0.169, w + 0.236, 0.112, 0.354);

    if (tall) {
        for (let i = 1; i <= 5; i++) {
            box(metal, tint, x, y + (i / 6 - 0.5) * h, z + 0.114, w, 0.027, 0.067);
        }

        return;
    }

    box(metal, tint, x, y + h * 0.181, z + 0.117, w, 0.071, 0.088);
    box(metal, tint, x - w * 0.25, y + 0.037, z + 0.121, w * 0.5, 0.047, 0.096);

    for (const s of sides) {
        box(matte, white, x + s * w * 0.383, y - h * 0.5 - 0.228, z + 0.166, 0.137, 0.157, 0.165);
    }
};

const leaf = (builder, x, z, w, round) => {
    const {box, matte, metal} = builder;
    const sill = 1.895;

    for (const s of sides) {
        const u = x + w * 0.25 * s;
        box(metal, blue, u, sill * 0.5, z, w * 0.5 - 0.019, sill, 0.149);
        box(metal, cobalt, u, 0.052, z + 0.086, w * 0.5, 0.106, 0.066);
        box(metal, cobalt, x + s * (w * 0.5 - 0.054), sill * 0.5, z + 0.061, 0.105, sill, 0.074);
        builder.level(130);

        for (let j = 1; j <= 6; j++) {
            box(matte, 0x17_3b_7a, u + ((j - 3.5) * w) / 15, 0.911, z + 0.079, 0.011, 1.623, 0.018);
        }

        builder.level();
        box(matte, 0xd1_d7_de, x + s * w * 0.235, 1.37, z + 0.09, 0.141, 0.161, 0.026, 0, 0, 0.785);

        for (const y of [0.601, 1.617]) {
            box(metal, lead, x + s * w * 0.479, y, z + 0.112, 0.233, 0.083, 0.073);
        }

        builder.rod(
            metal,
            steel,
            [x + s * 0.131, 0.873, z + 0.167],
            [x + s * 0.131, 1.179, z + 0.167],
            0.034,
            0.037,
        );
    }

    if (round) {
        arch(builder, x, sill, z + 0.112, w * 0.5, 0.036, {
            rise: 1.817,
            fill: 0x3e_5b_72,
            rim: blue,
            width: 0.119,
            top: 0,
        });
    } else {
        box(builder.glass, 0x75_94_9c, x, 2.838, z + 0.087, w, 1.902, 0.074);
        box(metal, blue, x, 3.737, z + 0.121, w, 0.137, 0.098);
    }

    for (const j of [-2, -1, 0, 1, 2]) {
        const h = round ? 0.064 + 1.769 * Math.sqrt(1 - j * j * 0.238) : 1.865;
        box(metal, blue, x + j * w * 0.242, sill + h * 0.5, z + 0.152, 0.119, h, 0.093);
    }

    box(metal, cobalt, x, sill, z + 0.148, w, 0.117, 0.086);
    box(metal, cobalt, x, 0.964, z + 0.091, 0.055, 1.86, 0.079);
};

const turnout = builder => {
    const {box, metal, matte} = builder;

    for (const [i, x] of bays.entries()) {
        const arc = i === 1 || i === 2;
        const width = arc ? 3.186 : 3.734;

        if (arc) {
            arch(builder, x, 1.902, 6.569, width * 0.5 + 0.09, 0.318, {
                rise: 1.921,
                fill: 0,
                rim: white,
                width: 0.298,
                top: 0,
            });
        } else {
            box(matte, white, x, 3.959, 6.418, width + 0.442, 0.294, 0.31);
            box(matte, white, x, 4.099, 6.516, 0.532, 0.179, 0.256);
        }

        const lintel = arc ? 3.959 : 4.176;
        box(matte, white, x, lintel, 6.554, 0.412, 0.303, 0.157);

        for (const s of sides) {
            const h = arc ? 1.005 : 1.959;

            box(
                matte,
                white,
                x + s * (width * 0.5 + 0.216),
                h - 0.058,
                6.416,
                0.298,
                h * 2 + 0.141,
                0.287,
            );
        }

        if (i === 0) {
            builder.pose(x, 0.053, 1.315, PI, () => parkedResponse(builder, true));

            for (const s of sides) {
                builder.pose(x + s * 1.954, 0, 6.431, -s * 0.087, () => {
                    box(metal, blue, 0, 1.861, 0.922, 0.138, 3.79, 1.861);
                    box(builder.glass, 0x5b_70_83, 0, 2.787, 0.949, 0.161, 1.626, 1.696);
                });
            }
        } else {
            leaf(builder, x, 6.366, width, arc);
        }
    }

    for (const x of [-0.203, 4.636, 9.697]) {
        box(matte, 0x48_2e_32, x, 1.621, 6.386, 0.622, 3.274, 0.179);
        box(builder.glass, 0x6a_84_8e, x, 1.642, 6.486, 0.395, 2.721, 0.039);
        box(matte, white, x, 3.073, 6.529, 0.846, 0.301, 0.277);
        box(matte, white, x, 3.184, 6.533, 0.332, 0.259, 0.287);

        for (const s of sides) {
            box(matte, white, x + s * 0.23, 1.479, 6.534, 0.081, 2.936, 0.117);
        }

        box(metal, 0xb7_bd_ba, x, 1.714, 6.545, 0.447, 0.072, 0.126);
    }

    box(builder.concrete, 0x6b_66_60, bays[0], -0.119, 0.689, 4.224, 0.273, 11.599);
    box(matte, 0x29_2a_2a, bays[0], 2.116, -5.918, 4.101, 4.319, 0.093);

    for (const s of sides) {
        box(matte, 0x44_41_43, bays[0] + s * 1.966, 2.12, 0.147, 0.158, 4.774, 12.267);
    }

    for (const z of [-3.321, 0.35, 4.013]) {
        box(builder.lamp, 0xff_ed_c4, bays[0], 4.24, z, 1.579, 0.089, 0.261);
    }
};

const serviceBadge = builder => {
    const {box, metal, matte, orb} = builder;
    const l = 4.656;

    arch(builder, l, 8.118, 6.593, 1.147, 0.128, {
        rise: 0.724,
        fill: 0x57_49_47,
        rim: white,
        width: 0.144,
        top: 0,
    });

    box(matte, white, l, 8.067, 6.533, 2.782, 0.133, 0.378);

    for (const s of sides) {
        box(metal, brass, l + s * 0.388, 8.817, 6.811, 0.326, 1.044, 0.084, 0, 0, s * 0.412);

        for (let i = 0; i < 4; i++) {
            orb(
                metal,
                brass,
                l + s * (0.373 + i * 0.061),
                8.639 + i * 0.131,
                6.853,
                0.164,
                0.306,
                0.057,
                7,
            );
        }

        orb(metal, brass, l + s * 0.188, 9.298, 6.866, 0.148, 0.154, 0.07, 9);
    }

    box(metal, 0xb7_34_2a, l, 8.787, 6.91, 0.601, 0.609, 0.106, 0, 0, PI * 0.25);

    for (const s of [0, 1]) {
        box(matte, white, l, 8.786, 6.982, 0.154, 0.549, 0.049, 0, 0, PI * (s * 0.5 + 0.25));
    }

    orb(matte, 0x27_41_85, l, 8.784, 7.021, 0.151, 0.156, 0.033, 9);

    const led = builder.graphic(
        'engine-house-led',
        704,
        110,
        (ctx, w, h) => {
            ctx.fillStyle = '#23171c';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#ff5a37';
            ctx.font = '900 47px Arial';
            ctx.fillText('МЧС РОССИИ  •  ПЧ № 20', 28, 73, 650);
            ctx.fillStyle = '#231a214a';

            for (let j = 0; j < w; j += 4) {
                ctx.fillRect(j, 0, 1, h);
            }

            for (let j = 0; j < h; j += 5) {
                ctx.fillRect(0, j, w, 1);
            }
        },
        true,
    );

    box(metal, 0x31_2c_28, l, 4.608, 6.517, 3.868, 0.663, 0.243);
    builder.panel(led, 0xff_ff_ff, l, 4.611, 6.646, 3.802, 0.609);
};

const hall = builder => {
    const {matte, box, metal} = builder;
    box(matte, brick, 6.925, 2.021, 0.024, 15.947, 4.954, 12.448);
    box(matte, brick, -5.172, 2.057, 0.031, 1.087, 4.866, 12.452);
    box(matte, rose, 4.662, 6.222, 0.023, 20.422, 3.779, 12.523);
    masonry(builder, 6.95, 6.291, 15.756, -0.207, 4.654, 0xde_72_7d);
    masonry(builder, 4.66, 6.289, 20.412, 4.321, 3.403);

    for (const y of [0.804, 1.267, 1.732, 2.191]) {
        box(matte, white, 6.932, y, 6.301, 15.917, 0.322, 0.063);
    }

    box(matte, wine, 4.668, 4.392, 6.364, 20.352, 0.068, 0.091);

    for (const x of [-3.622, -1.784, 1.779, 4.655, 7.528, 11.01, 12.947]) {
        sash(builder, x, 6.333, 6.197, 1.154, 1.859);
    }

    box(matte, white, 4.669, 7.593, 6.302, 20.438, 1.083, 0.482);

    for (const s of sides) {
        box(metal, steel, 4.668 + s * 10.057, 3.913, 6.584, 0.124, 7.968, 0.106);
    }

    gabled(builder, 4.67, 8.057, 6.367, 20.588, 12.658, 1.173, white, top, white);
    gabled(builder, 4.67, 8.446, 6.493, 7.46, 12.792, 1.341, white, top, 0xb9_c2_c7, 0.181);
    box(matte, white, 4.67, 7.854, 6.38, 10.36, 1.245, 0.264);

    for (const s of sides) {
        box(metal, top, 4.67 + 4.411 * s, 8.43, 6.541, 1.335, 0.14, 0.541);
    }

    for (const s of sides) {
        const x = 4.672 + s * 5.181;
        builder.rod(metal, steel, [x, 4.396, 6.413], [x + s * 0.3, 4.943, 6.987], 0.043);
        box(metal, lead, x + s * 0.321, 4.941, 6.976, 0.291, 0.097, 0.238);

        box(
            builder.lamp,
            builder.light(0xff_e6_c6, 0.618),
            x + s * 0.321,
            4.901,
            6.976,
            0.252,
            0.031,
            0.176,
        );
    }

    turnout(builder);
    serviceBadge(builder);

    builder.pose(4.684, 0, -6.286, PI, () => {
        buildElevation(builder, {
            w: 20.33,
            n: 8,
            rows: 2,
            base: 0.019,
            h: 3.944,
            width: 1.311,
            height: 1.964,
            kind: wallStyle.classical,
            tile: wallFinish.whiteBrick,
            color: rose,
        });
    });
};

const tower = builder => {
    const {matte, box, metal} = builder;
    const x = 17.038;
    box(matte, rose, x, 5.464, -0.342, 4.832, 12.196, 11.828);
    masonry(builder, x, 5.621, 4.822, -0.417, 11.896);

    for (const s of sides) {
        const u = x + s * 0.823;

        for (const y of [5.509, 9.099]) {
            sash(builder, u, 5.639, y, 0.838, 1.783, true);
        }
    }

    builder.pose(19.49, 0, -0.343, -PI * 0.5, () => {
        buildElevation(builder, {
            w: 11.81,
            n: 4,
            h: 3.65,
            base: 0.074,
            rows: 3,
            width: 0.986,
            height: 1.873,
            tile: wallFinish.whiteBrick,
            color: rose,
        });
    });

    for (const y of [0.79, 1.279, 1.742, 2.217, 2.788]) {
        box(matte, white, x, y, 5.646, 4.912, 0.332, 0.163);
    }

    box(matte, wine, x, 0.091, 5.718, 4.859, 0.677, 0.11);
    sash(builder, x, 5.728, 1.797, 0.911, 1.616);
    box(matte, white, x, 10.628, 5.723, 2.48, 0.158, 0.268);
    box(matte, white, x, 11.427, -0.349, 5.006, 0.488, 12.101);
    box(metal, top, x, 11.706, -0.353, 5.306, 0.167, 12.331);
    addAddressPlate(builder, 'проезд Дзержинского', '4', x + 1.074, 3.564, 5.83);

    for (const s of sides) {
        box(metal, steel, x + s * 2.166, 12.142, -0.348, 0.043, 0.049, 11.447);
        box(metal, steel, x, 12.138, -0.348 + 5.734 * s, 4.36, 0.048, 0.045);
        builder.level(235);

        for (let j = 0; j <= 11; j++) {
            box(metal, steel, x + s * 2.162, 11.983, -6.083 + j * 1.043, 0.037, 0.427, 0.037);
        }

        for (let j = 0; j < 4; j++) {
            box(
                metal,
                steel,
                x + (j - 1.5) * 0.906,
                11.992,
                -0.348 + 5.734 * s,
                0.034,
                0.42,
                0.037,
            );
        }

        builder.level();
    }

    for (const [u, z, h] of [
        [15.992, 1.489, 4.795],
        [17.449, 3.651, 2.819],
    ]) {
        box(metal, lead, u, 11.761 + h * 0.5, z, 0.063, h, 0.061);

        for (const k of [0.44, 0.73]) {
            box(metal, lead, u, 11.761 + h * k, z, 1.379, 0.041, 0.039);
        }
    }

    builder.orb(metal, white, 18.271, 12.599, 3.718, 0.329, 0.32, 0.141, 10, 0.947);
};

const wing = builder => {
    const {box, matte, metal} = builder;
    box(matte, rose, -10.217, 3.788, 0.027, 9.425, 8.591, 20.771);
    masonry(builder, -10.211, 10.453, 9.393, -0.223, 8.183);

    for (const x of [-13.226, -7.111]) {
        box(builder.matte, 0xce_71_79, x, 4.118, 10.492, 2.976, 8.182, 0.341);
    }

    for (let i = 0; i < 4; i++) {
        box(matte, white, -10.122, 0.927 + i * 0.488, 10.617, 9.537, 0.365, 0.246);
    }

    box(matte, wine, -10.201, 0.171, 10.603, 9.452, 0.678, 0.338);
    box(matte, rose, -10.187, 3.442, 10.559, 1.453, 2.452, 0.268);
    box(matte, white, -10.189, 4.707, 10.597, 1.912, 0.137, 0.424);
    box(matte, white, -10.201, 7.646, 10.529, 9.578, 1.379, 0.472);
    gabled(builder, -10.211, 8.273, 10.599, 9.447, 21.113, 1.437, white, top);

    arch(builder, -10.201, 8.282, 10.891, 0.949, 0.253, {
        rise: 0.652,
        width: 0.188,
        rim: 0xe9_e6_d9,
        fill: 0x68_6b_67,
        top: 0,
    });

    builder.pose(-14.97, 0, 0.073, PI * 0.5, () => {
        buildElevation(builder, {
            w: 20.82,
            n: 6,
            h: 3.946,
            width: 1.198,
            height: 1.967,
            base: 0.096,
            rows: 2,
            kind: wallStyle.classical,
            tile: wallFinish.whiteBrick,
            color: rose,
        });
    });

    builder.pose(-10.716, 0, -10.433, PI, () => {
        buildElevation(builder, {
            w: 8.39,
            n: 3,
            base: 0.116,
            h: 3.859,
            rows: 2,
            width: 1.348,
            height: 1.91,
            tile: wallFinish.whiteBrick,
            color: rose,
        });
    });

    const plate = builder.graphic('fire-service-plaque', 448, 284, (ctx, w, h) => {
        ctx.fillStyle = '#313935';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#c9b895';
        ctx.strokeStyle = '#c9b895';
        ctx.strokeRect(9, 9, w - 18, h - 18);
        ctx.font = 'bold 34px Georgia';
        ctx.textAlign = 'center';
        ctx.fillText('В. Т. Кишкурно', 224, 113);
        ctx.font = '23px Georgia';
        ctx.fillText('Начало службы', 224, 174);
        ctx.fillText('в пожарной части', 224, 205);
        ctx.fillText('1971 год', 224, 242);
    });

    box(metal, lead, -7.452, 2.964, 10.671, 1.039, 0.669, 0.099);
    builder.panel(plate, 0xff_ff_ff, -7.452, 2.966, 10.726, 1.009, 0.641);
};

const hut = builder => {
    const x = -5.596,
        z = 17.42;

    builder.pose(x, builder.ground(x, z), z, 0, () => {
        const {box, matte, metal} = builder;
        box(matte, rose, 0, 0.986, 0, 2.418, 2.172, 2.642);
        box(matte, rose, 0, 2.341, 0, 2.561, 0.656, 2.847);
        box(metal, top, 0, 2.718, 0, 2.683, 0.111, 2.931);

        for (const a of [0, -PI * 0.5]) {
            builder.pose(0, 0, 0, a, () => {
                const v = a ? 1.241 : 1.357;
                box(builder.glass, 0x87_94_97, 0, 1.464, v, 1.937, 1.122, 0.145);

                for (const s of [-1, 0, 1]) {
                    box(matte, white, s * 0.971, 1.462, v + 0.107, 0.071, 1.259, 0.087);
                }

                for (const s of sides) {
                    box(matte, white, 0, 1.464 + s * 0.59, v + 0.102, 2.134, 0.089, 0.128);
                }
            });
        }

        box(matte, 0xe5_56_2b, 1.416, 0.647, 1.482, 0.418, 1.348, 0.413);
        box(metal, green, 1.416, 3.133, 1.469, 0.067, 3.836, 0.068);
    });
};

export const buildFireStation20 = builder => {
    hall(builder);
    tower(builder);
    wing(builder);
    hut(builder);
};
