import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation} from '../../../../city/architecture/apartments/walls.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {
    GULETSKAYA_FLOOR_HEIGHT as floor,
    GULETSKAYA_SILL_HEIGHT as base,
} from '../../buildings/facades/guletskaya-facades.js';
import {buildArchedDoor} from '../komitetskaya/arched-door.js';
import {
    buildBrickBase,
    buildCourtBalcony,
    stairHouseWindows as sash,
} from '../komitetskaya/brick-stair-house.js';

const snow = 0xf2_f1_ea;
const charcoal = 0x31_2f_2e;
const brick = 0xbf_b2_99;

export const buildWindowReveal = (
    builder,
    x,
    z = 0.105,
    y = base + 0.694,
    w = sash.width,
    h = sash.height,
) => {
    const {box, plaster} = builder;

    for (const s of [-1, 1]) {
        box(plaster, snow, x + s * (w * 0.5 + 0.086), y + h * 0.5, z, 0.165, h + 0.206, 0.101);
        box(plaster, snow, x, y + h * 0.5 + s * (h * 0.5 + 0.06), z, w + 0.341, 0.124, 0.101);
    }

    box(builder.metal, 0xb5_ae_9d, x, y - 0.023, z + 0.037, w + 0.104, 0.051, 0.23);
};

// the cellars have separate outside doors and barred lights under the moulded sill
export const buildCellarWindow = (builder, x, y, barred = true) => {
    const {box, metal, plaster} = builder;
    const z = 0.336;
    const h = Math.max(0.612, base - y + 0.184);
    box(plaster, 0x68_55_50, x, y + h * 0.5, z - 0.149, 1.53, h + 0.2, 0.416);
    box(builder.glass, 0x26_31_36, x, y + h * 0.5, z + 0.091, 1.398, h, 0.087);

    for (const s of [-1, 0, 1]) {
        box(metal, 0xbb_b6_ab, x + s * 0.667, y + h * 0.5, z + 0.155, 0.055, h, 0.053);
    }

    if (barred) {
        builder.level(125);

        for (let i = -5; i <= 5; i++) {
            box(metal, charcoal, x + i * 0.127, y + h * 0.5, z + 0.244, 0.027, h, 0.028);
        }

        for (const t of [0.22, 0.82]) {
            box(metal, charcoal, x, y + h * t, z + 0.22, 1.427, 0.039, 0.037);
        }

        builder.level();
    }

    for (let i = -2; i <= 2; i++) {
        const lift = [0.459, 0.363, 0.287][Math.abs(i)];
        const bottom = y + h + 0.026;
        const pts = (dx, scale, k) => [x + dx * scale, bottom + k, z + 0.093];

        builder.skin(plaster, 0xaf_93_93, [
            [pts(i - 0.477, 0.297, 0), pts(i + 0.477, 0.297, 0)],
            [pts(i - 0.477, 0.406, lift), pts(i + 0.477, 0.406, lift)],
        ]);
    }
};

const canopyRib = z =>
    Array.from({length: 15}, (_, i) => {
        const u = (i - 7) / 7;
        return [1.39 * u, 2.994 - 0.531 * u * u, z];
    });

