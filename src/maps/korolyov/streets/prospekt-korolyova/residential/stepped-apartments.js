import {Color} from 'three';

import {
    buildCondenser,
    buildTowerRoof,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {openBay} from '../../../../../city/architecture/apartments/ribbon-balconies.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';

import {
    STEPPED_BLOCK_BASE_HEIGHT,
    STEPPED_BLOCK_ROOF_HEIGHT,
    STEPPED_BLOCK_FLOOR_HEIGHT,
} from './stepped-blocks-plan.js';

const {PI} = Math,
    crown = STEPPED_BLOCK_ROOF_HEIGHT - 1.316;

const putty = 0xc6_be_b0;
const iron = 0x5c_55_4f;
const chalk = 0xeb_ea_e5;

const panels = {
    tile: wallFinish.squares,
    h: STEPPED_BLOCK_FLOOR_HEIGHT,
    base: STEPPED_BLOCK_BASE_HEIGHT,
    rows: 8,
    kind: wallStyle.panel,
    color: 0xe9_ef_f5,
};

const sunlit = new Color(0xff_fb_f4).multiplyScalar(1.088);

// the space banner is on the west wall overlooking the boulevard, above the single-storey annex
const spaceWall = (builder, d) => {
    const artwork = builder.graphic('Выезд в космос', 675, 1536, (ctx, w, h) => {
        ctx.drawImage(builder.w.orbital, 356, 1, 660, 1534, 0, 0, w, h);
        const mist = ctx.createLinearGradient(0, 0, w, h);
        mist.addColorStop(0, 'rgba(63,80,138,.84)');
        mist.addColorStop(0.63, 'rgba(112,164,215,.6)');
        mist.addColorStop(1, 'rgba(80,129,186,.48)');
        ctx.fillStyle = mist;
        ctx.fillRect(0, 0, w, h);
        ctx.save();
        ctx.strokeStyle = 'rgba(236,245,247,.71)';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(709, 1128);
        ctx.bezierCurveTo(64, 962, 12, 722, 354, 528);
        ctx.stroke();
        ctx.translate(367, 522);
        ctx.rotate(-0.43);
        ctx.fillStyle = '#d3e2ea';
        ctx.beginPath();
        ctx.ellipse(0, 0, 36, 13, 0, 0, 2 * PI);
        ctx.fill();

        for (const s of [-1, 1]) {
            ctx.fillRect(-6, s * 17 - 12, 16, 24);
        }

        ctx.restore();
        ctx.save();
        ctx.font = '900 62px Arial';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fffbf1';
        ctx.shadowColor = '#172336';
        ctx.shadowBlur = 6;
        ctx.fillText('КОРОЛЁВ', 216, 134, 296);
        ctx.fillStyle = '#344d81';
        ctx.fillRect(139, 91, 67, 81);
        ctx.fillStyle = '#ea5a57';
        ctx.fillRect(139, 162, 67, 10);
        ctx.fillStyle = '#eee';
        ctx.beginPath();
        ctx.arc(172, 134, 22, 0, 2 * PI);
        ctx.fill();
        ctx.strokeStyle = '#eee';
        ctx.lineWidth = 3.61;
        ctx.beginPath();
        ctx.ellipse(174, 132, 34, 13, -1.03, 0, 2 * PI);
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.font = 'bold 50px Georgia';

        for (const [i, t] of ['ЗДЕСЬ', 'НАЧИНАЕТСЯ ДОРОГА', 'В КОСМОС'].entries()) {
            ctx.fillText(t, w * 0.5, 261 + i * 66, w * 0.827);
        }

        ctx.restore();

        for (let i = 1; i < 4; i++) {
            ctx.fillStyle = 'rgba(103,114,116,.26)';
            ctx.fillRect(Math.floor((w * i) / 4), 0, 1.3, h);
        }
    });

    artwork.map.anisotropy = 6;
    artwork.emissiveIntensity = 0.024;

    builder.panel(
        artwork,
        0xff_ff_ff,
        0,
        (STEPPED_BLOCK_BASE_HEIGHT + STEPPED_BLOCK_ROOF_HEIGHT) * 0.5,
        0.086,
        d - 0.193,
        STEPPED_BLOCK_ROOF_HEIGHT - STEPPED_BLOCK_BASE_HEIGHT - 0.357,
    );

    builder.level(245);

    for (const s of [-1, 1]) {
        builder.box(
            builder.metal,
            putty,
            s * (d * 0.5 - 0.071),
            (STEPPED_BLOCK_BASE_HEIGHT + STEPPED_BLOCK_ROOF_HEIGHT) * 0.5,
            0.059,
            0.063,
            STEPPED_BLOCK_ROOF_HEIGHT - STEPPED_BLOCK_BASE_HEIGHT - 0.094,
            0.095,
        );

        for (let i = 0; i < 41; i++) {
            const y = STEPPED_BLOCK_BASE_HEIGHT + 0.5 + i * 0.574;
            builder.box(builder.metal, iron, s * (d * 0.5 - 0.088), y, 0.112, 0.129, 0.072, 0.077);
        }
    }

    builder.level();
};

const crownBand = (builder, w, seed, n, col) => {
    buildElevation(builder, {
        w,
        n,
        base: crown,
        rows: 1,
        h: STEPPED_BLOCK_ROOF_HEIGHT - crown,
        width: 0,
        tile: wallFinish.painted,
        kind: wallStyle.cornice,
        seed: seed + 0.2822,
        color: col,
    });

    builder.box(
        builder.metal,
        iron,
        0,
        STEPPED_BLOCK_ROOF_HEIGHT + 0.013,
        0.037,
        w + 0.118,
        0.12,
        0.17,
    );
};

const avenueWall = (builder, w, id, seed) => {
    const count = [w > 55 ? 18 : 16, 14, 12, 14][id],
        step = w / count;

    crownBand(builder, w, seed, count, sunlit);

    for (let j = 0; j < count; j++) {
        const u = (j + 0.5 - count * 0.5) * step;

        const index = j % 7,
            wide = index === 2 || index === 6;

        const options = {
            ...panels,
            x: u,
            w: step,
            width: wide ? 2.176 : 1.482,
            height: 1.494,
            seed: seed + j * 0.03691,
        };

        if (index === 3) {
            // a horizontal landing window interrupts the rhythm of the tripartite sashes
            buildElevation(builder, {
                ...options,
                kind: wallStyle.landing,
                width: 2.324,
                height: 0.814,
            });
        } else {
            buildElevation(builder, options);
        }

        if ((j + id) % 4 === 1) {
            const k = 1 + Math.floor((seed * 125.43 + j * 7.223 + id * 11.37) % 6);
            const s = j % 3 === 0 ? 1 : -1;

            buildCondenser(
                builder,
                u + step * (wide ? 0.366 : 0.333) * s,
                STEPPED_BLOCK_BASE_HEIGHT + STEPPED_BLOCK_FLOOR_HEIGHT * k + (wide ? 0.329 : 1.253),
                0.12,
                -s,
                0.804,
            );
        }

        if (id === 1 && j === count - 3) {
            buildCondenser(builder, u, STEPPED_BLOCK_BASE_HEIGHT + 0.514, 0.097, 1, 1.029);
        }

        if (index === 3) {
            builder.level(269);

            for (let i = 0; i < 8; i++) {
                const y = STEPPED_BLOCK_BASE_HEIGHT + i * STEPPED_BLOCK_FLOOR_HEIGHT + 0.91;
                builder.box(builder.metal, 0x95_93_91, u, y, 0.059, 2.426, 0.056, 0.197, 0, 0.134);
                builder.box(builder.matte, 0xc0_be_ba, u, y - 0.033, 0.033, 2.478, 0.098, 0.073);
            }

            builder.level();
        }
    }

    builder.level(289);

    for (let j = 1; j <= 7; j++) {
        const y = STEPPED_BLOCK_BASE_HEIGHT + STEPPED_BLOCK_FLOOR_HEIGHT * j;
        builder.box(builder.matte, 0xb7_b5_af, 0, y, 0.004, w, 0.042, 0.016);

        if (j === 5 || j === 6) {
            const x = w * (seed - 0.5) * 0.381 + w * 0.162;
            builder.box(builder.matte, 0x8e_87_82, x, y, 0.01, w * 0.196, 0.079, 0.031);
        }
    }

    builder.level();
};

// each stack can have several unglazed balconies, with the original inner wall still visible
const gallery = (builder, u, x, w, seed, side) => {
    const {box, metal, matte} = builder;
    const depth = side ? 1.013 : 1.327;
    const q = (Math.floor(seed * 53_802.514) + x * 31) % 71;

    let openings;

    if (q % 5 === 1) {
        openings = [(q % 6) + 1];
    } else if (q % 4 === 0) {
        openings = [0, 7];
    } else {
        openings = q % 3 === 1 ? [q % 7] : [];
    }

    const block = {
        width: w - 0.064,
        w,
        h: STEPPED_BLOCK_FLOOR_HEIGHT,
        height: STEPPED_BLOCK_FLOOR_HEIGHT - 1.104,
        tile: wallFinish.rib,
        color: chalk,
        kind: wallStyle.retrofit,
    };

    builder.pose(u, 0, depth, 0, () => {
        let start = 0;

        for (const k of [...openings, 8]) {
            if (k > start) {
                buildElevation(builder, {
                    ...block,
                    rows: k - start,
                    base: STEPPED_BLOCK_BASE_HEIGHT + STEPPED_BLOCK_FLOOR_HEIGHT * start,
                    seed: seed + start * 0.2337,
                });
            }

            if (k === 8) {
                break;
            }

            builder.pose(
                0,
                STEPPED_BLOCK_BASE_HEIGHT + k * STEPPED_BLOCK_FLOOR_HEIGHT,
                0,
                0,
                () => {
                    box(
                        matte,
                        0x4c_49_46,
                        0,
                        STEPPED_BLOCK_FLOOR_HEIGHT * 0.5,
                        -depth - 0.073,
                        w + 0.124,
                        STEPPED_BLOCK_FLOOR_HEIGHT + 0.08,
                        0.087,
                    );

                    box(
                        matte,
                        0x84_79_70,
                        0,
                        STEPPED_BLOCK_FLOOR_HEIGHT - 0.057,
                        -depth * 0.5,
                        w + 0.128,
                        0.133,
                        depth + 0.111,
                    );

                    if (!side) {
                        for (const s of [-1, 1]) {
                            box(
                                matte,
                                0x8c_82_7a,
                                s * w * 0.5,
                                STEPPED_BLOCK_FLOOR_HEIGHT * 0.5,
                                -depth * 0.57,
                                0.066,
                                STEPPED_BLOCK_FLOOR_HEIGHT,
                                depth * 0.924,
                            );
                        }
                    }

                    openBay(
                        builder,
                        w - 0.088,
                        STEPPED_BLOCK_FLOOR_HEIGHT,
                        0xb8_b6_b3,
                        seed + 0.4371 * k,
                        depth,
                        0xb5_ab_9e,
                    );
                },
            );

            start = k + 1;
        }

        if (side) {
            builder.pose(w * 0.5 * side, 0, -depth * 0.5, -side * PI * 0.5, () => {
                buildElevation(builder, {
                    ...block,
                    w: depth,
                    rows: 8,
                    base: STEPPED_BLOCK_BASE_HEIGHT,
                    width: depth - 0.101,
                    kind: wallStyle.return,
                    seed,
                });
            });
        } else {
            const k = x === 5 ? -1 : 1;

            box(
                matte,
                0xad_a7_9e,
                k * w * 0.5,
                (crown + STEPPED_BLOCK_BASE_HEIGHT) * 0.5,
                -0.172,
                0.092,
                crown - STEPPED_BLOCK_BASE_HEIGHT,
                0.349,
            );
        }

        box(
            metal,
            0x92_8e_84,
            -w * 0.5,
            (STEPPED_BLOCK_BASE_HEIGHT + crown) * 0.5,
            0.004,
            0.061,
            crown - STEPPED_BLOCK_BASE_HEIGHT,
            0.118,
        );

        for (const y of [STEPPED_BLOCK_BASE_HEIGHT, crown]) {
            box(matte, 0x98_94_8d, 0, y, -0.492 * depth, w + 0.129, 0.163, depth + 0.158);
            box(metal, iron, 0, y + 0.077, 0.069, w + 0.18, 0.034, 0.189, 0, 0.191);
        }

        if (!side && q % 5 === 1) {
            buildCondenser(
                builder,
                w * 0.217,
                STEPPED_BLOCK_BASE_HEIGHT + STEPPED_BLOCK_FLOOR_HEIGHT * 4.178,
                0.023,
                -1,
                0.726,
            );
        }

        builder.level(337);

        for (let i = 1; i < 8; i++) {
            const y = STEPPED_BLOCK_BASE_HEIGHT + i * STEPPED_BLOCK_FLOOR_HEIGHT;

            box(
                matte,
                i % 4 === 1 ? 0x98_93_88 : 0xbc_ba_b3,
                0,
                y,
                -0.057,
                w + 0.046,
                0.112,
                0.263,
            );

            if ((q + i) % 4 === 0) {
                box(metal, 0x9d_95_84, 0, y + 0.046, 0.14, w - 0.061, 0.036, 0.334, 0, 0.161);
            }
        }

        builder.level();
    });
};

const back = (builder, w, seed) => {
    const step = w / 12;
    crownBand(builder, w, seed, 12, chalk);

    for (let j = 0; j < 12; j++) {
        const x = (j + 0.5) * step - w * 0.5;
        const k = j % 6;
        const rand = seed + j * 0.6376;

        if (k === 2 || k === 3) {
            buildElevation(builder, {
                ...panels,
                x,
                w: step,
                width: k === 2 ? 1.542 : 1.396,
                height: 1.512,
                seed: rand,
            });

            if (k === 3 && rand % 1 > 0.536) {
                buildCondenser(
                    builder,
                    x - step * 0.302,
                    STEPPED_BLOCK_BASE_HEIGHT + STEPPED_BLOCK_FLOOR_HEIGHT * 3.47,
                    0.077,
                    -1,
                    0.734,
                );
            }

            builder.box(
                builder.matte,
                iron,
                x - step * 0.5,
                STEPPED_BLOCK_BASE_HEIGHT + 4 * STEPPED_BLOCK_FLOOR_HEIGHT,
                0.021,
                0.063,
                STEPPED_BLOCK_FLOOR_HEIGHT * 8,
                0.071,
            );

            for (let i = 1; i < 8; i++) {
                builder.box(
                    builder.matte,
                    i >= 5 ? iron : 0x9b_97_92,
                    x,
                    STEPPED_BLOCK_BASE_HEIGHT + STEPPED_BLOCK_FLOOR_HEIGHT * i,
                    0.02,
                    step,
                    0.074,
                    0.04,
                );
            }
        } else {
            let end;

            if (j === 0 || k === 4) {
                end = -1;
            } else {
                end = k === 1 || j === 11 ? 1 : 0;
            }

            gallery(builder, x, j, step, rand, end);
        }
    }
};

const blank = (builder, d, color, seed, repair, advert) => {
    buildElevation(builder, {
        ...panels,
        w: d,
        width: 0,
        n: 4,
        color,
        seed,
        tile: wallFinish.painted,
    });

    crownBand(builder, d, seed, 4, color);
    const paint = repair ? 0x54_54_50 : 0xc2_bd_b2;

    for (let j = 0; j < 8; j++) {
        const z = 0.032 + 0.001 * j;

        builder.box(
            builder.matte,
            repair || j > 2 ? paint : 0x97_91_8d,
            0,
            STEPPED_BLOCK_BASE_HEIGHT + STEPPED_BLOCK_FLOOR_HEIGHT * j,
            z,
            d,
            repair ? 0.087 : 0.052,
            0.062,
        );
    }

    for (const k of [-1, 0, 1]) {
        builder.box(
            builder.matte,
            paint,
            d * k * 0.25,
            (STEPPED_BLOCK_BASE_HEIGHT + crown) * 0.5,
            0.045,
            repair ? 0.086 : 0.056,
            crown - STEPPED_BLOCK_BASE_HEIGHT,
            0.067,
        );
    }

    if (advert) {
        spaceWall(builder, d);
    }
};

export const buildProspektSteppedApartments = (builder, house) => {
    const west = house.id === 64;

    for (const [i, [x, z, u, v]] of house.tiers.entries()) {
        const w = u - x;
        const d = v - z;
        const seed = 0.2994 + i * 0.01776 + (west ? 0.043 : 0);

        builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, 0, () => {
            buildTowerRoof(builder, w, d, STEPPED_BLOCK_ROOF_HEIGHT, seed, false);

            for (const s of [-1, 1]) {
                const mid = w * 0.25 * s;

                builder.box(
                    builder.concrete,
                    0xa9_a1_90,
                    mid,
                    STEPPED_BLOCK_ROOF_HEIGHT + 1.061,
                    0.776,
                    4.173,
                    2.157,
                    4.336,
                );

                builder.box(
                    builder.metal,
                    iron,
                    mid,
                    STEPPED_BLOCK_ROOF_HEIGHT + 2.174,
                    0.774,
                    4.449,
                    0.178,
                    4.591,
                );

                builder.box(
                    builder.matte,
                    0x69_5f_57,
                    mid,
                    STEPPED_BLOCK_ROOF_HEIGHT + 0.875,
                    2.977,
                    1.271,
                    1.803,
                    0.127,
                );

                const advert = west && i === 0 && s < 0;
                const fixed = !west && s > 0 && i !== 3;
                let tone;

                if (fixed) {
                    tone = 0xff_cd_38;
                } else {
                    tone = i === 2 ? 0xeb_eb_e8 : 0xe9_e6_de;
                }

                builder.pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () =>
                    blank(builder, d, tone, seed, (s < 0 && i !== 1) || fixed, advert),
                );
            }

            builder.pose(0, 0, -d * 0.5, PI, () => avenueWall(builder, w, i, seed));
            builder.pose(0, 0, d * 0.5, 0, () => back(builder, w, seed));
        });
    }
};
