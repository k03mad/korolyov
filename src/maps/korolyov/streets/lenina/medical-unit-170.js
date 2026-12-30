import {
    buildCondenser,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    wallFinish,
    wallStyle,
    buildElevation,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildSchoolRoof,
    buildSchoolVestibule,
    buildCampusFlag,
} from '../../buildings/facades/campus.js';
import {
    casements,
    tracedWalls,
    buildOuterLadder,
    rampFlight,
} from '../../buildings/facades/civic-facades.js';
import {buildShopEntranceSteps} from '../../buildings/shops/storefronts.js';

const {PI} = Math,
    sides = [-1, 1];

const brick = 0xeb_cd_9d;
const sand = 0xee_d6_aa;
const post = 0xc9_98_6e;
const iron = 0x59_46_38;
const white = 0xe6_e1_d7;
const blue = 0x14_42_81;

const frontBoard = builder =>
    builder.graphic('msch-170', 896, 334, ctx => {
        ctx.fillStyle = '#153d78';
        ctx.fillRect(0, 0, 896, 334);
        ctx.font = 'bold 54px Arial';
        ctx.fillStyle = '#faf9ed';
        ctx.textAlign = 'center';
        ctx.fillText('ФГБУЗ МСЧ №170 ФМБА РОССИИ', 448, 67, 849);
        const v = ctx.createLinearGradient(0, 90, 896, 130);
        v.addColorStop(0, '#1b406c');
        v.addColorStop(0.59, '#6eace3');
        v.addColorStop(1, '#c6def2');
        ctx.fillStyle = v;
        ctx.fillRect(0, 87, 896, 174);

        for (let i = 0; i < 87; i++) {
            const x = Math.floor(i / 9) - 4,
                y = (i % 9) - 4;

            if ((Math.abs(x) > 1 && Math.abs(y) > 1) || x > 4) {
                continue;
            }

            ctx.fillStyle = '#fbfcf1';
            ctx.fillRect(x * 16 + 127, y * 16 + 173, 7, 7);
        }

        ctx.fillStyle = '#e2f5ff';
        ctx.font = 'bold 175px Arial';
        ctx.fillText('170', 447, 235);
        ctx.lineWidth = 7;
        ctx.strokeStyle = '#2275ad';
        ctx.beginPath();

        for (const [x, y] of [
            [584, 179],
            [646, 179],
            [660, 152],
            [672, 203],
            [694, 112],
            [716, 221],
            [731, 174],
            [834, 174],
        ]) {
            ctx.lineTo(x, y);
        }

        ctx.stroke();
        ctx.font = 'bold 36px Arial';
        ctx.fillStyle = '#d5effe';
        ctx.fillText('М Е Д И К О - С А Н И Т А Р Н А Я   Ч А С Т Ь', 448, 313, 823);
    });

