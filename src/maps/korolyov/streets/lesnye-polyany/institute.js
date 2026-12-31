import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {casements} from '../../buildings/facades/civic-facades.js';

import {entranceOffset, vergePosts} from './terminal-plan.js';

const brick = 0xbb_88_59;
const concrete = 0xd4_d5_d3;
const metalwork = 0x70_76_7c;
const maroon = 0x8c_49_35;

const entrance = (builder, ground) => {
    const {box, metal, matte, granite, panel, letters, drum} = builder;
    const x = entranceOffset;
    box(granite, 0xb0_79_66, x, 0.327, 9.194, 9.185, 1.574, 18.424);

    for (let i = 0; i < 5; i++) {
        box(granite, 0xb4_7d_69, x, 0.823 - i * 0.137, 18.579 + i * 0.358, 9.157, 0.316, 0.376);
    }

    buildStoop(builder, x, 0.14, 7.661, 1.698, 4, 0.146, 2.284, false);

    buildShopBay(builder, x, 0.392, 8.925, 1.695, 2.963, {
        n: 8,
        door: 3,
        leaves: 2,
        frame: metalwork,
        id: 25,
    });

    box(matte, concrete, x, 4.956, 1.759, 10.245, 0.677, 3.825);
    box(metal, metalwork, x, 5.291, 1.759, 10.293, 0.091, 3.927);
    panel(letters('ФГБНУ  ВНИИПЛЕМ'), 0x23_4e_a3, x, 4.955, 3.713, 9.492, 0.555);

    for (const s of [-1, 1]) {
        const u = x + s * 4.449;
        drum(builder.concrete, concrete, u, 3.04, 3.182, 0.215, 3.576, 0.239, 16);
        box(granite, 0x93_4d_43, u, 1.545, 2.533, 1.012, 0.929, 2.516);
    }

    builder.level(157);

    for (let i = 0; i < 33; i++) {
        box(metal, 0xb7_b9_b9, x + (i - 16) * 0.303, 4.956, 3.681, 0.018, 0.667, 0.027);
    }

    box(metal, 0x24_3d_69, x + 2.688, 3.087, 0.618, 0.737, 0.438, 0.046);

    for (const [u, v, du, dv, n] of vergePosts) {
        for (let i = 0; i < n; i++) {
            const cx = u + du * i;
            const cz = v + dv * i;

            box(
                metal,
                i % 2 ? maroon : 0xf4_ee_e5,
                cx,
                ground(cx, cz) + 0.364,
                cz,
                0.081,
                1.096,
                0.081,
            );
        }
    }

    builder.level();
};

const wing = (builder, loop) => {
    buildArcadeShell(builder, loop, 9.617, brick, (i, w) => {
        casements(builder, 0, 0.012, w, 2, {
            base: 0.937,
            h: 4.128,
            n: 1,
            width: 0,
            tile: wallFinish.brick,
            tint: brick,
            cap: 0.423,
        });

        if (i !== 1) {
            return;
        }

        const {box, metal, rod} = builder;
        box(metal, maroon, -3.853, 4.852, 0.15, 1.12, 2.22, 0.142);
        box(metal, maroon, -3.7, 3.695, 0.94, 1.853, 0.151, 1.784);

        for (let j = 0; j < 20; j++) {
            box(metal, maroon, -2.682 + j * 0.259, 3.612 - j * 0.164, 1.043, 0.283, 0.053, 1.332);
        }

        for (const z of [0.397, 1.721]) {
            for (const h of [0, 0.931]) {
                rod(metal, maroon, [-2.839, 3.694 + h, z], [2.442, 0.383 + h, z], 0.086);
            }

            for (let j = 0; j < 6; j++) {
                box(metal, maroon, -2.839 + j * 1.056, 4.161 - j * 0.662, z, 0.048, 0.963, 0.061);
            }
        }

        box(metal, maroon, -3.722, 4.618, 1.727, 1.825, 0.091, 0.092);
    });
};

export const buildInstitute = (builder, b) => {
    const xy = b.loops[0];

    const corners = indices =>
        indices.map(i => builder.f.local(xy[i * 2] / 10, xy[i * 2 + 1] / 10));

    const main = corners([3, 4, 5, 6]);

    buildArcadeShell(builder, main, 21.528, concrete, (i, w, base, a) => {
        const short = i % 2 === 0;

        casements(builder, 0, 0.089, w, 6, {
            base: 1.415,
            h: 3.231,
            tint: concrete,
            tile: wallFinish.slab,
            kind: wallStyle.transom,
            width: short ? 1.884 : 2.616,
            n: short ? 6 : 20,
            height: 1.777,
            cap: 0.687,
            plinth: 0x9a_91_80,
        });

        builder.box(builder.matte, brick, 0, 21.126, 0.165, w + 0.039, 0.714, 0.172);
        builder.box(builder.metal, metalwork, 0, 21.552, 0.152, w + 0.113, 0.136, 0.312);

        if (i === 1) {
            const x = (main[1][0] + main[2][0]) * 0.5;
            const z = (main[1][1] + main[2][1]) * 0.5;

            entrance(builder, (u, v) =>
                builder.ground(
                    x + u * Math.cos(a) - v * Math.sin(a),
                    z + v * Math.cos(a) + u * Math.sin(a),
                ),
            );
        }

        if (i === 0) {
            for (const s of [-1, 1]) {
                builder.box(builder.matte, brick, 6.389 * s, 10.648, 0.152, 0.734, 21.328, 0.231);
            }
        }
    });

    wing(builder, corners([11, 0, 1, 8, 9, 10]));

    buildArcadeShell(builder, corners([1, 2, 7, 8]), 5.117, brick, (i, w) => {
        if (i % 2 !== 0) {
            return;
        }

        buildShopBay(builder, 0, 0.115, w - 0.951, 0.783, 2.832, {
            n: 9,
            door: i === 0 ? 3 : -1,
            leaves: 2,
            frame: metalwork,
            id: 25,
        });

        for (const s of [-1, 0, 1]) {
            builder.box(builder.matte, brick, s * 4.311, 2.031, 0.252, 0.568, 4.113, 0.612);
        }

        if (i === 0) {
            buildStoop(builder, 0, 0.174, 6.951, 0.772, 3, 0.134, 0.731);
        }
    });
};
