import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildConcreteFrame} from '../../../../city/architecture/concrete-frame.js';
import {buildConstructionSite} from '../../../../city/infrastructure/construction/site-fixtures.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {
    getCosmicQuarterShellHeight,
    cosmicQuarterPinkBlocks,
    cosmicQuarterSite,
    COSMIC_QUARTER_ROTATION,
} from './cosmic-quarter-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const rose = 0xe3_b7_ae;
const plum = 0xcd_93_8c;
const edge = 0xd9_a2_97;
const brick = 0xb1_7b_76;
const rail = 0x5b_47_43;
const deck = 0x99_8e_84;
const light = 0xe3_dd_d3;
const grey = 0x53_5f_64;
const brown = 0x78_50_4a;
const h = 3.022;
const y = 4.064;
const base = y + h;
const sash = {kind: wallStyle.vacant, tile: wallFinish.render};

const roseWindows = (builder, w, count, levels, offset, seed, end, side) => {
    const {box, metal, matte, level} = builder;

    const gap = 0.314,
        s = (w - 2 * gap) / count;

    const row = levels - offset;
    const lo = offset === 2 ? base : y + h * (offset - 1);
    const top = lo + h * row;

    const panel = (x, n, width, height, tint, tile = wallFinish.render) => {
        buildElevation(builder, {
            ...sash,
            x,
            z: 0.022,
            base: lo,
            w: n * s,
            h,
            n,
            rows: row,
            width,
            height,
            color: tint,
            tile,
            seed,
        });
    };

    if (end) {
        panel(-1.5 * s, 1, s * 0.604, 2.185, rose);
        panel(1.5 * s, 1, s * 0.604, 2.185, rose);
        panel(0, 2, 0, 0, rose, wallFinish.render);
    } else {
        panel(0, count, Math.min(s * 0.76, 2.333), 2.245, rose);
    }

    for (const sign of [-1, 1]) {
        box(
            matte,
            rose,
            sign * (w - gap) * 0.5,
            (lo + top) * 0.5,
            0.034,
            gap + 0.017,
            top - lo,
            0.11,
        );
    }

    const ends = levels >= 16 && end;
    level(727);

    for (let j = 1; j < count; j++) {
        const u = s * (j - count * 0.5);

        box(
            matte,
            end || j % 2 === 0 ? edge : plum,
            u,
            (lo + top) * 0.5,
            0.073,
            j % 2 ? 0.191 : 0.371,
            top - lo,
            0.191,
        );
    }

    for (let k = 1; k < row; k++) {
        const v = lo + h * k;

        if (ends && k !== row - 6 && k !== row - 3 && k % 3) {
            continue;
        }

        box(matte, end ? edge : plum, 0, v, 0.078, w - 0.107, end ? 0.214 : 0.163, 0.147);
    }

    if (side && !end) {
        for (let i = 1; i < count - 1; i += 4) {
            const mid = s * (i + 0.989 - count * 0.5);
            const phase = (Math.floor(i * 0.25) + side) % 3;

            for (let j = 2 + phase; j < Math.min(levels - 1, 12); j += 3) {
                const x = mid + ((j + side) % 2 ? 0.456 : -0.456);

                for (let k = j; k < j + 2 && k < Math.min(levels - 1, 13); k++) {
                    const v = y + h * (k - 1) + 0.143;
                    box(matte, plum, x, v, 0.711, 3.012, 0.179, 1.426);
                    box(metal, brown, x, v + 0.114, 0.719, 3.043, 0.051, 1.401);
                    level(391);
                    box(metal, rail, x, v + 1.172, 1.376, 2.992, 0.056, 0.067);
                    box(metal, brown, x, v + 0.243, 1.376, 2.992, 0.064, 0.046);

                    for (const a of [-1, 1]) {
                        box(metal, rail, x + a * 1.443, v + 0.687, 1.366, 0.063, 1.046, 0.065);
                        box(metal, rail, x + a * 1.447, v + 1.175, 0.747, 0.054, 0.054, 1.287);

                        if (k === j) {
                            box(metal, rail, x + a * 1.442, v + 2.06, 1.371, 0.053, 1.963, 0.06);
                        }
                    }

                    level(185);

                    for (let index = 0; index < 10; index++) {
                        box(
                            metal,
                            rail,
                            x + (index - 4.5) * 0.255,
                            v + 0.703,
                            1.376,
                            0.026,
                            0.966,
                            0.037,
                        );
                    }

                    level(727);
                }
            }
        }
    }

    level();
};

