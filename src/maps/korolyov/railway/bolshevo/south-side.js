import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {
    buildPlaygroundArbour,
    buildSpringRider,
} from '../../streets/50-letiya-vlksm/youth-playground.js';
import {
    buildCourtyardLightMast,
    buildOverheadLightWire,
} from '../../streets/kaliningradskaya/courtyard-lighting.js';
import {
    tsvetaevoyRepairShopPosition,
    tsvetaevoyCafePoles,
} from '../../streets/mariny-tsvetaevoy/service-plan.js';
import {buildPreschoolPlayShelter} from '../../streets/sadovaya/preschool-yard.js';

import {
    academyBoundary,
    academyPlayShelters,
    academyPlayEquipment,
    academyGlobeLights,
    bolshevoApproachMasts,
    bolshevoSidingFence,
    bolshevoTracksideFence,
    bolshevoSidingBoxes,
} from './south-side-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const yellow = 0xeb_d4_a3;
const red = 0xb7_5c_3d;
const steel = 0x9c_a5_a6;
const brown = 0x58_2e_1d;
const mortar = 0xf2_ee_e3;
const cream = 0xf4_ee_e2;

const floor = 0.591,
    storey = 3.423,
    top = floor + storey * 3 + 0.46;

const facade = 20.551;
const end = 12.671;
const sill = color => (color === yellow ? 0xaf_77_57 : 0xd9_d8_c8);

const schoolSide = (builder, w, n, front, street, door = false) => {
    const {box, metal, matte, level} = builder;
    const dl = w / n;
    let panels;

    if (front) {
        panels = [1, 2, 3, 4, 10, 11];
    } else {
        panels = street ? [1, 2, 11, 12] : [0, 1, 6, 7];
    }

    const wall = (x, width, base, h, color, bay = 0, height = 1.924, z = 0) =>
        buildElevation(builder, {
            x,
            z,
            w: width,
            base,
            h,
            width: bay,
            height,
            kind: wallStyle.flat,
            color,
            tile: wallFinish.whiteBrick,
            seed: 0.618 + 0.196 * x + 0.853 * base,
        });

    for (let i = 0; i < n; i++) {
        const x = dl * (i + 0.5) - w * 0.5;
        const projecting = front ? i >= 2 && i <= 4 : i === 2 || i === n - 3;
        const deep = projecting ? 0.297 : 0.045;

        for (let j = 0; j < 3; j++) {
            const base = floor + storey * j;
            const color = panels.includes(i) && (!front || j > 0 || i < 5) ? red : yellow;

            const blank =
                (door && !j && (i === 5 || i === 6)) ||
                (front && ((j === 0 && (i === 2 || i === 3)) || i === 1)) ||
                (!front && !street && (i === 0 || i === n - 1));

            const small = front && j === 0 && i >= 5 && i <= 9;
            let bay;

            if (blank) {
                bay = 0;
            } else if (small) {
                bay = 0.961;
            } else {
                bay = street || i > 4 ? 1.982 : 1.518;
            }

            if (small) {
                wall(x, dl, base, 1.412, color, 0, 0, deep);
                wall(x, dl, base + 1.412, storey - 1.412, color, bay, 0.822, deep);
            } else {
                wall(x, dl, base, storey, color, bay, 1.836, deep);
            }

            if (blank && front && i === 1 && j > 0) {
                for (const s of sides) {
                    wall(x + s * 0.677, 0.373, base + 0.934, 0.488, yellow, 0, 0, deep + 0.014);
                }
            }

            level(197);

            if (bay) {
                box(
                    metal,
                    sill(color),
                    x,
                    base + (small ? 1.934 : 0.794),
                    deep + 0.064,
                    bay + 0.114,
                    0.092,
                    0.146,
                    0,
                    0.086,
                );
            }

            level();
        }

        const ledge = projecting ? 0.884 : 0;
        const h = top + ledge;
        wall(x, dl, top - 0.46, ledge + 0.46, panels.includes(i) ? red : yellow, 0, 0, deep);

        if (projecting) {
            box(matte, panels.includes(i) ? red : yellow, x, h * 0.5, 0.131, dl, h, 0.282);
            level(206);

            for (let k = -1; k <= 1; k++) {
                wall(x + k * 0.675, 0.453, top - 0.239, 0.973, yellow, 0, 0, deep + 0.02);
            }

            level();
        }

        box(metal, steel, x, h, 0.13, dl + 0.024, 0.106, 0.531);

        for (let k = 1; k <= 2; k++) {
            box(matte, mortar, x, floor + k * storey, 0.016, dl + 0.019, 0.233, deep * 2 + 0.151);
        }
    }

    if (street) {
        for (let i = 0; i < 3; i++) {
            const y = floor + i * storey + 0.512;
            wall(0, w, y - 0.163, 0.441, red, 0, 0, 0.071);

            for (const s of sides) {
                wall(s * (w * 0.5 - dl * 2.502), dl, y - 0.161, 0.44, red, 0, 0, 0.326);
            }
        }
    }

    box(builder.concrete, 0x93_90_8d, 0, -0.055, 0.052, w + 0.069, 1.297, 0.641);

    for (const s of sides) {
        box(metal, 0xb7_b9_b2, s * (w * 0.5 - 0.146), 5.562, 0.171, 0.112, 10.828, 0.114);
    }
};