const dispensaryEntry = (builder, width) => {
    const {box, metal, matte} = builder;
    const w = width / 5;
    const top = 21.414;

    for (let i = 0; i < 5; i++) {
        const u = (i - 2) * w;

        casements(builder, u, 0.12, w - 0.092, 4, {
            base: 5.278,
            h: 3.06,
            width: 1.757,
            n: 2,
            height: 1.54,
            cap: 3.896,
            tint: brick,
            tile: wallFinish.silicate,
            seed: 0.77 + i * 0.383,
            plinth: 0,
        });

        for (let j = 0; j < 3; j++) {
            const x = u + (j - 1) * w * 0.5;
            const deep = j === 1 ? 0.277 : 0.511;

            if (i && j === 0) {
                continue;
            }

            const h = top - 0.49;
            box(matte, j === 1 ? sand : post, x, top - h * 0.5, 0.135, 0.531, h, deep + 0.264);

            buildElevation(builder, {
                w: 0.514,
                n: 1,
                x,
                z: 0.281 + deep * 0.5,
                h,
                width: 0,
                base: 0.49,
                tile: wallFinish.brick,
                color: brick,
            });

            box(metal, 0x80_67_58, x, top + 0.011, 0.184, 0.589, 0.098, deep + 0.411);
        }

        for (let j = 0; j < 4; j++) {
            for (const s of sides) {
                const x = u + s * w * 0.25;
                box(metal, iron, x, 7.823 + j * 3.06, 0.248, 1.976, 0.166, 0.242);

                if ((j + 3 * i + s * 3 + 13) % 5 === 0) {
                    buildCondenser(builder, x + s * 0.643, 5.403 + j * 3.06, 0.153, s, 0.702);
                }
            }
        }

        if (i === 2) {
            continue;
        }

        buildElevation(builder, {
            base: 0.761,
            x: u,
            z: 0.137,
            h: 4.522,
            n: 2,
            w: w - 0.09,
            color: brick,
            width: 1.836,
            height: 2.11,
            kind: wallStyle.transom,
            tile: wallFinish.whiteBrick,
        });
    }

    box(matte, 0x80_6e_5c, 0, 0.159, 0.124, width, 1.319, 0.193);

    buildShopBay(builder, 0, 0.341, 7.517, 0.991, 3.813, {
        sill: 0,
        n: 8,
        door: 3,
        leaves: 2,
        transom: 2.343,
        frame: white,
        tint: 0xd9_e6_e8,
        id: 25,
    });

    buildShopEntranceSteps(builder, -0.567, 0.991, 4.933, 0.872, 5, {porch: 1.543});
    box(builder.concrete, 0xa5_93_83, 2.569, 0.283, 0.787, 1.377, 1.371, 1.758);
    rampFlight(builder, 2.558, 1.004, 1.491, 7.56, 0.795, 1.322);
    box(matte, 0x6a_70_74, 0, 4.077, 1.217, 7.984, 0.254, 2.132);
    box(metal, blue, 0, 5.041, 2.208, 7.845, 2.865, 0.223);
    builder.panel(frontBoard(builder), 0xff_ff_ff, 0, 5.039, 2.337, 7.801, 2.804);

    for (const s of sides) {
        box(metal, 0x98_9d_9e, s * 3.773, 2.219, 1.994, 0.141, 4.301, 0.143);
        box(builder.lamp, builder.light(0xff_f0_cc), s * 1.62, 3.915, 1.258, 1.293, 0.077, 0.334);

        builder.pose(
            s * 3.399,
            6.287,
            2.173,
            -s * 1.093,
            () => buildCampusFlag(builder, 0, 0, 0, 2.57),
            0.715,
        );
    }

    addAddressPlate(builder, 'Ленина', '2', 5.229, 3.611, 0.409);
};