const insulation = (builder, w, n, seed, end) => {
    const {box, metal, matte, level} = builder;
    const a = Math.round(seed * 136) % 3;
    let color;

    if (end || a === 2) {
        color = 0xe7_e4_dc;
    } else {
        color = a === 0 ? 0xc6_ad_67 : 0xc9_b4_72;
    }

    const m = Math.max(2, Math.round(n * 0.718)),
        pitch = (w - 0.826) / m;

    buildElevation(builder, {
        ...sash,
        w,
        x: 0,
        z: 0.021,
        h,
        base: y,
        n: Math.max(3, n),
        rows: 1,
        width: 1.955,
        height: 1.726,
        color,
        tile: end ? wallFinish.whiteBrick : wallFinish.pebble,
        seed: seed + 0.041,
    });

    box(builder.concrete, 0xa8_9b_80, 0, 1.485, -0.095, w, 5.151, 0.179);
    box(matte, deck, 0, base - 0.162, 0.093, w, 0.265, 0.123);

    for (let i = 0; i < m; i++) {
        const u = (i + 0.5 - m * 0.5) * pitch;
        const blind = (a + i) % 5 === 0;
        const door = (a + i) % 4 === 0;
        const x0 = blind ? 1.634 : 0.753;
        box(builder.concrete, color, u, 1.373, 0.081, pitch, 5.058, 0.175);
        box(builder.matte, grey, u, 1.853, 0.203, pitch - x0, 3.41, 0.138);
        box(builder.glass, 0x35_44_4a, u, 1.861, 0.287, pitch - x0 - 0.163, 3.202, 0.061);
        level(304);
        const v = door ? 1.236 : 1.708;

        for (const dir of [-1, 1]) {
            box(metal, rail, u + dir * (pitch - x0) * 0.235, v, 0.312, 0.063, 2 * v, 0.075);

            box(
                matte,
                0x85_85_85,
                u + dir * (pitch - x0) * 0.504,
                1.838,
                0.357,
                0.076,
                3.412,
                0.097,
            );

            box(metal, grey, u + dir * pitch * 0.5, 5.57, 0.178, 0.057, 3.089, 0.079);

            for (let j = 0; j < 4; j++) {
                box(
                    metal,
                    0x4a_4b_41,
                    u + dir * pitch * 0.5,
                    4.311 + j * 0.722,
                    0.237,
                    0.119,
                    0.1,
                    0.047,
                );
            }
        }

        box(metal, grey, u, 2.501, 0.312, pitch - x0, 0.058, 0.116);

        if (door) {
            box(matte, 0x64_4d_43, u, 0.198, 0.257, pitch - 0.331, 0.315, 0.746);
            box(matte, 0x95_77_69, u, 0.273, 0.609, pitch - 0.57, 0.163, 0.239);
        }

        level();
    }
};