const buildBlackDoor = (builder, x, y, index) => {
    const {box, metal, plaster, rod} = builder;

    builder.pose(x, y, 0.062, 0, () => {
        box(plaster, snow, 0, 1.289, 0.136, 2.351, 2.712, 0.174);
        box(metal, 0x33_2b_26, 0, 1.114, 0.257, 1.774, 2.322, 0.157);
        box(metal, 0x13_11_0e, 0.48, 1.111, 0.341, 0.013, 2.203, 0.018);
        box(metal, 0x57_57_4c, 0.369, 1.156, 0.375, 0.047, 0.386, 0.088);
        box(metal, 0x7d_76_64, -0.721, 1.424, 0.353, 0.142, 0.224, 0.057);
        box(builder.concrete, 0x80_7d_75, 0, -0.097, 0.664, 2.239, 0.352, 1.311);
        box(builder.lamp, builder.light(0xff_f4_d8), 0, 2.467, 0.343, 0.211, 0.195, 0.118);
        arch(builder, 0, 2.608, 0.237, 1.134, 0.122, {width: 0.565, rim: snow, top: 0, fill: snow});

        arch(builder, 0, 2.614, 0.273, 1.153, 0.06, {
            width: 0.073,
            rim: 0xce_c8_bc,
            top: 0,
            fill: 0,
        });

        for (let i = 1; i < 12; i++) {
            const a = (i * Math.PI) / 12;

            rod(
                plaster,
                0xcd_c6_bc,
                [1.276 * Math.cos(a), 2.608 + 1.276 * Math.sin(a), 0.247],
                [1.658 * Math.cos(a), 2.608 + 1.658 * Math.sin(a), 0.247],
                0.016,
            );
        }

        for (const s of [-1, 1]) {
            box(plaster, snow, s * 1.107, 1.257, 0.244, 0.108, 2.678, 0.197);
            const a = 1.271 * s;
            const zinc = 0x8c_74_41;
            rod(metal, zinc, [a, -0.04, 0.177], [a, 1.406, 0.177], 0.065);
            rod(metal, zinc, [a, 1.41, 0.177], [a, 1.41, 0.014], 0.064);
        }

        builder.skin(metal, charcoal, [canopyRib(0.136), canopyRib(1.575)], true);
        builder.line(metal, charcoal, canopyRib(1.583), 0.052, 0.068, 6);
        rod(metal, charcoal, [0, 2.506, 1.562], [0, 2.997, 1.562], 0.038);

        builder.level(132);

        for (const s of [-1, 1]) {
            const u = 1.376 * s;
            rod(metal, charcoal, [u, 2.454, 1.56], [0.083 * s, 2.454, 1.56], 0.041);
            rod(metal, charcoal, [0.182 * s, 2.851, 1.56], [0.552 * s, 2.632, 1.56], 0.026);

            for (const k of [0.458, 0.846]) {
                const pts = Array.from({length: 15}, (_, j) => {
                    const a = j * 0.519;
                    const r = 0.117 - j * 0.0055;
                    return [s * (k + r * Math.sin(a)), 2.587 - r * Math.cos(a), 1.558];
                });

                builder.line(metal, charcoal, pts, 0.024, 0.021, 5);
            }

            rod(metal, charcoal, [u, 2.461, 0.164], [u, 2.461, 1.588], 0.041);
            rod(metal, charcoal, [u, 2.455, 1.33], [u, 1.836, 0.251], 0.039);
            rod(metal, charcoal, [u, 2.459, 0.253], [u, 1.836, 0.251], 0.039);
        }

        const number = builder.graphic(`grabina13-stair${index}`, 96, 96, (ctx, w, h) => {
            ctx.fillStyle = '#584836';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#f6ede1';
            ctx.font = '78px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(String(index), w * 0.5, 78);
        });

        builder.panel(number, 0xff_ff_ff, 0, 2.653, 1.628, 0.362, 0.362);
        builder.level();
    });
};

const serviceDoor = (builder, x, y, isRaised) => {
    const {box, metal} = builder;
    const w = isRaised ? 1.175 : 1.04;
    const h = isRaised ? 2.16 : 1.718;

    box(
        builder.plaster,
        isRaised ? 0xb7_ad_93 : snow,
        x,
        y + h * 0.5,
        0.144,
        w + 0.266,
        h + 0.191,
        0.23,
    );

    box(metal, isRaised ? 0x61_3c_2e : 0x79_30_27, x, y + h * 0.5, 0.259, w, h, 0.118);
    box(metal, charcoal, x + w * 0.382, y + h * 0.482, 0.348, 0.052, 0.245, 0.103);

    if (isRaised) {
        buildStoop(builder, x, 0.079, 2.157, y + 0.03, 4, 0.146, 0.847, false);
        box(builder.brick, 0xa8_56_36, x + 1.191, y + 1.061, 0.049, 1.062, 0.689, 0.032);
    }
};

