import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';

import {buildGarageFront, buildEnergyEntrance} from './energy-gates.js';
import {energyAxis} from './energy-plan.js';
import {buildEnergyGrounds} from './energy-yard.js';
import {registerSiding} from './siding.js';

const brick = 0xcd_c0_a2;
const band = 0xa8_55_3d;
const whitewash = 0xca_c8_ba;
const steel = 0x70_76_76;
const tin = 0x51_55_54;
const dark = 0x43_3b_37;

const buildFlue = ({box, metal, drum}, x, y, z, seed) => {
    const h = 0.61 + 0.202 * Math.cos(seed * 8.331);
    drum(metal, tin, x, y + h * 0.5, z, 0.063, h + 0.089, 0.063, 7);
    box(metal, dark, x, y + h + 0.035, z, 0.226, 0.069, 0.226);
};

const buildVent = ({box, matte, level}, x, y) => {
    level(211);
    box(matte, dark, x, y, 0.048, 0.224, 0.183, 0.026);

    for (const sign of [-1, 1]) {
        box(matte, band, x + 0.039 * sign, y, 0.069, 0.021, 0.185, 0.049);
        box(matte, band, x, y + 0.036 * sign, 0.072, 0.225, 0.02, 0.031);
    }

    level();
};

const buildStripedWall = (builder, i, w, base, top) => {
    const {box, matte, metal, rod, level} = builder;

    const edge = w * 0.5,
        roof = top - 0.043;

    const divide = top - 2.519;

    const count = Math.max(1, Math.round(w / 6.184)),
        step = w / count;

    const rear = i >= 29 && i <= 37;

    const paint = (x, z, span, y, h, color, tile = wallFinish.silicate) =>
        buildElevation(builder, {x, z, w: span, base: y, h, width: 0, height: 0, color, tile});

    paint(0, 0.034, w + 0.062, base - 0.474, roof - base + 0.474, brick);
    paint(0, 0.046, w + 0.065, divide, 1.116, band, wallFinish.brick);
    box(metal, tin, 0, roof + 0.054, 0.021, w + 0.094, 0.102, 0.127);
    const front = i === 5 || i === 7 || i === 13;

    for (let n = 0; n < count; n++) {
        const at = -edge + (n + 0.5) * step;

        if (n > 0 && i !== 13) {
            paint(
                at - 0.5 * step,
                0.053,
                0.233,
                base - 0.17,
                divide - base + 0.295,
                band,
                wallFinish.brick,
            );
        }

        if (i === 6) {
            continue;
        }

        if ((front || i > 13) && step > 3.013) {
            if (i === 5) {
                level(224);

                for (const dy of [-0.132, 0.132]) {
                    for (let j = -2; j < 3; j++) {
                        box(
                            matte,
                            dark,
                            at + j * 0.178,
                            divide + 0.546 + dy,
                            0.057,
                            0.088,
                            0.194,
                            0.039,
                        );
                    }
                }

                level();
            } else {
                buildVent(builder, at, top - 1.108);
            }

            if (i !== 5 && i !== 13 && (i !== 7 || at < edge - 9.827)) {
                buildVent(builder, at, base + 2.118);
            }
        }

        if ((front || rear || i === 17) && step > 3.316) {
            const x = at - step * 0.41;
            box(matte, dark, x, roof - 0.264, 0.068, 0.282, 0.441, 0.093);
            box(metal, steel, x, roof - 0.464, 0.155, 0.405, 0.071, 0.288);
            box(metal, tin, x, roof - 0.228, 0.283, 0.34, 0.382, 0.067);

            if (i === 7 || (n + i) % 3 !== 1) {
                level(342);
                buildFlue(builder, at - 0.146, top, -1.099, i + n);
                level();
            }

            const byDoors =
                (i === 13 && x > edge - 19.243) ||
                (i === 5 && x > edge - 7.831) ||
                (i === 7 && x > edge - 10.467);

            if (!byDoors && (n % 4 === 2 || (i === 7 && n === 0))) {
                rod(
                    metal,
                    steel,
                    [x, top + 0.051, 0.286],
                    [x, base + 2.277, 0.291],
                    0.142,
                    0.139,
                    7,
                );

                rod(
                    metal,
                    steel,
                    [x, base + 2.277, 0.291],
                    [x + 0.151, base + 2.028, 0.493],
                    0.138,
                    0.134,
                    7,
                );
            }
        }

        if (i === 5 || i === 7 || rear || i === 18 || i === 21) {
            level(235);

            if (i === 5 || Math.cos(n * 1.72 + i) > 0.017) {
                for (let j = 0; j < 7; j++) {
                    const width = step * 0.135,
                        x = at + (j - 3) * width;

                    const height = 1.175 + 0.228 * Math.cos(j * 0.987 + n + i);
                    paint(x, 0.055, width + 0.001, base - 0.219, height, whitewash);
                }
            }

            level();
        }
    }

    // сквозные отверстия в кладке над лентой проездов со стороны железной дороги
    if (i === 31 || i === 33 || i === 34) {
        const n = Math.floor(w / 1.249);
        level(315);

        for (let j = 0; j < n; j++) {
            const x = ((j + 0.5 - n * 0.5) * w) / n;

            if (j % 5 === 0) {
                continue;
            }

            for (let k = 0; k < 4; k++) {
                box(matte, dark, x, top - 0.581 - k * 0.218, 0.071, 1.089, 0.117, 0.038);
            }
        }

        level();
    }
};

