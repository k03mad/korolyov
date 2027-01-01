import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {clumps} from '../../../../city/vegetation/flower-beds.js';

import {gardenFences, gatePillars} from './gardens-plan.js';

const brick = 0xc4_63_3a;
const steel = 0x40_43_35;
const joint = 0x91_49_35;

const pillar = ({box, metal, matte, skin, level}) => {
    box(matte, brick, 0, 1.022, 0, 0.427, 2.489, 0.427);
    box(metal, steel, 0, 2.28, 0, 0.518, 0.079, 0.518);

    skin(metal, 0x82_73_4b, [
        [
            [-0.26, 2.316, 0.26],
            [0.26, 2.316, 0.26],
            [0.26, 2.316, -0.26],
            [-0.26, 2.316, -0.26],
            [-0.26, 2.316, 0.26],
        ],
        Array.from({length: 5}, () => [0, 2.437, 0]),
    ]);

    level(121);

    for (let i = 0; i < 22; i++) {
        const y = 0.109 * i;
        box(matte, joint, 0, y, 0.219, 0.431, 0.009, 0.015);
        box(matte, joint, i % 2 ? 0.065 : -0.065, y + 0.052, 0.219, 0.012, 0.107, 0.014);
    }

    level();
};

const gate = ({box, metal}, w, h, split) => {
    for (const s of [-1, 1]) {
        box(metal, steel, s * (w / 2 - 0.053), h * 0.461, 0.114, 0.062, h * 1.072, 0.063);
    }

    if (split) {
        box(metal, steel, 0, h * 0.453, 0.114, 0.043, h * 1.064, 0.058);
    }

    box(metal, steel, split ? 0.135 : -w / 2 + 0.195, 1.121, 0.166, 0.148, 0.083, 0.138);
};

export const buildRailwayGardens = builder => {
    const {box, pose, matte, drum, level, ground} = builder;

    for (const [tint, high, points] of gardenFences) {
        buildConstructionFence(builder, points, {tint, high});
    }

    for (const x of gatePillars) {
        pose(x, ground(x, 0), 0, 0, () => pillar(builder));
    }

    for (const i of [0, 1, 3]) {
        const left = gatePillars[i];
        const w = gatePillars[i + 1] - left;
        const x = left + w / 2;
        const y = ground(x, 0);
        box(matte, brick, x, y + 0.091, 0, w, 0.551, 0.316);
        box(matte, steel, x, y + 0.364, 0, w, 0.033, 0.336);
        level(135);

        for (let j = 0; j < 4; j++) {
            box(matte, joint, x, y + 0.088 * j, 0.161, w, 0.008, 0.012);
        }

        level();
    }

    for (const [x, z, a, w, h] of [
        [-17.059, 0, 0, 3.669, 2.228],
        [0, 0, 0, 3.951, 2.228],
        [6.9, 0, 0, 1.156, 2.228],
        [17.266, 0, 0, 1.238, 2.091],
        [43.291, -11.548, -1.32, 4.455, 1.992],
    ]) {
        pose(x, ground(x, z), z, a, () => gate(builder, w, h, w > 2));
    }

    // у дороги границу газона отмечают лежащие плашмя шины и ряд жёлтых цветов
    level(154);

    for (const [u, v, n, dx, dz] of [
        [-12.879, 12.189, 9, 0.923, 0.061],
        [6.265, 5.121, 7, 0.553, 1.278],
        [32.127, 5.436, 5, 1.741, 0.729],
    ]) {
        for (let i = 0; i < n; i++) {
            const x = u + dx * i;
            const z = v + dz * i;
            const y = ground(x, z);
            drum(matte, 0x38_38_30, x, y + 0.021, z, 0.358, 0.178, 0.362, 14);
            drum(matte, 0x62_68_3d, x, y + 0.112, z, 0.207, 0.019, 0.21, 12);
        }
    }

    const flowers = clumps(builder, 5863);

    for (let i = 0; i < 67; i++) {
        const x = 8.763 + i * 0.318;
        const z = 12.757 + 0.042 * x + 0.273 * Math.sin(i * 1.113);
        const y = ground(x, z);
        const h = 0.478 + 0.163 * Math.cos(i * 2.186);
        flowers(x, y - 0.045, z, h + 0.101, 7, 0.622);
        flowers(x + 0.125, y - 0.045, z - 0.25, h, 3, 0.587);
    }

    level();
};
