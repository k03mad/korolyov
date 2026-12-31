import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../city/architecture/country-house.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildAirConditioner} from '../../../../city/architecture/shopfronts/fixtures.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

import {drawBirches} from './birches.js';

const grey = 0x9a_98_91;
const green = 0x28_62_55;
const rib = 0x39_7b_69;
const brown = 0x52_3e_32;
const chalk = 0xef_ec_e1;
const cast = 0x38_36_34;

const awning = (builder, x, y, z, w) => {
    const {box, metal} = builder;
    box(metal, green, x, y, z + 0.367, w, 0.077, 0.973, 0, 0.361);

    for (let i = 0; i < w / 0.119; i++) {
        box(
            metal,
            rib,
            x - w * 0.49 + i * 0.119,
            y + 0.051,
            z + 0.367,
            0.046,
            0.033,
            0.966,
            0,
            0.361,
        );
    }

    box(metal, brown, x, y - 0.179, z + 0.815, w, 0.078, 0.072);
};

const banner = (c, w, h, title) => {
    const gradient = c.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, '#e52791');
    gradient.addColorStop(0.52, '#9b349b');
    gradient.addColorStop(1, '#473bb3');

    if (!title) {
        c.fillStyle = gradient;
        c.fillRect(0, 0, w, h);
    }

    c.font = `bold ${title ? 99 : 156}px Arial`;
    c.fillStyle = title ? gradient : '#ffffff';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(title ? 'WILDBERRIES' : 'WB', w / 2, h / 2 + 6, w - 10);
};

const streetWindow = (builder, w, z) => {
    const {box, matte, metal, graphic, panel} = builder;

    for (const s of [-1, 1]) {
        const x = s * 2.886;
        const h = 4.273;

        buildElevation(builder, {
            x,
            z: z + 0.059,
            w: 0.836,
            h,
            base: 0.154,
            width: 0,
            height: 0,
            tile: wallFinish.whiteBrick,
            color: 0xdf_c4_8a,
        });

        for (const u of [-0.441, 0.441]) {
            box(matte, brown, x + u, 2.218, z + 0.076, 0.097, h + 0.038, 0.144);
        }

        for (let i = 0; i < 5; i++) {
            box(matte, brown, x, 0.181 + 1.049 * i, z + 0.081, 0.93, 0.102, 0.152);
        }
    }

    buildCountryWindow(builder, 0, 1.598, z, 3.257, 2.031, brown, 1);

    const front = graphic('shosseynaya-wb-window', 594, 232, (ctx, u, v) =>
        banner(ctx, u, v, false),
    );

    panel(front, 0xff_ff_ff, 0, 1.306, z + 0.144, 3.226, 1.408);

    for (const s of [-1, 1]) {
        box(matte, brown, 0.877 * s, 1.554, z + 0.152, 0.071, 2.122, 0.063);
    }

    box(metal, chalk, 0, 0.486, z + 0.161, 3.422, 0.077, 0.221);
    awning(builder, 0, 2.998, z, 5.067);
    buildCountryWindow(builder, 0, 4.728, z, 1.005, 1.462, brown, 1);
    gabled(builder, 0, 5.617, z + 0.416, 1.437, 0.436, 0.564, brown, green, brown, 0.092);

    const title = graphic(
        'shosseynaya-wildberries',
        727,
        116,
        (ctx, u, v) => banner(ctx, u, v, true),
        true,
    );

    for (const s of [-1.56, 0, 1.56]) {
        box(metal, brown, s, 3.558, z + 0.112, 0.049, 0.643, 0.162);
    }

    box(metal, cast, 0, 3.558, z + 0.182, 4.218, 0.066, 0.068);
    panel(title, cast, 0, 3.553, z + 0.242, 4.275, 0.609);
    panel(title, builder.light(0xff_ff_ff), 0, 3.577, z + 0.297, 4.275, 0.609);
    box(metal, 0xb2_1e_8e, -2.433, 1.756, z + 0.192, 0.472, 0.442, 0.199);
    panel(builder.letters('WB'), chalk, -2.433, 1.767, z + 0.301, 0.31, 0.169);

    for (const s of [-1, 1]) {
        box(builder.concrete, 0x83_80_74, 1.067 * s, 0.182, z + 0.442, 0.154, 0.409, 0.473);
    }

    box(matte, 0x84_6c_51, 0, 0.422, z + 0.451, 2.713, 0.094, 0.459);

    const pole = -w * 0.385;
    builder.rod(metal, chalk, [pole, 3.517, z + 0.028], [pole, 4.186, z + 0.942], 0.034);

    builder.pose(pole, 4.166, z + 0.929, -2.156, () => {
        for (const [i, tone] of [chalk, 0x26_4e_a3, 0xbc_32_36].entries()) {
            builder.skin(
                matte,
                tone,
                Array.from({length: 2}, (_, j) =>
                    Array.from({length: 7}, (row, k) => [
                        k * 0.136,
                        -(j + i) * 0.178 - k * 0.051,
                        Math.sin(k * 1.656) * 0.068,
                    ]),
                ),
                true,
            );
        }
    });
};

