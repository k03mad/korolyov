import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {
    buildCountryHouse,
    buildCountryWindow,
} from '../../../../city/architecture/country-house.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildAirConditioner} from '../../../../city/architecture/shopfronts/fixtures.js';
import {gabled, roundLight} from '../../../../city/architecture/vaulted-porch.js';

const chalk = 0xe7_e1_d2;
const rust = 0x9a_52_36;
const chocolate = 0x51_3a_34;
const bark = 0x67_4b_3d;
const slate = 0x61_5a_52;
const ochre = 0xde_b4_71;
const {stucco} = wallFinish;
const brick = wallFinish.whiteBrick;

const villa = (builder, b) => {
    const {box, metal, matte} = builder;
    const z = b.l / 2;

    buildCountryHouse(builder, b, {
        turn: 2,
        color: 0xdf_de_da,
        trim: bark,
        roof: 0x79_4c_39,
        frame: chocolate,
        tile: stucco,
        rise: 2.118,
        loft: 0,
        backDoor: true,
        door: 1.393,
        front: [-6.243, -3.353, 1.396, 3.713, 6.321],
        width: 1.108,
    });

    box(matte, chocolate, 0, 7.372, 0, 7.842, 2.528, b.l + 1.354);

    gabled(
        builder,
        0,
        8.588,
        z + 0.671,
        7.846,
        b.l + 1.342,
        1.561,
        chocolate,
        0x71_48_37,
        bark,
        0.458,
    );

    for (const s of [-1, 1]) {
        buildCountryWindow(builder, s * 1.065, 7.574, z + 0.684, 1.042, 1.803, 0x38_32_30);

        builder.pose(0, 0, -z, Math.PI, () =>
            buildCountryWindow(builder, s * 1.065, 7.611, 0.684, 1.04, 1.633, bark),
        );
    }

    buildAirConditioner(builder, 0.243, 5.325, z + 0.017);
    box(metal, chocolate, 0, 6.524, z + 0.767, 7.514, 0.131, 1.537);

    for (const y of [6.921, 7.501]) {
        box(metal, 0x62_5c_57, 0, y, z + 1.529, 7.493, 0.052, 0.049);
    }

    builder.level(155);

    for (let i = 0; i < 34; i++) {
        box(metal, bark, -3.701 + 0.224 * i, 7.049, z + 1.525, 0.027, 0.916, 0.032);
    }

    builder.level();
};

const bayWindowHouse = (builder, b) => {
    const {w} = b;
    const z = b.l / 2;
    const {box, pose, matte} = builder;
    const tone = 0xd7_87_51;
    const red = 0x9c_46_31;

    buildCountryHouse(builder, b, {
        color: tone,
        trim: 0xe9_d2_b2,
        roof: 0xb6_51_32,
        tile: brick,
        turn: 0,
        front: [],
        rear: [-5.274, 0, 5.274],
        side: 3,
        backDoor: true,
        door: 0,
        hip: 5.143,
        rise: 2.566,
    });

    const tall = (x, zFace, wFace, rows) => {
        pose(x, 0, zFace, 0, () => {
            for (let i = 1; i < rows; i++) {
                roundLight(builder, 0, 0.052, i * 2.886 + 1.184, 2.066, wFace, {
                    rise: 0.597,
                    frame: chalk,
                    lintel: red,
                    jamb: 0.077,
                });
            }

            buildCountryWindow(builder, 0, 1.865, 0.056, 1.231, 1.673, red);
        });
    };

    for (const s of [-1, 1]) {
        tall(s * w * 0.321, z, 1.796, 2);
    }

    box(matte, tone, 0, 4.745, z - 0.973, 4.083, 9.909, 5.381);

    buildElevation(builder, {
        x: 0,
        z: z + 1.748,
        w: 4.091,
        width: 0,
        height: 0,
        h: 9.722,
        base: 0,
        tile: brick,
        color: tone,
    });

    tall(0, z + 1.747, 2.441, 3);

    for (const s of [-1, 1]) {
        pose(2.07 * s, 0, z - 0.086, (-s * Math.PI) / 2, () => tall(0, 0, 1.512, 3));
    }

    builder.pose(0, 0, z - 0.966, 0, () => {
        buildHippedRoof(builder, 4.256, 5.422, 9.752, {
            hip: 2.118,
            lift: 1.348,
            tint: 0xb2_4c_31,
            flues: 0,
            guards: false,
        });
    });
};

const yellowHouse = (builder, b) => {
    const {box, matte} = builder;
    const front = b.w / 2;

    buildCountryHouse(builder, b, {
        turn: 1,
        color: ochre,
        trim: chalk,
        tile: brick,
        roof: rust,
        rise: 3.044,
        front: [],
        rear: [-2.121, 2.121],
        backDoor: true,
        door: 0,
        loft: 0,
    });

    for (const [x, y, w, h, n] of [
        [-2.258, 2.353, 0.831, 0.574, 2],
        [1.086, 1.951, 2.118, 1.511, 3],
        [0, 4.879, 0.612, 0.544, 1],
    ]) {
        buildCountryWindow(builder, x, y, front, w, h, chalk, n);
        box(matte, rust, x, y + h / 2 + 0.19, front + 0.062, w + 0.691, 0.149, 0.136);

        for (const s of [-1, 1]) {
            for (let i = 0; i < h / 0.173 + 1; i++) {
                const dx = i % 2 === 0 ? 0.192 : 0.102;

                box(
                    matte,
                    rust,
                    x + s * (w / 2 + 0.082 + dx / 2),
                    y - h / 2 + i * 0.173,
                    front + 0.071,
                    dx,
                    0.163,
                    0.127,
                );
            }
        }
    }
};