const nurseryDoor = (builder, sign) => {
    const {metal, matte, box, lamp, light, panel, concrete, rod, level} = builder;
    box(matte, 0x45_2a_23, 0, 1.792, 0.357, 1.692, 2.411, 0.143);
    box(metal, brown, 0, 1.851, 0.463, 1.548, 2.274, 0.135);
    box(metal, 0x67_41_2c, 0.416, 1.836, 0.538, 0.656, 2.266, 0.034);
    box(lamp, light(0xff_e6_cc), 0, 3.192, 0.448, 0.281, 0.264, 0.18);
    level(158);
    box(metal, steel, -0.631, 1.794, 0.609, 0.048, 0.367, 0.115);

    if (sign) {
        const board = builder.graphic('academy-plaque', 338, 228, (ctx, w, h) => {
            ctx.fillStyle = '#135584';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#c89c53';
            ctx.lineWidth = 7;
            ctx.strokeRect(4, 4, w - 8, h - 8);
            ctx.fillStyle = '#eece7d';
            ctx.textAlign = 'center';

            for (const [text, y, font] of [
                ['КОРОЛЁВ', 48, 28],
                ['ЛИЦЕЙ № 19', 108, 39],
                ['ДОШКОЛЬНОЕ', 163, 24],
                ['ОТДЕЛЕНИЕ', 194, 24],
            ]) {
                ctx.font = `bold ${font}px Arial`;
                ctx.fillText(text, w * 0.5, y, w - 18);
            }
        });

        box(metal, 0xc0_ad_7b, -1.523, 2.46, 0.354, 0.876, 0.598, 0.103);
        panel(board, cream, -1.523, 2.462, 0.414, 0.858, 0.581);
    }

    level();
    const tint = 0x9a_65_47;
    const h = 0.651;
    box(concrete, tint, -0.239, h * 0.42, 1.423, 4.658, h * 1.168, 2.444);

    for (let i = 0; i < 5; i++) {
        const y = h - 0.132 * (i + 1),
            z = 2.792 + 0.296 * i;

        box(concrete, tint, -0.16, y - 0.224, z, 4.323, 0.446, 0.317);
        box(metal, 0xcd_ab_85, -0.16, y, z + 0.136, 4.315, 0.026, 0.067);

        for (const s of sides) {
            box(metal, brown, -0.16 + s * 2.087, y + 0.473, z, 0.049, 0.972, 0.051);
        }
    }

    for (const s of sides) {
        const x = -0.16 + s * 2.087;
        rod(metal, brown, [x, h + 0.95, 2.572], [x, 0.935, 4.061], 0.071, 0.058);
        box(metal, brown, x, h + 0.95, 1.485, 0.064, 0.067, 2.214);
    }
};