// the glazed stair and the tall brick pilasters belong to different wings
export const buildLenina2MedicalUnit = (builder, building) => {
    const {box, metal, matte} = builder;

    tracedWalls(
        builder,
        building,
        21.414,
        brick,
        (i, w) => {
            if (i === 7) {
                return dispensaryEntry(builder, w);
            }

            if (i === 8 || i === 6) {
                const x = i === 8 ? -1.113 : 1.349;
                box(matte, post, x, 10.433, 0.072, 3.213, 21.197, 0.185);

                buildGlassRibbon(
                    builder,
                    [
                        [x - 1.446, 0.236],
                        [x + 1.446, 0.236],
                    ],
                    0.593,
                    19.132,
                    {rows: 6, n: 3, unit: 3, h: 3.099, recess: 0.316, tint: 0xd6_e0_e1},
                );

                return;
            }

            casements(builder, 0, 0.092, w, 6, {
                base: 0.64,
                h: 3.159,
                cap: 1.819,
                width: w < 6 ? 0 : 1.749,
                height: 1.627,
                tint: brick,
                tile: wallFinish.whiteBrick,
                seed: building.seed + i * 0.774,
                pipe: i % 3 === 0,
                units: 0.151,
                posts: i === 9 || i === 2 ? post : 0,
            });

            if (i === 1 || i === 10) {
                buildOuterLadder(builder, -w * 0.31, 0.168, 21.38);
            }
        },
        0x90_81_76,
    );

    buildSchoolRoof(builder, -1.247, 19.511, 80.547, 13.4, 21.648, 5);
    buildSchoolRoof(builder, 22.641, -13.212, 15.542, 48.08, 21.65, 3);
    box(matte, brick, 20.979, 22.056, 23.588, 8.225, 1.949, 8.178);
    box(metal, 0x79_67_5b, 20.979, 23.075, 23.588, 8.439, 0.168, 8.334);

    buildSchoolVestibule(builder, -20.879, 28.573, 0, {
        steps: 4,
        posts: true,
        rail: true,
        trims: blue,
        w: 3.943,
        roof: 4.065,
    });

    buildSchoolVestibule(builder, 24.875, -38.052, PI, {
        steps: 3,
        tint: white,
        solid: true,
        w: 2.261,
        roof: 2.897,
        depth: 1.891,
    });

    // covered brick screen beside the row of spruces
    const y = builder.ground(29.461, 46.552);

    builder.pose(29.461, y, 46.552, 0.278, () => {
        for (const s of sides) {
            box(matte, post, 1.221 * s, 2.314, 0, 0.52, 5.067, 0.539);
            box(metal, iron, 1.221 * s, 4.896, 0, 0.677, 0.109, 0.686);

            buildElevation(builder, {
                x: 1.221 * s,
                z: 0.275,
                w: 0.514,
                n: 1,
                tile: wallFinish.brick,
                color: brick,
                width: 0,
                h: 4.849,
            });
        }

        box(matte, 0x79_53_35, 0, 2.529, 0, 2.051, 4.456, 0.167);

        for (let i = -5; i <= 5; i++) {
            box(metal, 0xa3_83_5d, 0.171 * i, 2.569, 0.125, 0.061, 4.284, 0.096);
        }
    });

    for (const s of sides) {
        for (let k = 0; k < 3; k++) {
            const u = 21.139 + s * (3.897 - 0.268 * k);
            const v = 51.739 + k * 3.79;
            const innerY = builder.ground(u, v);

            builder.drum(builder.concrete, white, u, innerY + 0.211, v, 0.394, 0.43, 0.568, 6);
            builder.drum(matte, 0x54_40_30, u, innerY + 0.445, v, 0.481, 0.083, 0.466, 6);

            for (let j = 0; j < 5; j++) {
                const x = u + 0.237 * Math.cos(j * 2.013),
                    z = v + 0.23 * Math.sin(j * 2.071);

                builder.orb(matte, 0x52_72_2b, x, innerY + 0.55, z, 0.218, 0.204, 0.188, 6);

                builder.orb(
                    matte,
                    j % 2 ? 0xef_e9_d2 : 0xec_8b_3c,
                    x,
                    innerY + 0.725,
                    z,
                    0.131,
                    0.126,
                    0.112,
                    6,
                );
            }
        }
    }
};

export const buildDzerzhinskogoMedicalWing = (builder, building) => {
    const tint = 0xd8_c6_a9;

    tracedWalls(builder, building, 12.285, tint, (i, w) => {
        casements(builder, 0, 0.096, w, 3, {
            n: Math.round(w / 3.441),
            h: 3.503,
            base: 0.898,
            height: 2.188,
            width: 1.926,
            cap: 0.881,
            tint,
            tile: wallFinish.silicate,
            plinth: 0x99_62_4c,
            posts: i === 2 ? 0xe7_d9_c2 : 0,
            pipe: i % 2 === 0,
            seed: i * 0.171,
        });

        if (i === 4) {
            buildOuterLadder(builder, 1.647, 0.11, 12.144);
        }
    });

    buildSchoolRoof(builder, 0, 16.186, 50.219, 11.154, 12.442);
    buildSchoolRoof(builder, -19.279, -6.696, 10.241, 27.773, 12.447, 3);

    buildSchoolVestibule(builder, 4.941, 22.813, 0, {
        steps: 4,
        w: 3.212,
        roof: 4.46,
        posts: true,
        trims: 0x8a_5c_4c,
        rail: true,
    });
};