// швы кровли и выступы над секциями повторяют ступенчатые очертания корпуса
const buildRoofRuns = (builder, top) => {
    const {box, metal, matte, level, f, pose} = builder;
    const [x, z, a] = energyAxis;
    const [u, v] = f.local(x, z);

    pose(u, top, v, a - f.a, () => {
        level(574);

        for (const [left, right, front, back] of [
            [0.946, 41.139, -7.943, -19.813],
            [-32.154, 34.091, -20.347, -30.294],
            [-32.232, 28.164, -30.703, -35.87],
            [-60.629, 21.413, -36.206, -41.851],
            [-77.934, -61.102, -29.203, -36.022],
            [-203.013, -78.743, -23.671, -40.339],
            [-200.414, -11.862, -42.341, -47.271],
            [-191.996, -11.796, -47.924, -51.334],
            [-184.983, -16.682, -52.297, -55.832],
            [-158.264, -16.738, -59.325, -68.242],
            [-135.551, -29.418, -72.811, -76.089],
        ]) {
            const w = right - left;
            box(matte, 0x68_6d_6b, (left + right) * 0.5, 0.053, front, w, 0.085, 0.224);
            const n = Math.floor(w / 11.726);

            for (let i = 1; i <= n; i++) {
                const at = left + (w * (i - 0.5)) / n;
                const d = front - back;
                box(matte, tin, at, 0.069, front - d * 0.386, 0.226, 0.196, d * 0.752);

                if (i % 3 === 0) {
                    box(metal, 0x78_81_7e, at - 0.511, 0.151, front - 1.771, 0.853, 0.339, 1.235);
                    box(metal, tin, at - 0.511, 0.341, front - 1.771, 1.013, 0.071, 1.344);
                }
            }
        }

        level();
    });
};

const buildEnergy = (builder, b) => {
    buildRoofRuns(builder, b.height);

    tracedWalls(
        builder,
        b,
        b.height,
        brick,
        (index, w, base) => {
            buildStripedWall(builder, index, w, base, b.height);

            if (index === 5) {
                buildGarageFront(builder, index, w, base);
            }

            if (index === 13) {
                // на длинной стене у ворот уровень грунта ниже, чем в середине пролёта
                const xy = b.loops[0];

                const k = index * 2,
                    t = 9.225 / w;

                const point = j => (xy[k + j] * (1 - t) + xy[k + j + 2] * t) * 0.1;
                const y = builder.ground(...builder.f.local(point(0), point(1)));
                buildGarageFront(builder, index, w, y);
            }

            if (index === 6) {
                buildEnergyEntrance(builder, w, base, b.height);
            }
        },
        tin,
    );
};

export const registerEnergy = (block, site, frame) => {
    block(5755, buildEnergy, 0, 1106);
    buildEnergyGrounds(site, frame);
    registerSiding(block, site, frame);
};