const academyDoor = builder => {
    const {box, metal, matte, rod, concrete, level} = builder;
    builder.pose(-11.704, 0, 0, 0, () => nurseryDoor(builder, true));
    const span = 10.053;
    box(metal, brown, -4.411, 3.603, 1.644, 21.704, 0.224, 3.075, 0, -0.044);
    box(matte, red, -4.411, 3.648, 3.115, 21.764, 0.322, 0.111);
    box(metal, 0x68_42_3a, -4.411, 3.847, 3.134, 21.799, 0.078, 0.147);

    for (const x of [-14.954, -9.104, -4.372, 1.739, 6.135]) {
        box(metal, brown, x, 1.558, 2.816, 0.153, 4.055, 0.151);
        box(metal, brown, x, 3.421, 1.623, 0.122, 0.129, 2.725, 0, -0.031);
    }

    for (const x of [-11.74, -0.475]) {
        for (const s of sides) {
            rod(metal, brown, [x, 4.072, 3.118], [x + s * 1.292, 3.864, 3.117], 0.068);
        }
    }

    box(concrete, 0xa2_82_75, -7.918, 0.25, 1.539, 2.711, 0.807, 1.803);
    box(concrete, 0xbb_82_73, -1.632, 0.233, 1.552, span, 0.177, 1.841, 0, 0, -0.066);

    for (const z of [0.799, 2.339]) {
        rod(metal, brown, [-6.651, 1.585, z], [3.385, 0.93, z], 0.072, 0.066);
        rod(metal, brown, [-6.651, 1.191, z], [3.385, 0.536, z], 0.047, 0.048);
        level(204);

        for (let i = 0; i < 15; i++) {
            box(metal, brown, -6.61 + 0.705 * i, 1.11 - 0.046 * i, z, 0.056, 0.988, 0.047);
        }

        level();
    }
};

const globe = (builder, x, z) => {
    const {drum, metal, lamp, light, orb} = builder,
        y = builder.ground(x, z);

    drum(metal, 0x72_79_78, x, y + 1.957, z, 0.078, 4.581, 0.061, 9);
    drum(metal, 0x69_71_6c, x, y + 0.52, z, 0.135, 1.152, 0.129, 10);
    drum(metal, 0x4a_4b_41, x, y + 4.141, z, 0.105, 0.177, 0.16, 10);
    orb(lamp, light(0xf5_eb_d7), x, y + 4.386, z, 0.231, 0.239, 0.23, 10);
};

const academyGate = builder => {
    const {box, metal, matte, letters, panel, pose, level} = builder;
    buildConstructionFence(builder, academyBoundary, {tint: 0x15_58_4c, high: 2.328});

    pose(-23.037, builder.ground(-23.037, -28.055), -28.055, PI + 0.016, () => {
        box(metal, 0x16_55_45, 0, 1.077, 0, 5.651, 2.413, 0.141);

        for (let i = 0; i < 3; i++) {
            box(metal, 0x34_6d_5b, 0.03, i * 1.11 + 0.074, 0.087, 5.745, 0.106, 0.086);
        }

        box(metal, 0x14_4c_39, 0.496, 1.121, 0.119, 1.201, 2.079, 0.115);
        box(metal, 0x46_86_68, 0.496, 2.131, 0.162, 1.263, 0.084, 0.093);
        box(metal, 0x85_9e_91, 0.998, 1.13, 0.221, 0.095, 0.135, 0.077);
        level(109);

        for (let i = -1; i <= 1; i++) {
            box(metal, 0x3f_89_68, 0.501 + i * 0.614, 1.051, 0.183, 0.043, 2.044, 0.067);
        }

        box(matte, 0xe7_ed_e4, -1.04, 1.714, 0.146, 1.263, 0.349, 0.067);
        panel(letters('АКАДЕМИЯ ДЕТСТВА'), 0x23_49_73, -1.04, 1.71, 0.19, 1.176, 0.118);
        box(matte, 0xe9_e0_ca, -1.043, 1.282, 0.141, 0.32, 0.282, 0.043);
        level();
    });
};