const roseTower = builder => {
    const {box, metal, matte, level, pose} = builder;

    for (const [x, z, u, v, n] of cosmicQuarterPinkBlocks) {
        const t = getCosmicQuarterShellHeight(n);
        const cx = (x + u) * 0.5;
        const cz = (z + v) * 0.5;

        const dx = u - x,
            dz = v - z;

        box(matte, brick, cx, t * 0.5 - 0.627, cz, dx - 0.081, t + 1.168, dz - 0.081);
        box(matte, edge, cx, t - 0.157, cz, dx + 0.049, 0.347, dz + 0.049);
        box(metal, 0x76_6c_69, cx, t + 0.071, cz, dx + 0.173, 0.11, dz + 0.171);
        level(1084);

        if (dx > 28 || dz > 41) {
            for (const e of [-1, 1]) {
                const a = cx + (dx > 28 ? e * 18 : 0),
                    b = cz + (dz > 41 ? e * 11 : 0);

                box(builder.concrete, light, a, t + 1.373, b, 5.329, 2.559, 5.865);
                box(metal, grey, a, t + 2.727, b, 5.642, 0.176, 6.027);
                box(metal, grey, a + 1.33, t + 3.683, b - 0.554, 1.626, 1.788, 1.46);
            }
        }

        level();
    }

    const face = (x, z, a, w, n, levels, seed, end = false, side = 0, from = 2) => {
        pose(x, 0, z, a, () => {
            if (from === 2) {
                insulation(builder, w, n, seed, end);
            }

            roseWindows(builder, w, n, levels, from, seed, end, side);
        });
    };

    face(0, -46.119, PI, 87.612, 26, 12, 0.471, false, 1);
    face(0, -31.49, 0, 58.556, 18, 12, 0.821, false, 3);

    for (const e of [-1, 1]) {
        const count = e < 0 ? 16 : 17,
            x = e * 36.542;

        face(x, 46.085, 0, 14.53, 4, count, 0.342 + e * 0.083, true);
        face(x, -2.115, PI, 14.53, 4, count, 0.597, true, 0, 12);
        face(e * 43.806, -24.117, -e * half, 44.004, 14, 12, 0.37 + e * 0.081, false, e + 2);
        face(e * 43.806, 21.985, -e * half, 48.2, 15, count, 0.471 + e * 0.046, false, 4 + e);
        face(e * 29.277, 21.985, e * half, 48.2, 15, count, 0.561 + e * 0.131, false, 3 + e);
        face(e * 29.277, -16.803, e * half, 29.375, 9, 12, 0.243 + e * 0.201);
    }

    // a one-storey sawtooth gallery closes the front of the courtyard
    box(matte, rail, 0, 1.843, 38.591, 33.58, 5.744, 14.681);
    box(metal, grey, 0, 4.772, 38.583, 33.917, 0.166, 14.96);
    const run = 33.57 / 9;

    for (let i = 0; i < 9; i++) {
        const x = (i - 4) * run;
        box(builder.glass, 0x63_4f_4a, x, 2.205, 45.213, run + 0.026, 4.153, 0.138);

        box(
            builder.corrugated,
            i % 4 ? 0xb6_74_61 : 0x96_50_45,
            x + 0.276,
            2.239,
            46.001,
            run - 0.329,
            4.699,
            0.202,
            -0.197,
        );

        box(metal, brown, x + run * 0.49, 2.282, 46.117, 0.151, 4.727, 0.981);
        box(metal, brick, x + 0.177, 4.611, 46.232, run, 0.231, 0.734, -0.154);
        level(318);

        box(
            builder.lamp,
            builder.light(0xff_df_ae, 0.516),
            x + 1.458,
            3.848,
            46.467,
            0.118,
            0.328,
            0.085,
        );

        level();
    }
};

const siteSigns = builder => {
    const blue = builder.graphic(
        'Вывеска Космический квартал',
        1536,
        256,
        (ctx, w, canvasHeight) => {
            const gradient = ctx.createLinearGradient(0, 0, w, canvasHeight);
            gradient.addColorStop(0, '#136cce');
            gradient.addColorStop(1, '#06458f');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, w, canvasHeight);
            ctx.strokeStyle = '#7dbdea';
            ctx.lineWidth = 2.7;

            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.ellipse(1116, 218, 360 + i * 38, 85 + 0.41 * i * 25, -0.667, 0, Math.PI * 2);
                ctx.stroke();
            }

            for (const [x, z, r] of [
                [1058, 158, 9],
                [1344, 183, 16],
                [927, 170, 7],
                [1061, 224, 6],
            ]) {
                ctx.fillStyle = '#ffede0';
                ctx.beginPath();
                ctx.arc(x, z, r, 0, PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = '#fff';
            ctx.font = '400 41px Arial';
            ctx.fillText('Жилой комплекс', 63, 79);
            ctx.font = 'bold 92px Arial';
            ctx.fillText('Космический квартал', 58, 178, 834);
            ctx.font = 'bold 54px Arial';
            ctx.fillText('самолет', 1284, 136, 183);
        },
    );

    const caution = builder.graphic('Въезд стройплощадка', 474, 288, (ctx, w, canvasHeight) => {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, w, canvasHeight);
        ctx.fillStyle = '#cb2b20';
        ctx.fillRect(6, 5, w - 12, 79);
        ctx.font = 'bold 55px Arial';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fff';
        ctx.fillText('ВНИМАНИЕ', w * 0.5, 66);
        ctx.fillStyle = '#151b1c';
        ctx.font = 'bold 48px Arial';
        ctx.fillText('СТРОЙПЛОЩАДКА', w * 0.5, 148, w - 29);
        ctx.font = 'bold 34px Arial';
        ctx.fillText('ПОСТОРОННИМ ВХОД', w * 0.5, 205, w - 31);
        ctx.fillText('ЗАПРЕЩЁН', w * 0.5, 257);
    });

    builder.level(277);

    for (const [x, z, a] of [
        [-0.35, 94.443, 0.00142],
        [77.55, 94.189, 0],
        [0.552, -51.306, PI],
        [104.802, -11.731, -1.606],
    ]) {
        const siteSignsY = builder.ground(x, z) + 1.263;
        builder.box(builder.metal, 0x35_3b_3b, x, siteSignsY, z, 11.177, 1.891, 0.071, a);

        builder.panel(
            blue,
            0xff_ff_ff,
            x - 0.055 * Math.sin(a),
            siteSignsY,
            z + 0.055 * Math.cos(a),
            11.068,
            1.815,
            a,
        );
    }

    for (const [x, z, a] of [
        [47.341, 94.484, 0],
        [-50.306, -51.199, PI],
        [65.698, 94.268, 0],
        [-14.376, -109.353, -0.615],
    ]) {
        builder.panel(caution, 0xff_ff_ff, x, builder.ground(x, z) + 1.448, z, 1.371, 0.829, a);
    }

    builder.level();
};

