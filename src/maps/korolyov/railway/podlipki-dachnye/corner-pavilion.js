import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildProduceTable} from '../../../../city/shops/produce-table.js';

const iron = 0x24_25_29;
const timber = 0x79_42_2c;
const warm = 0xff_eb_c4;
const bone = 0xf6_f0_e6;

const titles = [
    ['ШАШЛЫК • ШАУРМА', '212125', 'fcf8f2', '', '900 101px Arial'],
    ['ТАБАК', '212125', 'ffffff'],
    ['Smoking Shop', '212125', 'eae8db', '', 'italic bold 102px Georgia'],
];

export const buildCounterLights = (builder, w, y, top, sides) => {
    const {box, lamp, metal, light, level} = builder;
    const edge = top - 0.66;
    const bulbs = light(warm, 1.335);
    const count = Math.round(w / 0.118);

    box(metal, iron, 0, edge + 0.027, 0.166, w + 0.174, 0.117, 0.273);
    level(157);

    for (let i = 0; i < count; i++) {
        const x = w * ((i + 0.5) / count - 0.5);
        box(lamp, bulbs, x, edge, 0.293, 0.076, 0.078, 0.071);
    }

    for (const dir of sides) {
        const x = dir * (w * 0.5 - 0.064);
        box(metal, iron, x, (edge + y) * 0.5, 0.207, 0.104, edge - y, 0.158);

        for (let v = edge - 0.119; v > y + 0.417; v -= 0.119) {
            box(lamp, bulbs, x, v, 0.298, 0.076, 0.077, 0.062);
        }
    }

    level();
};

const woodSlats = (builder, w, y, top) => {
    const {box, metal, matte} = builder;
    const h = top - y - 1.112;
    const v = y + 0.456 + h * 0.5;
    box(matte, 0x4c_2b_23, 0, v, 0.038, w + 0.014, h, 0.062);
    builder.level(168);
    const n = Math.ceil(w / 0.152);

    for (let j = 0; j < n; j++) {
        box(
            metal,
            j % 3 === 1 ? 0x8c_52_3e : timber,
            w * ((j + 0.5) / n - 0.5),
            v,
            0.067,
            w / n - 0.029,
            h,
            0.083,
        );
    }

    builder.level();
};

const steps = (builder, x, y, w, hasRail) => {
    const {box, metal, rod} = builder;

    for (let i = 0; i < 3; i++) {
        const h = 0.48 - 0.16 * i;
        const z = 0.286 + i * 0.323;
        box(metal, iron, x, y + h * 0.5 - 0.168, z, w, h + 0.334, 0.335);
        box(metal, 0x55_52_51, x, y + h - 0.021, z + 0.038, w + 0.021, 0.05, 0.304);
    }

    if (hasRail) {
        const t = x - w * 0.5 + 0.034;

        for (const [z, h] of [
            [0.298, 0.48],
            [0.982, 0.16],
        ]) {
            rod(metal, iron, [t, y + h, z], [t, y + h + 0.91, z], 0.044);
        }

        rod(metal, iron, [t, y + 1.414, 0.263], [t, y + 1.049, 1.051], 0.052, 0.052, 8);
    }
};