const redGateHouse = (builder, b) => {
    buildCountryHouse(builder, b, {
        turn: 1,
        front: [-4.77, -1.198, 3.685],
        upper: [-4.77, 3.685],
        color: 0xe4_bc_67,
        tile: stucco,
        trim: bark,
        roof: slate,
        loft: 0,
        door: 1.139,
        rise: 3.473,
    });

    const z = b.w / 2;

    builder.pose(0, 0, z, 0, () => {
        buildCountryWindow(builder, 0, 6.511, 0.04, 3.212, 1.885, bark, 3);

        for (const x of [-3.02, 3.02]) {
            builder.box(builder.concrete, 0xba_b2_9f, x, 1.798, 3.448, 0.448, 3.853, 0.462);
        }

        builder.pose(0, 0, 1.779, 0, () =>
            buildHippedRoof(builder, 6.452, 3.779, 3.749, {
                hip: 1.92,
                lift: 1.669,
                tint: bark,
                flues: 0,
                guards: false,
            }),
        );
    });
};

const hall = (builder, b) => {
    const {w: d, height: h, l: w} = b;

    const {box, metal, matte} = builder;
    box(matte, 0xca_c5_b4, 0, h / 2 - 0.254, 0, w, h + 0.508, d);
    gabled(builder, 0, h, d / 2, w, d, 1.343, 0xb6_b8_b4, 0x9a_a3_a8, slate);

    for (const s of [-1, 1]) {
        builder.pose((s * w) / 2, 0, 0, (-s * Math.PI) / 2, () => {
            for (let i = -3; i <= 3; i++) {
                buildCountryWindow(builder, i * 3.745, 2.915, 0.035, 2.663, 1.026, slate, 4);
                box(metal, slate, i * 3.745 + 1.832, h / 2, 0.086, 0.094, h, 0.146);
            }
        });
    }

    for (const x of [-3.206, 3.206]) {
        box(metal, slate, x, 1.751, d / 2 + 0.052, 4.281, 3.644, 0.139);

        for (let i = 0; i < 11; i++) {
            box(metal, 0x78_82_87, x, 0.217 + i * 0.307, d / 2 + 0.132, 4.136, 0.278, 0.066);
        }
    }
};

const country = (block, id, style, detail) => {
    block(
        id,
        (builder, b) => {
            buildCountryHouse(builder, b, style);
            detail?.(builder, b);
        },
        (style.turn * Math.PI) / 2,
        766,
    );
};

export const registerCornerHouses = block => {
    block(7282, villa, Math.PI);
    block(7382, hall, -Math.PI / 2);
    block(7404, yellowHouse, Math.PI / 2);
    block(7285, bayWindowHouse);
    block(7274, redGateHouse, Math.PI / 2);

    country(
        block,
        7275,
        {
            color: 0xdb_af_9d,
            roof: bark,
            trim: 0xd9_c1_ae,
            tile: stucco,
            turn: -1,
            front: [-3.1, 0.827],
            rear: [-3.25, 0, 3.247],
            door: 2.18,
            backDoor: true,
            rise: 3.298,
        },
        (builder, b) => {
            buildAirConditioner(builder, 2.081, 2.251, b.w / 2);

            for (const x of [-3.1, 0.827]) {
                for (let i = -2; i <= 2; i++) {
                    builder.box(
                        builder.metal,
                        slate,
                        x + i * 0.244,
                        1.928,
                        b.w / 2 + 0.176,
                        0.034,
                        1.549,
                        0.056,
                    );
                }
            }
        },
    );

    country(block, 7278, {
        turn: -1,
        color: 0xdb_db_d5,
        trim: slate,
        roof: 0x56_5c_68,
        tile: stucco,
        front: [-4.663, 0, 4.663],
        door: 2.471,
        backDoor: true,
        rise: 3.734,
    });

    country(block, 7300, {
        turn: 1,
        color: 0x94_7b_64,
        roof: 0x69_68_61,
        trim: chalk,
        front: [-2.188, 0, 2.188],
        door: 0,
        hip: 2.21,
        rise: 2.339,
    });

    country(block, 7284, {
        turn: 0,
        color: 0xcd_bf_9d,
        trim: 0xa8_6d_50,
        roof: 0x56_53_4f,
        tile: brick,
        front: [-3.165, 0, 3.165],
        door: 0,
        hip: 3.739,
        rise: 1.266,
        width: 1.818,
    });

    country(block, 7279, {
        turn: 0,
        color: 0xce_b8_98,
        trim: chocolate,
        roof: bark,
        front: [-2.344, 1.586],
        door: 0,
        hip: 3.633,
        rise: 2.113,
    });

    country(block, 15_136, {
        turn: 0,
        color: 0x97_7e_68,
        trim: chocolate,
        roof: bark,
        front: [-6.743, -4.455, 1.285, 5.654],
        door: -1.417,
        rise: 1.495,
        loft: 0,
        axis: true,
    });
};