export const buildBasementHatch = (builder, x, y) => {
    const {box, metal} = builder;
    box(builder.brick, 0x82_57_53, x, y + 0.51, 0.786, 3.481, 1.317, 1.608);
    box(metal, 0x66_32_29, x, y + 0.534, 1.612, 2.964, 1.13, 0.061);
    box(metal, 0x53_3d_39, x, y + 1.297, 0.858, 3.761, 0.177, 1.844, 0, 0.186);

    for (const i of [-1, 0, 1]) {
        box(metal, charcoal, x + 1.49 * i, y + 0.537, 1.661, 0.046, 1.273, 0.041);
    }
};

export const buildStairFront = (builder, b) => {
    const step = b.w / 15;
    const isEast = b.id === 2627;
    const dir = isEast ? 1 : -1;
    const doorGround = x => builder.ground(dir * x, dir * (b.l * 0.5 + 1.441));
    const balcony = [-6, -4, -2, -1, 1, 2, 4, 6];
    const styles = isEast ? [1, 0, 3, 1, 0, 3, 0, 0] : [0, 2, 0, 3, 2, 0, 1, 0];
    buildBrickBase(builder, b.w, !isEast, isEast);

    for (let i = -7; i <= 7; i++) {
        const x = i * step;
        const seed = 2.3 * i + 4.177;
        const window = {...sash, x, z: 0.031, w: step + 0.001, seed, color: brick};
        const stair = i % 5 === 0;
        const spare = i === -4 || (isEast && i === 4);

        if (stair || spare) {
            buildElevation(builder, {...window, width: 0, height: 0});

            buildElevation(builder, {
                ...window,
                base: stair ? 4.514 : base + floor,
                z: 0.044,
                rows: 3,
                width: stair ? 1.211 : sash.width,
                height: stair ? 1.382 : sash.height,
            });

            const y = doorGround(x);

            if (stair) {
                const index = i / 5 + 2;

                if (isEast) {
                    const raised = index === 1;
                    const h = y + (raised ? 0.577 : 0.027);
                    buildArchedDoor(builder, x, h, false, index);

                    if (raised) {
                        buildStoop(builder, x, 0.034, 2.282, h + 0.065, 4, 0.155, 1.764);
                    }
                } else {
                    buildBlackDoor(builder, x, y + 0.015, index);
                }
            } else {
                const raised = isEast && i < 0;
                serviceDoor(builder, x, y + (raised ? 0.557 : 0.017), raised);
            }
        } else {
            buildElevation(builder, window);
            buildWindowReveal(builder, x);
        }

        const k = balcony.indexOf(i);

        if (k !== -1 && !(isEast && i === -2)) {
            buildCourtBalcony(
                builder,
                x,
                styles[k],
                0.116 + k * 0.115,
                styles[k] === 3 ? 0x6a_73_6e : 0,
            );
        }
    }

    if (isEast) {
        buildCourtBalcony(builder, 0, 2, 0.872);
        buildCourtBalcony(builder, 0, 0, 0.387, 0, 3);

        for (const i of [-2, 2, 7]) {
            buildCourtBalcony(builder, step * i, i > 4 ? 0 : 3, 0.437, 0, 3);
        }

        for (const i of [-1, 1]) {
            buildCondenser(builder, i * 1.567, base + floor * 2 + 0.462, 0.375);
        }

        buildBasementHatch(builder, step * 2.613, doorGround(step * 2.613));

        for (const i of [6, 7]) {
            buildCellarWindow(builder, i * step, doorGround(i * step) - 0.064);
        }
    } else {
        for (const i of [-3, 2, 4, 6]) {
            const x = i * step;
            const y = doorGround(x);

            builder.box(
                builder.metal,
                0x69_38_30,
                x,
                y + 0.246,
                0.524,
                1.341,
                0.143,
                1.07,
                0,
                0.421,
            );

            builder.box(builder.matte, 0x51_3d_39, x, y + 0.12, 0.306, 1.319, 0.369, 0.577);
        }
    }

    for (const i of [-7.34, -2.682, 2.536, 7.284]) {
        buildRainPipe(builder, step * i, b.height, 0.263);
    }

    buildCondenser(builder, step * (isEast ? -3.567 : 3.481), base + floor * 2 + 0.498, 0.326);
};
