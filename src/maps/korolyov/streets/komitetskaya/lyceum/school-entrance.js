import {buildCampusFlag} from '../../../buildings/facades/campus.js';

import {entranceColumns, lobby, ramp, schoolAxis, shoulders} from './school-plan.js';

const {PI} = Math;
const sides = [-1, 1];
const iron = 0x34_3b_3e;
const white = 0xdd_dc_d4;
const steel = 0x7d_84_85;
const slate = 0x4e_5e_68;
const grey = 0x93_93_8f;
const lift = 0.471;

const buildPlaque = builder => {
    const plaque = builder.graphic('komitetskaya-31-lyceum', 512, 307, (ctx, w, h) => {
        ctx.fillStyle = '#deded9';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#224992';
        ctx.lineWidth = 3.1;
        ctx.strokeRect(9, 8, w - 18, h - 16);
        ctx.fillStyle = '#193c78';
        ctx.fillRect(224, 19, 64, 53);
        ctx.fillStyle = '#aa353d';
        ctx.fillRect(224, 65, 64, 9);
        ctx.strokeStyle = '#dedfda';
        ctx.lineWidth = 2.3;
        ctx.beginPath();
        ctx.ellipse(255, 45, 24, 15, -0.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#dedfda';
        ctx.beginPath();
        ctx.arc(252, 49, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#244681';
        ctx.textAlign = 'center';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('АДМИНИСТРАЦИЯ ГОРОДСКОГО ОКРУГА КОРОЛЁВ', 256, 100);
        ctx.fillText('МОСКОВСКОЙ ОБЛАСТИ', 256, 121);
        ctx.font = 'bold 31px Arial';
        ctx.fillText('«Лицей № 4»', 256, 176);
        ctx.font = 'bold 15px Arial';
        ctx.fillText('МКР. ЮБИЛЕЙНЫЙ, УЛ. КОМИТЕТСКАЯ, ДОМ 31', 256, 226);
    });

    builder.panel(plaque, 0xff_ff_ff, 0, 3.151, 2.388, 0.784, 0.468);
};

const buildDoor = ({box, metal, matte, level}, x, y, z, w, h, color) => {
    box(matte, iron, x, y + h * 0.5, z, w + 0.124, h + 0.131, 0.066);

    for (const dir of sides) {
        const u = x + w * 0.25 * dir;
        box(metal, color, u, y + h * 0.5, z + 0.036, w * 0.5 - 0.017, h, 0.063);
        level(146);

        for (const v of [0.238, h - 0.32]) {
            box(metal, slate, x + dir * w * 0.511, y + v, z + 0.078, 0.042, 0.176, 0.054);
        }

        level();
    }

    const edge = x + 0.154;
    box(metal, iron, edge, y + 1.061, z + 0.148, 0.034, 0.316, 0.037);

    for (const sign of sides) {
        box(metal, iron, edge, y + 1.061 + sign * 0.149, z + 0.097, 0.036, 0.039, 0.122);
    }
};

const plantBasket = ({box, matte, orb, rod}, x, y, z, i) => {
    const shade = i === 1 ? 0xa3_5e_6c : 0x9d_42_48;
    box(matte, 0x71_49_39, x, y, z, 0.49, 0.178, 0.374);

    for (const dir of sides) {
        rod(matte, iron, [x + dir * 0.205, y, z], [x, y + 0.666, z], 0.017);
    }

    for (let k = 0; k < 8; k++) {
        const a = k * Math.PI * 0.25;

        const u = x + 0.239 * Math.cos(a),
            v = z + 0.188 * Math.sin(a);

        orb(matte, 0x41_65_36, u, y + 0.148, v, 0.156, 0.209, 0.143, 4);

        orb(
            matte,
            shade,
            u,
            y + 0.196 - 0.092 * Math.cos(3 * a),
            v + 0.075,
            0.083,
            0.084,
            0.086,
            4,
        );
    }
};

const buildStairs = ({box, metal, concrete, rod, level, ground, f}) => {
    const [u, v] = f.local(schoolAxis[0], schoolAxis[1]);
    const pavement = ground(u + lobby + ramp.x, v + ramp.end) - ground(u, v);
    const step = (lift - pavement) / 3;
    box(concrete, grey, 0, 0.097, 3.099, 4.717, lift + 0.276, 1.935);

    for (let i = 0; i < 3; i++) {
        const top = lift - i * step;

        box(
            concrete,
            i % 2 ? 0xa2_97_8b : 0x92_87_7a,
            0,
            top - 0.171,
            4.21 + i * 0.389,
            4.785,
            0.329,
            0.409,
        );

        box(metal, steel, 0, top - 0.01, 4.402 + i * 0.389, 4.788, 0.024, 0.031);
    }

    // откидной рифлёный щит с правой стороны лестницы
    const {start, end, width, x: mid} = ramp;
    const run = end - start;
    const dy = lift + 0.035 - pavement;
    const centre = pavement + dy * 0.5;
    const slope = Math.atan2(dy, run);

    box(
        metal,
        0xac_a8_9e,
        mid,
        centre,
        start + run * 0.5,
        width,
        0.045,
        Math.hypot(run, dy),
        0,
        slope,
    );

    for (const dir of sides) {
        const x = dir * 2.311;
        rod(metal, iron, [x, lift + 1.052, 2.301], [x, lift + 1.052, 4.143], 0.041);

        for (let i = 0; i <= 12; i++) {
            const z = 2.333 + 0.148 * i;
            box(metal, iron, x, lift + 0.509, z, 0.034, 1.069, 0.035);
        }

        box(
            metal,
            steel,
            mid + dir * (width - 0.032) * 0.5,
            centre + 0.014,
            start + run * 0.5,
            0.039,
            0.081,
            Math.hypot(run, dy),
            0,
            slope,
        );
    }

    level(105);

    for (let k = 0; k < 18; k++) {
        const t = (k + 0.5) / 18;

        box(
            metal,
            grey,
            mid,
            centre + 0.028 + dy * (0.5 - t),
            start + t * run,
            1.371,
            0.017,
            0.021,
            0,
            slope,
        );
    }

    level();
};

export const buildSchoolEntrance = builder => {
    const {box, metal, matte, concrete, drum, level, pose} = builder;

    pose(lobby, 0, 0, 0, () => {
        box(concrete, 0xa9_a5_9e, 0, 1.589, 1.141, 4.933, 4.008, 2.353);
        buildDoor(builder, 0, lift, 2.362, 2.067, 2.277, 0x54_6a_70);
        buildStairs(builder);
        level(165);
        buildPlaque(builder);
        box(matte, white, -0.755, 1.816, 2.438, 0.333, 0.306, 0.014);
        box(matte, 0xe9_c6_45, 1.433, 1.963, 2.359, 0.574, 0.411, 0.045);
        level();
        const radius = 0.114;

        for (const x of entranceColumns) {
            drum(metal, white, x, 1.631, 6.132, radius, 4.053, radius, 12);
            drum(metal, steel, x, 3.381, 6.132, 0.133, 0.403, 0.133, 12);
            drum(metal, slate, x, 0.027, 6.132, 0.123, 0.453, 0.123, 12);
        }

        for (const dir of sides) {
            const x = 4.418 * dir;
            box(concrete, 0xb5_b3_b0, x, 0.076, 3.985, 4.022, 0.727, 0.534);

            for (const sign of sides) {
                const edge = x + sign * 1.871;
                drum(metal, white, edge, 2.006, 3.968, 0.097, 3.292, 0.097, 8);
            }

            box(metal, iron, x, 3.439, 4.03, 3.662, 0.047, 0.048);
            box(metal, iron, x, 0.479, 4.03, 3.662, 0.047, 0.048);
            level(192);

            for (let k = 1; k <= 12; k++) {
                box(metal, iron, x + (k - 6.5) * 0.279, 1.953, 4.023, 0.027, 2.979, 0.031);
            }

            for (const offset of [-0.694, 0.918]) {
                plantBasket(builder, x + offset, 1.923, 4.226, offset > 0 ? 1 : 0);
            }

            level();

            builder.orb(
                builder.lamp,
                builder.light(0xff_ed_cc),
                x,
                3.554,
                5.126,
                0.177,
                0.106,
                0.17,
                7,
            );

            box(metal, steel, 0, 3.514, 5.025 + dir * 1.147, 13.314, 0.187, 0.204);
        }

        box(matte, white, 0, 3.723, 4.493, 13.639, 0.266, 4.864);
        box(metal, steel, 0, 3.866, 4.495, 13.771, 0.079, 4.965);
        box(metal, 0x9b_9b_94, -2.671, 3.945, 4.443, 8.394, 0.109, 5.058);

        for (const [x, color] of [
            [4.502, undefined],
            [3.043, 0xbf_25_3b],
        ]) {
            pose(
                x,
                3.931,
                3.771,
                PI - 0.615,
                () =>
                    buildCampusFlag(
                        builder,
                        0,
                        0,
                        0,
                        7.413,
                        color ? [color, color, color] : undefined,
                    ),
                0.886,
            );
        }

        level(154);
        drum(metal, 0x2a_60_80, 3.072, 0.318, 4.575, 0.237, 0.831, 0.183, 10);
        drum(metal, iron, 3.072, 0.735, 4.575, 0.194, 0.032, 0.194, 10);

        for (const sign of sides) {
            box(metal, iron, 3.072 + sign * 0.217, 0.294, 4.575, 0.035, 0.906, 0.041);
        }

        level();
    });
};

// открытая часть примыкает к низкому тамбуру и продолжается до угла главной стены
export const buildSideDoors = builder => {
    const {box, metal, concrete, level} = builder;

    for (const {outer, edge, back, door} of shoulders) {
        const x = (outer + edge) * 0.5;
        const w = Math.abs(outer - edge);
        box(concrete, white, x, 1.549, (back + door) * 0.5, w, 3.994, door - back);
        box(concrete, 0xce_ce_c6, x, 3.627, (back - 0.213) * 0.5, w + 0.323, 0.294, -back + 0.053);
        box(metal, steel, x, 3.796, (back - 0.219) * 0.5, w + 0.439, 0.063, -back + 0.182);
        box(concrete, white, outer, 1.51, -0.668, 0.311, 4.02, 0.337);
        box(concrete, grey, x, 0.273, door + 0.501, w - 0.082, 0.312, 1.042);
        buildDoor(builder, x, 0.438, door + 0.077, 1.916, 2.231, 0x72_7d_80);
        level(156);

        for (const dir of sides) {
            box(metal, steel, outer + dir * 0.131, 3.299, -1.317, 0.069, 0.086, 1.568, 0, -0.495);
        }

        box(builder.lamp, builder.light(0xff_ef_da), x, 3.478, -3.563, 0.573, 0.051, 0.141);
        level();
    }
};
