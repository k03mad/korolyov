import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {random} from '../../../../core/planar.js';

const {PI} = Math;
const red = 0xad_13_2c;
const white = 0xe6_e6_e2;
const steel = 0xc6_ce_ca;
const black = 0x32_38_39;

// printing on the flower shop, the two circular projecting signs and the entrance garland
const details = builder => {
    const words = builder.graphic(
        'flora face',
        1536,
        141,
        (ctx, w, h) => {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = 'bold 131px Arial';

            for (const [x, y, t] of [
                [4, 8, '#41232b'],
                [2, 5, '#4e4a4b'],
                [0, 0, '#fffaef'],
            ]) {
                ctx.fillStyle = t;
                ctx.fillText('Городская База Цветов', w * 0.5 + x, h * 0.48 + y, w - 12);
            }
        },
        true,
    );

    const rose = builder.graphic(
        'flora flower',
        160,
        160,
        ctx => {
            ctx.beginPath();
            ctx.arc(80, 80, 78, 0, PI * 2);
            ctx.clip();
            ctx.fillStyle = '#ed4b27';
            ctx.fillRect(0, 0, 160, 160);
            ctx.translate(80, 82);
            ctx.strokeStyle = '#ffefd6';
            ctx.lineWidth = 7;
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(-44, -36);
            ctx.quadraticCurveTo(-43, 12, 0, 8);
            ctx.quadraticCurveTo(43, 12, 44, -36);
            ctx.quadraticCurveTo(18, -36, 0, -12);
            ctx.quadraticCurveTo(-16, -36, -44, -36);
            ctx.moveTo(-22, -29);
            ctx.lineTo(-14, -49);
            ctx.lineTo(0, -39);
            ctx.lineTo(17, -55);
            ctx.lineTo(21, -26);
            ctx.moveTo(0, 9);
            ctx.lineTo(0, 59);

            for (const s of [-1, 1]) {
                ctx.moveTo(0, 44);
                ctx.quadraticCurveTo(34 * s, 47, 37 * s, 19);
                ctx.quadraticCurveTo(10 * s, 15, 0, 40);
            }

            ctx.stroke();
        },
        true,
    );

    const hours = builder.graphic(
        'flora clock',
        160,
        160,
        ctx => {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '900 83px Arial';
            ctx.strokeStyle = '#ffd22e';
            ctx.fillStyle = '#ffd22e';
            ctx.lineWidth = 14;
            ctx.fillText('24', 84, 83, 104);
            ctx.beginPath();
            ctx.arc(80, 80, 68, PI * 0.49, PI * 1.95);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(134, 49);
            ctx.lineTo(145, 75);
            ctx.lineTo(159, 47);
            ctx.fill();
        },
        true,
    );

    const offer = builder.graphic('flora poster', 472, 220, (ctx, w, h) => {
        const shade = ctx.createLinearGradient(0, -15, w, h);
        shade.addColorStop(0, '#ffc347');
        shade.addColorStop(0.51, '#f8e095');
        shade.addColorStop(1, '#e77932');
        ctx.fillStyle = shade;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#feeecf';
        ctx.lineWidth = 13;
        ctx.beginPath();
        ctx.roundRect(11, 11, w - 22, h - 22, 53);
        ctx.fill();
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#17293a';
        ctx.font = 'bold 74px Georgia';
        ctx.fillText('101 РОЗА', w * 0.5, 74, w - 67);
        ctx.font = 'bold 56px Arial';
        ctx.fillText('от 2900 руб.', w * 0.5, 151, w - 81);
    });

    offer.alphaTest = 0.411;

    const wreath = builder.graphic('flora wreath', 812, 92, (ctx, w, h) => {
        const rand = random(8923);
        ctx.fillStyle = '#142921';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 352; i++) {
            const x = w * rand(),
                y = h * rand();

            ctx.fillStyle = ['#365530', '#376034', '#274833', '#162c1e', '#597145'][i % 5];
            ctx.beginPath();
            ctx.ellipse(x, y, 17 * rand() + 6, 7, rand() * PI, 0, PI * 2);
            ctx.fill();
        }

        for (let i = 0; i < 46; i++) {
            const x = ((i + 0.45) * w) / 46,
                y = 23 + rand() * 47;

            const r = 6 + rand() * 13;
            const tint = ['#ff8587', '#eee688', '#cb2755', '#ee3d14', '#fcebd8', '#8042ad'][i % 6];

            for (let j = 7; j >= 0; j--) {
                const t = j * 0.93;
                const s = j === 0 ? 0.241 : 0.558;
                ctx.beginPath();
                ctx.fillStyle = j === 0 ? '#f4af47' : tint;
                ctx.arc(x + r * s * Math.cos(t), y + r * s * Math.sin(t), s * r, 0, PI * 2);
                ctx.fill();
            }
        }
    });

    return {words, rose, hours, offer, wreath};
};

