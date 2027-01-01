import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladdingSheets,
    buildShopRails,
    buildShutter,
} from '../../../../city/architecture/shopfronts/fittings.js';

import {arcadeGames, kanyonRamps, kanyonSteps} from './kanyon-plan.js';

const iron = 0x44_40_3c;
const steel = 0x7d_7e_7e;
const cream = 0xf5_ee_e0;
const bronze = 0x5d_49_3d;
const ochre = 0xc6_8a_48;
const stone = 0x9e_9d_95;
const ash = 0xcc_97_64;

const steps = (builder, {x, z, w, top, landing, n, step, bank}) => {
    const {box, metal, concrete, pose} = builder;
    const shade = bank ? stone : ochre;
    const run = landing + n * step;
    box(concrete, shade, x, top * 0.5 - 0.107, z + landing * 0.5, w, top + 0.214, landing);

    for (let i = 0; i < n; i++) {
        const v = z + landing + (i + 0.5) * step;
        const h = top * (1 - i / n);
        box(concrete, shade, x, h * 0.5 - 0.157, v, w, h + 0.311, step + 0.003);
        box(metal, bank ? steel : 0xde_a6_47, x, h - 0.025, v + step * 0.5, w, 0.047, 0.048);
    }

    for (const dir of [-1, 1]) {
        const u = x + dir * (w * 0.5 - 0.065);

        if (bank) {
            box(metal, steel, u, 1.825, z + landing + 0.217, 0.201, 3.588, 0.205);
            box(metal, ash, u, 1.938, z + landing * 0.5, 0.205, 3.167, landing + 0.258);
        } else {
            pose(u, 0, z, Math.PI * 0.5, () => {
                if (dir < 0) {
                    buildShopRails(builder, 0.313, landing, top, top, 0, iron, 1);
                }

                buildShopRails(builder, landing, run, top, 0, 0, iron, 2);
            });
        }
    }

    if (bank) {
        box(metal, ash, x, 3.402, z + landing + 0.217, w, 0.356, 0.226);
    }
};

const ramp = (builder, {w, depth, h, landing}) => {
    const {box, concrete, skin} = builder;
    box(concrete, stone, 0, h / 2 - 0.155, landing / 2, w, h + 0.31, landing);

    const slope = (x, y) => [
        [x, y ? h : -0.263, landing],
        [x, y ? 0 : -0.263, depth],
    ];

    const ends = [-w / 2, w / 2];

    skin(
        concrete,
        stone,
        ends.map(x => slope(x, true)),
        true,
    );

    for (const s of [-1, 1]) {
        const edge = (s * w) / 2;
        skin(concrete, stone, [slope(edge, false), slope(edge, true)], true);

        builder.pose(s * (w * 0.5 - 0.038), 0, 0, Math.PI * 0.5, () => {
            if (s < 0) {
                buildShopRails(builder, 0.161, landing, h, h, 0, steel, 1);
            }

            buildShopRails(builder, landing, depth, h, 0, 0, steel, 3);
        });
    }
};

const gameCabinet = (builder, {l: w, w: l, h}, i) => {
    const x = 0,
        z = 0;

    const {box, metal, matte, glass, orb} = builder;
    const color = i ? 0xfa_ce_21 : 0xca_2c_22;
    const edge = i ? 0xe7_86_31 : 0x83_19_27;
    box(metal, iron, x, 0.064, z, w, 0.151, l);
    box(matte, color, x, h * 0.334, z - 0.114, w - 0.1, h * 0.617, l - 0.254);
    box(metal, edge, x, h * 0.664, z - l * 0.389, w - 0.031, h * 0.574, 0.139);
    box(matte, color, x, h - 0.104, z, w, 0.207, l);
    box(glass, 0x27_2b_2a, x, 0.782, z + 0.212, w - 0.171, 0.571, 0.093);
    builder.level(109);
    box(metal, iron, x, 0.336, z + 0.251, 0.188, 0.161, 0.046);

    for (const s of [-1, 1]) {
        box(metal, edge, x + s * (w / 2 - 0.02), 0.524, z + 0.143, 0.038, 0.719, 0.291);
    }

    if (i) {
        orb(matte, 0x89_47_24, x, 1.169, z + 0.173, 0.178, 0.182, 0.182, 10);
        box(metal, edge, x, 1.439, z + 0.14, 0.376, 0.052, 0.214);
    } else {
        box(metal, steel, x, h - 0.31, z + 0.142, 0.048, 0.29, 0.054);
        orb(matte, iron, x, h - 0.524, z + 0.142, 0.146, 0.204, 0.149, 10);

        builder.panel(
            builder.letters('BOXER'),
            cream,
            x,
            h - 0.101,
            z + l * 0.5 + 0.013,
            0.519,
            0.111,
        );
    }

    for (let j = 0; j < 3; j++) {
        orb(
            matte,
            [0xec_5d_34, 0x6a_c7_96, 0xfe_df_35][j],
            x + 0.105 * (j - 1),
            0.821,
            z + 0.277,
            0.039,
            0.037,
            0.023,
            7,
        );
    }

    builder.level();
};