const birchWall = (builder, w, h) => {
    const {box, matte, metal} = builder;
    const scene = builder.graphic('ermolovoy-birches', 768, 256, drawBirches);
    builder.panel(scene, 0xf5_f0_e2, -0.875, h * 0.5, 0.066, 8.911, h - 0.227);
    buildAirConditioner(builder, -0.721, 2.555, 0.083);
    builder.rod(metal, cast, [-0.351, 2.508, 0.194], [-0.39, 3.27, 0.152], 0.037);

    buildShopBay(builder, w * 0.5 - 1.103, 0.082, 1.253, 0.069, 2.417, {
        id: 24,
        door: 0,
        n: 1,
        depth: 3.183,
        sill: 0.05,
        transom: 2.245,
        frame: chalk,
    });

    box(matte, chalk, w * 0.5 - 1.103, 0.452, 0.278, 1.089, 0.818, 0.094);
    awning(builder, w * 0.5 - 1.117, 2.788, 0.032, 2.183);
    gabled(builder, -0.788, h + 0.117, 0.221, 5.294, 4.575, 2.892, 0xcf_c5_af, green, brown, 0.164);
    buildCountryWindow(builder, -0.78, h + 1.183, 0.226, 1.303, 1.373, chalk);
    awning(builder, -0.788, h + 0.137, 0.021, 5.565);
    builder.level(119);

    for (let i = 0; i < 31; i++) {
        const x = -5.071 + i * 0.332;
        const length = 0.135 + 0.061 * Math.cos(i * 1.46);
        box(metal, brown, x, h - 0.231, 0.347, 0.011, length * 2, 0.013);

        box(
            builder.lamp,
            builder.light(0xff_ec_bb),
            x,
            h - 0.23 - length,
            0.347,
            0.024,
            0.034,
            0.024,
        );
    }

    builder.level();
};

const serviceStair = builder => {
    const {metal, box, rod} = builder;
    const height = 2.978;

    for (let i = 0; i < 17; i++) {
        const u = (i + 1) / 17;
        const x = 1.927 - u * 4.641;
        box(metal, grey, x, u * height, 1.029, 0.293, 0.092, 1.266);

        if (i % 2 === 0) {
            box(metal, cast, x, u * height + 0.441, 1.656, 0.039, 1.006, 0.055);
        }
    }

    for (const z of [0.435, 1.626]) {
        rod(metal, cast, [1.928, -0.115, z], [-2.799, height - 0.113, z], 0.139);
    }

    rod(metal, cast, [1.741, 1.066, 1.656], [-2.791, height + 0.975, 1.656], 0.073);
    box(metal, grey, -3.389, height, 0.841, 1.521, 0.122, 1.764);
    box(metal, cast, -3.972, height / 2, 1.566, 0.125, height, 0.117);
    box(metal, brown, -2.062, 4.129, 0.048, 1.083, 2.225, 0.114);
    gabled(builder, -2.327, 5.273, 1.933, 3.647, 3.737, 0.613, grey, green, brown);
};

export const buildParcelShop = (builder, b) => {
    const {w: d, height: h, l: w} = b;

    const {box, matte, pose} = builder;
    box(matte, grey, 0, h / 2 - 0.257, 0, w, h + 0.511, d);
    gabled(builder, 0, h, d / 2, w, d, 3.328, grey, green, green, 0.283);

    for (const s of [-1, 1]) {
        for (let i = 1; i <= 12; i++) {
            const t = i / 12;

            box(
                builder.metal,
                rib,
                (w / 2) * s * t,
                h + 3.328 * (1 - t) + 0.089,
                0,
                0.107,
                0.079,
                d + 0.502,
                0,
                0,
                -0.627 * s,
            );
        }

        pose(0, 0, (s * d) / 2, s > 0 ? 0 : Math.PI, () => {
            buildElevation(builder, {
                w,
                h,
                base: -0.003,
                z: 0.018,
                width: 0,
                height: 0,
                tile: wallFinish.chip,
                color: grey,
            });

            buildRainPipe(builder, -w * 0.5 + 0.116, h);

            if (s > 0) {
                streetWindow(builder, w, 0.022);
            } else {
                buildCountryWindow(builder, 1.622, 1.57, 0.033, 1.386, 1.231);
                serviceStair(builder);
            }
        });
    }

    pose(-w / 2, 0, 0, Math.PI / 2, () => birchWall(builder, d, h));

    pose(w / 2, 0, 0, -Math.PI / 2, () => {
        for (const x of [-3.278, 0, 3.278]) {
            buildCountryWindow(builder, x, 1.743, 0.023, 1.147, 1.226);
        }
    });
};