export const buildBouquetDisplay = (builder, x, y, z, n, tint = 1) => {
    const {drum, matte, rod, orb} = builder;
    drum(matte, tint ? 0xe6_e1_d3 : 0x61_48_39, x, y, z, 0.139, 0.264, 0.198, 8);
    const colors = [0xf1_df_bb, 0xfb_66_56, 0xfc_b3_24, 0xb3_2e_5d, 0xf6_a3_b2, 0xdf_d5_e0];

    for (let i = 0; i < n; i++) {
        const a = 2.394 * i,
            u = (0.073 + (0.124 * i) / n) * Math.cos(a),
            v = 0.125 * Math.sin(a);

        const h = (tint ? 0.569 : 0.249) + 0.112 * Math.sin(1.7 * i);
        rod(matte, 0x32_52_33, [x, y + 0.1, z], [x + u, y + h, z + v], 0.019);
        orb(matte, 0x3f_74_2c, x + 0.796 * u, y + h * 0.795, z + 0.855 * v, 0.062, 0.054, 0.072, 4);

        orb(
            matte,
            colors[(i + Math.round(x + 27)) % colors.length],
            x + u,
            y + h,
            z + v,
            0.065,
            0.069,
            0.077,
            5,
        );
    }
};

const threshold = (builder, g) => {
    const {box, metal, matte, panel, level} = builder;
    const trim = (x, y, z, w, h, d) => box(metal, white, x, y, z, w, h, d);
    buildShopInterior(builder, 8, -0.491, 1.631, 1.614, 3.719, 2.669, 0, 0, 2.011, 0xba_b4_ac);

    for (const s of [-1, 1]) {
        const x = 2.321 * s;

        buildShopInterior(
            builder,
            8,
            x,
            1.758,
            0.831,
            1.621,
            2.536,
            -s * PI * 0.5,
            0,
            0.736,
            0xbe_b9_b1,
        );

        trim(x, 0.277, 0.833, 0.117, 0.329, 1.723);
        trim(x, 2.948, 0.822, 0.107, 0.099, 1.742);
        trim(x, 1.624, 1.324, 0.114, 2.61, 0.083);
        trim(x, 1.625, 1.704, 0.196, 2.807, 0.128);
        box(metal, black, x, 1.709, 1.827, 0.333, 3.041, 0.147);

        builder.pose(
            x,
            1.706,
            1.913,
            0,
            () => panel(g.wreath, 0xff_ff_ff, 0, 0, 0, 3.005, 0.331),
            1,
            0,
            PI * 0.5,
        );
    }

    trim(-0.685, 0.293, 1.713, 3.161, 0.443, 0.149);
    trim(0.031, 2.893, 1.693, 4.587, 0.136, 0.14);

    for (const x of [-1.824, -0.587, 0.497]) {
        trim(x, 1.588, 1.714, 0.086, 2.739, 0.151);
    }

    box(matte, 0x24_26_2a, 1.403, 0.098, 1.956, 1.781, 0.048, 0.87);
    buildShopInterior(builder, 8, 1.423, 1.613, 0.671, 1.823, 2.768, 0, 0, 1.729);

    builder.pose(2.197, 0, 1.73, -0.718, () => {
        box(builder.glass, 0x43_48_47, -0.531, 1.567, 0, 1.018, 2.529, 0.039);

        for (const x of [-1.024, -0.016]) {
            trim(x, 1.567, 0, 0.098, 2.763, 0.085);
        }

        trim(-0.526, 2.862, 0, 1.076, 0.125, 0.089);
        trim(-0.526, 0.347, 0, 1.076, 0.388, 0.092);
        level(83);

        for (const y of [1.328, 1.721]) {
            trim(-0.957, y, 0.107, 0.047, 0.045, 0.205);
        }

        trim(-0.957, 1.528, 0.192, 0.053, 0.426, 0.053);
    });

    level(155);

    builder.pose(
        -0.682,
        1.814,
        1.839,
        0,
        () => panel(g.offer, 0xff_ff_ff, 0, 0, 0, 2.031, 1.027),
        1,
        0,
        0.19,
    );

    box(metal, black, 0, 3.113, 1.749, 4.983, 0.406, 0.219);
    panel(g.wreath, 0xff_ff_ff, 0, 3.105, 1.879, 4.972, 0.406);

    for (const s of [-1, 1]) {
        const x = s * 2.813;
        builder.rod(metal, steel, [x, 3.166, 2.058], [x, 2.232, 2.058], 0.016);
        buildBouquetDisplay(builder, x, 2.067, 2.058, 9, 0);
    }

    level();
    box(matte, 0x39_45_50, 0, 3.563, 0.975, 5.917, 0.779, 2.637);
    box(metal, 0xb4_15_24, 0, 3.232, 0.979, 5.958, 0.113, 2.68);
    box(metal, steel, 0, 3.982, 0.959, 5.934, 0.069, 2.664);
};