const bankDoor = builder => {
    buildCladdingSheets(builder, ash, 0, 0.097, 9.918, 0.017, 3.799, 1.353, 0.823, bronze);
    buildShopBay(builder, -2.628, 0.145, 3.726, 0.452, 2.658, {n: 3, id: 6, frame: iron});

    buildShopBay(builder, 1.474, 0.167, 2.197, 0.451, 2.636, {
        n: 2,
        id: 6,
        door: 0,
        leaves: 2,
        sill: 0.042,
        frame: iron,
    });

    const logo = builder.graphic(
        'kanyon-bank-door',
        280,
        280,
        ctx => {
            ctx.save();
            ctx.translate(140, 140);
            const grad = ctx.createLinearGradient(-120, 0, 120, 0);
            grad.addColorStop(0, '#2ba6a2');
            grad.addColorStop(0.37, '#e6ce2d');
            grad.addColorStop(0.71, '#86c443');
            grad.addColorStop(1, '#3bad6e');
            ctx.strokeStyle = grad;
            ctx.lineWidth = 28;
            ctx.beginPath();
            ctx.arc(0, 0, 114, -0.106, 5.439);
            ctx.stroke();
            ctx.strokeStyle = '#55b64d';
            ctx.beginPath();
            ctx.moveTo(-60, -32);
            ctx.lineTo(-8, 9);
            ctx.lineTo(114, -83);
            ctx.stroke();
            ctx.restore();
        },
        true,
    );

    builder.panel(logo, 0xff_ff_ff, 1.474, 1.708, 0.395, 1.363, 1.363);
    buildShutter(builder, 3.917, 0.093, 1.746, 0.13, 2.242, 0x4d_41_36, true);
    builder.box(builder.matte, cream, 3.911, 3.018, 0.198, 1.732, 1.074, 0.159);
    builder.panel(builder.letters('JUNGLE'), 0xbb_6e_24, 3.911, 3.362, 0.295, 1.193, 0.192);

    for (const i of [0, 1, 2]) {
        builder.box(
            builder.matte,
            i === 1 ? 0xe1_9f_34 : 0x47_38_30,
            3.911,
            3.142 - i * 0.126,
            0.288,
            0.812 - i * 0.245,
            0.136,
            0.038,
        );
    }

    builder.panel(
        builder.letters('ТРЕНИРОВОЧНЫЙ ЦЕНТР'),
        0xaf_40_24,
        3.911,
        2.644,
        0.295,
        1.468,
        0.159,
    );
};