const auxiliary = (builder, building) => {
    const {box, metal, matte, level} = builder;
    const {w} = building;
    const d = building.l;
    const substation = building.id === 4061;
    const auxiliaryHeight = substation ? 3.519 : 6.108;

    box(
        builder.corrugated,
        substation ? 0xab_74_50 : 0xc4_c7_c3,
        0,
        auxiliaryHeight * 0.5 - 0.53,
        0,
        w,
        auxiliaryHeight + 1.044,
        d,
    );

    box(metal, grey, 0, auxiliaryHeight, 0, w + 0.279, 0.183, d + 0.317);

    for (const e of [-1, 1]) {
        builder.pose(0, 0, d * 0.5 * e, e < 0 ? PI : 0, () => {
            if (substation) {
                for (const s of [-1, 1]) {
                    box(matte, grey, s * 1.838, 1.307, 0.09, 2.556, 2.602, 0.153);
                    box(metal, rail, s * 1.838, 2.299, 0.181, 1.983, 0.387, 0.058);
                    box(metal, 0xe6_be_3d, s * 1.838 + 0.594, 1.524, 0.182, 0.238, 0.243, 0.047);
                    level(193);

                    for (let i = 0; i < 4; i++) {
                        box(metal, deck, s * 1.838, 2.18 + 0.079 * i, 0.217, 1.952, 0.032, 0.051);
                    }

                    level();
                }
            } else {
                box(metal, grey, 0, 2.962, 0.063, w, 0.162, 0.227);

                for (let i = 0; i < 8; i++) {
                    const x = ((i - 3.5) * w) / 8;
                    box(metal, grey, x - 1.383, 3.019, 0.044, 0.116, 6.1, 0.138);

                    for (let j = 0; j < 2; j++) {
                        const innerY = 1.553 + 3.014 * j;

                        if (i === 1 && !j) {
                            box(metal, 0x31_46_62, x, 1.168, 0.064, 1.063, 2.307, 0.148);
                            box(metal, grey, x, 2.486, 0.473, 1.875, 0.103, 1.098);
                        } else {
                            box(metal, light, x, innerY, 0.062, 1.413, 1.356, 0.136);
                            box(builder.glass, 0x3e_4c_5a, x, innerY, 0.138, 1.228, 1.172, 0.043);
                            box(metal, light, x, innerY, 0.179, 0.067, 1.197, 0.042);
                        }
                    }
                }
            }
        });
    }
};

const parkingFrame = (builder, building) => {
    const length = building.w;

    builder.pose((length - 91.677) * 0.5, 0.654, 0, 0, () => {
        buildConcreteFrame(builder, 91.677, building.l, 5, {
            garage: true,
            top: true,
            works: 1,
            trim: 0x88_56_4a,
        });
    });

    const x = -45.839;
    const l = length - 91.677;
    builder.box(builder.concrete, 0xa9_a2_9a, x, 2.556, 0, l, 8.448, building.l);
    builder.box(builder.metal, grey, x, 6.791, 0, l + 0.189, 0.267, building.l + 0.395);

    for (const e of [-1, 1]) {
        for (let i = 0; i < 7; i++) {
            const u = x + ((i - 3) * l) / 7;

            builder.box(
                builder.corrugated,
                i % 3 === 0 ? 0x65_6c_69 : grey,
                u,
                1.594,
                e * building.l * 0.5,
                5.322,
                5.422,
                0.183,
            );
        }
    }
};

export const registerCosmicQuarterSites = (site, block) => {
    block(4087, roseTower, COSMIC_QUARTER_ROTATION, 1856);
    block(4142, parkingFrame, 0, 1207);

    for (const id of [4021, 4061]) {
        block(id, auxiliary, 0, 648);
    }

    const origin = createSiteFrame(...cosmicQuarterSite.origin);
    buildConstructionSite(site, origin, cosmicQuarterSite, 171);
    site(origin, siteSigns, 471, 119);
};