// the vestibule projects in front of two rows of bouquets, with a higher parapet above
export const buildTereshkovoy14FlowerShop = builder => {
    const {box, pose, panel, matte, granite, metal, level} = builder;
    const g = details(builder);
    box(builder.cream, 0xb7_ac_9a, 2.025, 1.706, -0.996, 12.181, 4.267, 17.119);
    box(matte, 0x89_7f_73, -6.027, 1.59, -2.083, 4.026, 4.115, 9.369);
    box(metal, 0x5a_5d_5c, -6.06, 3.638, -2.169, 4.188, 0.148, 9.678);
    box(granite, 0xb7_9a_87, 2.016, 0.226, -0.904, 12.36, 1.153, 17.309);
    box(metal, 0x4a_4b_49, 2.064, 3.81, -0.987, 12.303, 0.295, 17.45);

    for (const s of [-1, 1]) {
        const x = s > 0 ? 8.21 : -4.147;
        box(metal, 0x5b_59_51, x, 4.137, -0.835, 0.117, 0.496, 17.577);
        box(metal, red, x, 4.292, 6.845, 0.128, 1.171, 2.279);
    }

    box(metal, 0x34_3b_3c, 2.058, 4.231, -9.596, 12.525, 0.665, 0.118);
    box(matte, 0x54_54_50, 2.013, 3.998, -0.979, 12.113, 0.104, 17.136);
    box(metal, red, 2.032, 4.331, 7.843, 12.866, 1.187, 0.216);
    level(492);
    panel(g.words, builder.light(0xff_fc_f4, 1.24), 2.041, 4.422, 8.059, 8.572, 0.775);
    panel(g.rose, 0xff_ff_ff, 7.136, 4.369, 8.057, 0.81, 0.81);
    panel(g.hours, 0xff_fc_f6, -2.899, 4.367, 8.075, 0.901, 0.913);
    level();

    for (const [x, u, id] of [
        [-3.904, 0.206, 8],
        [4.963, 7.966, 8],
    ]) {
        const len = u - x,
            m = (u + x) * 0.5;

        buildShopInterior(builder, id, m, 2.148, 7.704, len, 2.908, 0, 0, 1.148, 0xe3_db_ce);
        box(metal, steel, m, 2.684, 7.741, len, 0.081, 0.217);
        box(metal, 0x8e_87_7e, m, 0.696, 7.796, len, 0.087, 0.151);

        for (let i = 0; i <= Math.round(len); i++) {
            const left = x + (i * len) / Math.round(len);
            box(metal, white, left, 2.184, 7.766, 0.089, 2.979, 0.124);
        }

        level(102);

        for (let j = 0; j < 3; j++) {
            const left = x + (0.627 + j * 0.852);

            if (left < u - 0.211) {
                buildBouquetDisplay(builder, left, 0.896, 7.812, 6);
            }
        }

        level();
    }

    pose(2.473, 0, 7.789, 0, () => threshold(builder, g));
    level(144);
    const rnd = random(282);

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 24; j++) {
            const x = -4.096 + (j + 0.53 + 0.438 * (i % 2)) * 0.508;

            if (x > 8.061 || (x > -0.187 && x < 5.061)) {
                continue;
            }

            box(
                matte,
                [0x82_68_56, 0x8e_70_5e, 0x98_78_6a, 0x9f_84_6e, 0xb3_96_78][Math.floor(rnd() * 5)],
                x,
                0.129 + i * 0.212,
                7.744,
                0.496,
                0.202,
                0.069,
            );
        }
    }

    for (const x of [-4.071, 8.117]) {
        box(builder.cream, 0xe3_de_d3, x, 2.179, 7.583, 0.188, 2.979, 0.415);
        box(metal, steel, x, 2.121, 7.848, 0.093, 3.176, 0.073);
    }

    for (const x of [6.818, 1.111, -2.527]) {
        box(builder.lamp, builder.light(0xff_f3_cf), x, 3.497, 7.935, 0.903, 0.048, 0.075);
    }

    level();

    pose(8.176, 0, 0.883, -PI * 0.5, () => {
        box(matte, 0x25_5e_92, 0.884, 2.119, 0, 8.39, 2.793, 0.204);
        level(155);

        for (let i = -9; i <= 9; i++) {
            box(metal, 0x38_68_9b, 0.884 + i * 0.427, 2.115, 0.102, 0.056, 2.842, 0.042);
        }

        for (const x of [-3.35, 5.107]) {
            box(builder.cream, steel, x, 2.154, 0.154, 0.113, 2.87, 0.157);
        }

        for (const y of [0.742, 3.466]) {
            box(metal, 0x63_69_6a, 0.869, y, 0.188, 8.551, 0.123, 0.179);
        }

        panel(builder.letters('ЦВЕТЫ'), 0xff_cf_5a, 0.819, 2.296, 0.217, 4.218, 0.814);
        level();
        buildRainPipe(builder, -6.887, 4.356);
    });

    pose(2.055, 0, -9.588, PI, () => {
        for (const x of [1.71, 3.24]) {
            buildCondenser(builder, x, 2.979, 0.112, 1, 1.152);
        }

        for (const x of [-4.117, -2.812, -1.571]) {
            box(metal, 0x47_48_3e, x, 1.387, 0.074, 1.168, 2.73, 0.125);
            box(metal, 0x30_2d_28, x, 2.185, 0.151, 0.981, 0.216, 0.068);
        }

        for (const x of [-5.624, 5.659]) {
            buildRainPipe(builder, x, 4.533, 0.242);
        }

        level(168);

        for (const x of [-2.919, -1.893]) {
            builder.drum(metal, steel, x, 4.795, -2.733, 0.113, 1.83, 0.113, 8);
            builder.drum(metal, steel, x, 5.724, -2.733, 0.243, 0.146, 0.083, 8);
        }

        level();
    });
};