const grillMenu = (builder, x, y, h) => {
    const menu = builder.graphic('podlipki-grill-menu', 240, 542, (ctx, w, d) => {
        ctx.fillStyle = '#272027';
        ctx.fillRect(0, 0, w, d);
        ctx.font = 'bold 21px Arial';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'center';

        for (const [i, t] of ['ХОЛОДНЫЕ НАПИТКИ', 'ГОРЯЧИЕ ЛЕПЁШКИ', 'ГОРЯЧАЯ ВЫПЕЧКА'].entries()) {
            const v = i * 65;
            ctx.fillStyle = i === 1 ? '#ba3729' : '#392327';
            ctx.fillRect(0, v, w, 63);
            ctx.fillStyle = '#fff9e2';
            ctx.fillText(t, i % 2 ? 87 : 155, v + 31, 165);
            const u = i % 2 ? 204 : 37;
            ctx.fillStyle = i === 0 ? '#99b948' : '#edb75c';
            ctx.beginPath();
            ctx.ellipse(u, v + 31, 29, 25, 0, 0, 2 * Math.PI);
            ctx.fill();
            ctx.strokeStyle = '#97603a';
            ctx.lineWidth = 3;
            ctx.stroke();
        }

        ctx.fillStyle = '#ead8ae';
        ctx.fillText('ШАШЛЫК', 120, 296, 187);
        ctx.fillStyle = '#dbd9cc';
        ctx.fillRect(9, 332, w - 18, 197);

        for (let j = 0; j < 20; j++) {
            const u = 34 + (j % 4) * 57;
            const v = 354 + Math.floor(j / 4) * 38;
            ctx.fillStyle = ['#a94325', '#c79254', '#763825'][j % 3];
            ctx.beginPath();
            ctx.ellipse(u, v, 17, 9, ((j % 3) - 1) * 0.33, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#41353a';
            ctx.fillRect(u - 13, v + 14, 26, 3);
        }
    });

    builder.box(builder.metal, iron, x, y, 0.182, 1.063, h, 0.141);
    builder.panel(menu, bone, x, y, 0.263, 1.036, h - 0.041);
};

const grillWindow = (builder, y, top) => {
    const {box, rod, metal, lamp, light, matte} = builder;

    buildShopBay(builder, 0.146, 0.146, 3.588, y + 0.476, top - y - 1.137, {
        id: 11,
        n: 3,
        door: 1,
        sill: 0.039,
        transom: 2.144,
        frame: iron,
        doorFrame: 0x9e_a3_a9,
    });

    steps(builder, 0.146, y, 1.412, true);

    const neon = builder.graphic('podlipki-grill-window', 256, 400, (ctx, w, h) => {
        ctx.fillStyle = '#202025';
        ctx.fillRect(0, 0, w, h);
        ctx.lineWidth = 9;
        ctx.lineCap = 'round';
        ctx.shadowBlur = 10;
        ctx.textAlign = 'center';
        ctx.font = 'bold 38px Arial';

        for (const [j, color] of ['#ffed29', '#ff3138'].entries()) {
            ctx.save();
            ctx.translate(w * 0.5, 105 + j * 191);
            ctx.fillStyle = '#fff9ec';
            ctx.shadowColor = '#eefaff';
            ctx.fillText(j ? 'ШАШЛЫК' : 'ШАУРМА', 0, j ? 88 : -58, 228);
            ctx.rotate(-0.783);
            ctx.strokeStyle = color;
            ctx.shadowColor = color;
            ctx.beginPath();
            ctx.arc(0, 0, 69, 0.47, Math.PI - 0.47);
            ctx.arc(0, 0, 69, Math.PI + 0.47, 2 * Math.PI - 0.47);
            ctx.stroke();
            ctx.strokeRect(-42, -23, 84, 46);
            ctx.fillStyle = j ? '#ffcd35' : '#85e947';

            for (const x of [-29, 0, 29]) {
                ctx.fillRect(x - 6, -10, 12, 22);
            }

            ctx.restore();
        }
    });

    builder.panel(neon, light(bone, 1.321), 1.207, y + 1.387, 0.289, 0.839, 1.335);
    box(lamp, light(warm, 0.618), 0.147, y + 2.937, 0.267, 1.385, 0.046, 0.127);

    builder.level(141);
    grillMenu(builder, 2.411, y + 1.785, 2.503);
    rod(metal, iron, [-2.302, y - 0.059, 0.499], [-2.302, y + 0.838, 0.499], 0.526, 0.526, 12);
    rod(metal, 0x56_53_4a, [-2.302, y + 0.79, 0.499], [-2.302, y + 0.84, 0.499], 0.555, 0.555, 12);
    rod(metal, iron, [-2.302, y + 0.83, 0.499], [-2.302, y + 0.845, 0.499], 0.423, 0.423, 12);
    rod(matte, 0x6a_32_2b, [-1.02, y - 0.066, 0.577], [-1.02, y + 0.673, 0.577], 0.436, 0.436, 9);

    for (let j = 0; j < 11; j++) {
        const x = -1.02 + 0.156 * Math.sin(j * 3.711);
        const z = 0.577 + 0.151 * Math.cos(j * 2.17);
        builder.orb(matte, 0x42_65_32, x, y + 0.758, z, 0.163, 0.179, 0.128, 6);

        builder.orb(
            matte,
            j % 2 ? 0xa2_51_95 : 0x79_3f_82,
            x,
            y + 0.884 + 0.082 * Math.cos(j),
            z,
            0.126,
            0.113,
            0.116,
            6,
        );
    }

    builder.level();
};

export const buildCornerPavilion = (builder, i, w, y, top) => {
    const {box, metal, pose} = builder;
    const sign = buildStoreStrips(builder, 'podlipki-pavilion', titles);

    box(metal, iron, 0, top - 0.318, 0.119, w + 0.124, 0.654, 0.356);
    box(metal, iron, 0, y + 0.103, 0.111, w + 0.11, 0.752, 0.203);
    woodSlats(builder, w, y, top);

    if (i === 0) {
        grillWindow(builder, y, top);
        sign(0, 0.585, top - 0.306, 0.311, 4.632, 0.568, 0);
        buildCounterLights(builder, w, y, top, [1]);
    } else if (i === 1) {
        sign(1, 0, top - 0.306, 0.31, 1.821, 0.567, 0);

        buildShopBay(builder, 0, 0.154, 1.211, y + 0.476, top - y - 1.139, {
            n: 1,
            tint: 0x61_5d_6b,
            id: 16,
            depth: 0.932,
            frame: iron,
            door: 0,
            sill: 0.044,
            transom: 2.129,
        });

        steps(builder, 0, y, 1.514, true);
        buildCounterLights(builder, w, y, top, [-1]);
    } else if (i === 2) {
        sign(2, 0.18, top - 0.309, 0.314, 3.617, 0.569, 0);

        buildShopBay(builder, 0.183, 0.162, 4.853, y + 0.479, top - y - 1.147, {
            n: 5,
            id: 16,
            depth: 0.932,
            frame: iron,
            door: 2,
            sill: 0.057,
            transom: 2.118,
            tint: 0x61_5d_6b,
        });

        steps(builder, 0.183, y, 1.525, true);
        builder.level(108);
        const bands = [0xff_ce_33, 0xea_55_73, 0xde_6b_b2, 0x53_ba_eb];

        for (const [k, tint] of bands.entries()) {
            const v = y + 1.945 - 0.123 * k;

            for (let j = 0; j < 7; j++) {
                box(
                    builder.lamp,
                    builder.light(tint, 1.02),
                    1.827 + j * 0.093,
                    v,
                    0.181,
                    0.079,
                    0.069,
                    0.013,
                );
            }
        }

        builder.level();
    } else if (i === 7) {
        buildShopBay(builder, 0, 0.146, w - 0.08, y + 0.096, top - y - 0.761, {
            n: 2,
            id: 3,
            frame: iron,
            door: 1,
            sill: 0.061,
        });

        buildCounterLights(builder, w, y, top, [-1]);
        pose(0.29, y - 0.198, 0.723, 0, () => buildProduceTable(builder, 3.476, 0.924, 4));
        builder.level(126);

        for (let k = 0; k < 6; k++) {
            const x = 0.29 + (k - 2.5) * 0.572;
            box(builder.matte, 0x82_60_44, x, y + 0.173, 0.904, 0.565, 0.344, 0.397);
            box(builder.matte, 0x3e_32_26, x, y + 0.213, 1.108, 0.134, 0.044, 0.012);

            box(
                builder.matte,
                k % 3 ? 0xb6_91_68 : 0xe7_db_c7,
                x,
                y + 0.457,
                0.941,
                0.56,
                0.226,
                0.446,
            );

            box(builder.matte, 0x32_27_20, x, y + 0.487, 1.167, 0.132, 0.036, 0.011);
        }

        builder.level();
    }
};