const studioDoor = builder => {
    const {box, metal} = builder;

    const poster = builder.graphic('kanyon-studio', 336, 541, (ctx, w, h) => {
        ctx.fillStyle = '#efe1dc';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#934972';
        ctx.font = 'italic 128px Georgia';
        ctx.textAlign = 'center';
        ctx.fillText('Д', 161, 191);
        ctx.font = 'bold 34px Arial';
        ctx.fillText('ДУШИ И ТЕЛА', 168, 257, 286);
        ctx.fillStyle = '#b57362';
        ctx.beginPath();
        ctx.ellipse(184, 551, 241, 136, -0.376, 0, Math.PI * 2);
        ctx.fill();
    });

    builder.panel(poster, 0xff_ff_ff, 1.184, 1.437, 0.098, 1.559, 2.821);

    const stripe = builder.graphic('kanyon-east-stripes', 652, 481, (ctx, w, h) => {
        ctx.fillStyle = '#ed864e';
        ctx.fillRect(0, 0, w, h);
        ctx.rotate(-0.626);
        ctx.font = 'bold 22px Arial';

        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = '#383334';
            ctx.fillRect(-w, i * 109, w * 2, 36);
            ctx.fillStyle = '#dddde0';

            for (let j = -2; j < 4; j++) {
                ctx.fillText('3 этаж', j * 191 + 38, i * 109 + 26);
            }
        }
    });

    builder.panel(stripe, 0xff_ff_ff, 0, 1.437, 0.074, 3.934, 2.821);
    buildShutter(builder, -0.476, 0.151, 1.08, 0.044, 2.146, 0x65_45_43);
    box(metal, iron, 0, 3.183, 0.119, 3.942, 0.675, 0.147);
    builder.panel(builder.letters('СТУДИЯ КРАСОТЫ'), cream, -0.342, 3.201, 0.209, 2.296, 0.271);
};

export const buildKanyonDoor = (builder, i, w, sign) => {
    if (i === 2) {
        buildCladdingSheets(builder, ash, 0, 0.129, w, 0, 3.892);
    } else if (i === 3) {
        buildShutter(builder, 0, 0.115, w - 0.174, 0.071, 3.302, 0x4c_3c_34, true);
    } else if (i === 4) {
        buildShopBay(builder, 0, 0.086, w - 0.369, 0.694, 2.647, {
            n: 6,
            id: 9,
            door: 0,
            leaves: 2,
            transom: 2.068,
            frame: iron,
            doorFrame: cream,
            sill: 0.243,
        });
    } else if (i === 5) {
        buildShopBay(builder, -1.132, 0.073, 1.673, 0.044, 2.279, {
            n: 2,
            id: 11,
            door: 0,
            leaves: 2,
            frame: cream,
            sill: 0.046,
        });

        builder.panel(builder.letters('КОФЕ С СОБОЙ'), cream, -1.132, 2.517, 0.203, 1.499, 0.237);

        buildShopBay(builder, 1.318, 0.078, 1.948, 0.697, 2.338, {
            n: 2,
            id: 25,
            door: 0,
            leaves: 2,
            frame: cream,
            sill: 0.058,
        });

        builder.panel(
            builder.letters('ПЕРВЫЙ ЛЕКАРЬ'),
            0x75_98_b7,
            -1.026,
            3.128,
            0.223,
            1.573,
            0.311,
        );

        builder.panel(builder.letters('АПТЕКА'), 0xc3_ef_59, 1.156, 3.165, 0.235, 2.11, 0.438);
    } else if (i === 7) {
        buildShopBay(builder, 0.887, 0.099, 1.564, 0.089, 2.227, {
            n: 2,
            id: 18,
            door: 0,
            leaves: 2,
            frame: iron,
            sill: 0.044,
        });

        builder.box(builder.metal, 0xf5_c7_38, 1.271, 0.514, 0.347, 0.694, 0.603, 0.026);
        sign(0, 0.852, 3.129, 0.241, 1.773, 0.435);
    } else if (i === 8) {
        bankDoor(builder);
    } else if (i === 9) {
        buildCladdingSheets(builder, ash, 0, 0.118, w, 0, 3.654);
    } else if (i === 10) {
        studioDoor(builder);
    }
};

export const buildKanyonAccess = builder => {
    for (const q of kanyonSteps) {
        steps(builder, q);
    }

    for (const rampData of kanyonRamps) {
        const {x, z, dir} = rampData;
        builder.pose(x, 0, z, dir > 0 ? 0 : Math.PI, () => ramp(builder, rampData));
    }

    arcadeGames.forEach((q, i) =>
        builder.pose(q.x, 0, q.z, -Math.PI / 2, () => gameCabinet(builder, q, i)),
    );
};