export const buildChildhoodAcademy = builder => {
    const {box, metal, pose, level, ground} = builder;
    box(metal, 0x7a_81_81, 0, top - 0.311, 0, facade * 2, 0.104, end * 2);

    pose(0, 0, end, 0, () => {
        schoolSide(builder, facade * 2, 14, true, false);
        academyDoor(builder);
    });

    pose(0, 0, -end, PI, () => schoolSide(builder, facade * 2, 14, false, true));

    for (const s of sides) {
        pose(s * facade, 0, 0, -PI * 0.5 * s, () => {
            schoolSide(builder, end * 2, 9, false, false, s === 1);

            if (s === 1) {
                box(metal, brown, 4.313, 3.502, 1.636, 4.352, 0.147, 3.324, 0, -0.05);
                pose(4.313, 0, 0, 0, () => nurseryDoor(builder, false));
            }
        });
    }

    academyGate(builder);

    for (const [x, z] of academyGlobeLights) {
        globe(builder, x, z);
    }

    level(326);

    for (const [x, z, a, tint] of academyPlayShelters) {
        pose(x, ground(x, z), z, a, () => buildPreschoolPlayShelter(builder, tint));
    }

    level(231);

    for (const [i, [x, z, a]] of academyPlayEquipment.entries()) {
        pose(
            x,
            ground(x, z),
            z,
            a,
            () =>
                i % 3
                    ? buildSpringRider(builder, 0.141 * Math.sin(i), i % 2)
                    : buildPlaygroundArbour(builder),
            0.93,
        );
    }

    level(148);

    for (let i = 0; i < 38; i++) {
        const x = -22.476 + i * 1.278,
            z = 17.279 + x * 0.007;

        box(
            builder.concrete,
            i % 2 ? 0x16_75_50 : 0xeb_ea_de,
            x,
            ground(x, z) + 0.034,
            z,
            1.281,
            0.17,
            0.134,
            0.007,
        );
    }

    level();
};

const sleepers = (builder, x, z, a) => {
    const {box, concrete, metal} = builder;

    builder.pose(x, builder.ground(x, z), z, a, () => {
        for (let i = 0; i < 4; i++) {
            const y = 0.178 + i * 0.273;

            for (let j = 0; j < 16 - i * 2; j++) {
                const u = (j - 7.5 + i) * 0.356;
                box(concrete, 0x95_8e_7c, u, y, 0, 0.285, 0.202, 2.627);

                for (const s of sides) {
                    box(metal, 0x53_3e_32, u, y + 0.115, s * 0.759, 0.187, 0.041, 0.344);
                }
            }

            for (const s of sides) {
                box(metal, 0x65_4e_37, 0, y + 0.142, s * 0.351, 5.618 - i * 0.712, 0.084, 0.122);
            }
        }
    });
};

export const buildBolshevoGoodsYard = builder => {
    buildConstructionFence(builder, bolshevoSidingFence, {open: true, high: 1.757});
    buildConstructionFence(builder, bolshevoTracksideFence.slice(0, 2), {open: true, high: 1.664});

    buildConstructionFence(builder, bolshevoTracksideFence.slice(1), {
        tint: 0x27_59_41,
        high: 2.209,
    });

    for (const [i, pos] of bolshevoApproachMasts.entries()) {
        buildCourtyardLightMast(builder, i + 2, pos);

        if (i > 0) {
            buildOverheadLightWire(builder, i - 1, i, 1, 1.231, bolshevoApproachMasts);
        }
    }

    const {f} = builder.data.bolshevoWalk;

    const [u, v, a] = tsvetaevoyRepairShopPosition,
        [dx, dz, b] = tsvetaevoyCafePoles[2];

    const x = u + Math.cos(a) * dx - Math.sin(a) * dz - f.x,
        z = v + Math.sin(a) * dx + Math.cos(a) * dz - f.z;

    const poles = [
        bolshevoApproachMasts.at(-1),
        [x * f.c + z * f.s, z * f.c - x * f.s, b + a - f.a],
    ];

    buildOverheadLightWire(builder, 0, 1, 1, 0.424, poles);
    builder.level(215);

    for (const innerV of bolshevoSidingBoxes) {
        sleepers(builder, ...innerV);
    }

    builder.level();
};
