import {siteLamp} from '../../furniture/fixture-parts.js';
import {buildAggregateHeap, buildConduits} from '../construction-materials.js';
import {buildTowerCrane} from '../tower-crane.js';
import {buildWheelLoader} from '../wheel-loader.js';

import {buildSiteCabin, buildPalletStack, buildConstructionFence} from './yard-equipment.js';

const iron = 0x33_3d_43,
    steel = 0x62_6c_6e;

const {PI} = Math;

const floodlight = (builder, x, z, a, h = 7.987) => {
    const {box, metal, matte, light, lamp, pose} = builder;

    pose(x, builder.ground(x, z), z, a, () => {
        box(metal, steel, 0, h * 0.5 - 0.071, 0, 0.146, h + 0.21, 0.146);
        box(builder.concrete, 0xa9_a4_98, 0, 0.284, 0, 0.564, 0.823, 0.563);
        box(metal, iron, 0, h - 0.553, 0, 1.53, 0.122, 0.144);

        for (const dir of [-1, 1]) {
            const u = 0.428 * dir;
            box(metal, iron, u, h - 0.179, 0, 0.639, 0.492, 0.172, -0.343 * dir, -0.62);

            box(
                lamp,
                light(0xff_ef_d9, 1.759),
                u + 0.034 * dir,
                h - 0.261,
                0.101,
                0.551,
                0.419,
                0.042,
                -0.343 * dir,
                -0.62,
            );
        }

        builder.level(208);
        box(metal, iron, 0, 0.941, 0.098, 0.329, 0.474, 0.213);

        builder.line(
            matte,
            iron,
            [
                [0.064, 1.076, 0.164],
                [0.119, 2.214, 0.176],
                [0.098, h * 0.583, 0.073],
                [0.094, h - 0.626, 0.119],
                [0.358, h - 0.466, 0],
            ],
            0.033,
        );

        builder.level();
    });
};

const xy = (x, z, y) => [x * 1.77 - z * 1.37, 0.68 * x + 0.942 * z - 1.778 * y];

const passport = (builder, project, x, z, a, w = 4.036) => {
    const {box, metal, panel, pose} = builder;
    const {name, subtitle, street, brand, paint = '#0873d6', sketch} = project;

    const art = builder.graphic(`Проект ${name}`, 864, 604, (ctx, width, h) => {
        const gradient = ctx.createLinearGradient(0, 0, width, h);
        gradient.addColorStop(0, paint);
        gradient.addColorStop(0.83, project.shade || '#14375f');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px Arial';
        ctx.fillText(`Паспорт объекта  ${name}`, 28, 58, 806);
        ctx.font = '23px Arial';
        ctx.fillText(subtitle, 28, 104, 794);
        ctx.fillText(`Московская область, Королёв, ${street}`, 28, 136, 806);
        ctx.font = 'bold 20px Arial';

        for (const [j, label] of ['Заказчик', 'Вид работ', 'Место строительства'].entries()) {
            const y = 207 + 96 * j;
            ctx.fillStyle = '#d2e7fa';
            ctx.fillText(label, 28, y, 249);
            ctx.fillStyle = '#fff';
            ctx.fillText([brand, 'Строительство', street][j], 28, y + 28, 241);
        }

        ctx.fillStyle = '#ddd7c8';
        ctx.fillRect(294, 174, 542, 332);
        ctx.save();
        ctx.beginPath();
        ctx.rect(294, 174, 542, 332);
        ctx.clip();
        ctx.translate(553, 387);

        const strip = (rows, color) => {
            ctx.fillStyle = color;
            ctx.beginPath();

            for (const row of rows) {
                ctx.lineTo(...xy(...row));
            }

            ctx.closePath();
            ctx.fill();
        };

        for (let i = 0; i < 394; i++) {
            const graphicX = 163 * Math.sin(i * 37.11),
                graphicZ = 136 * Math.sin(i * 31.09);

            if (Math.abs(graphicX) < 102 && Math.abs(graphicZ) < 70) {
                continue;
            }

            ctx.fillStyle = ['#7b9258', '#3d5a39', '#96a25b'][i % 3];
            ctx.beginPath();
            ctx.arc(...xy(graphicX, graphicZ, 2), 4 + (i % 7), 0, 2 * PI);
            ctx.fill();
        }

        strip(
            [
                [-186, 68, 0],
                [180, 68, 0],
                [180, 85, 0],
                [-186, 85, 0],
            ],
            '#737879',
        );

        for (const [sketchX, sketchZ, u, v, sketchHeight, tint] of sketch) {
            strip(
                [
                    [sketchX, v, 0],
                    [u, v, 0],
                    [u, v, sketchHeight],
                    [sketchX, v, sketchHeight],
                ],
                tint,
            );

            strip(
                [
                    [u, sketchZ, 0],
                    [u, v, 0],
                    [u, v, sketchHeight],
                    [u, sketchZ, sketchHeight],
                ],
                '#887974',
            );

            strip(
                [
                    [sketchX, sketchZ, sketchHeight],
                    [u, sketchZ, sketchHeight],
                    [u, v, sketchHeight],
                    [sketchX, v, sketchHeight],
                ],
                '#f7f1e4',
            );

            for (let y = 2; y < sketchHeight - 2; y += 3) {
                for (let l = sketchX + 1; l < u - 1; l += 4.5) {
                    strip(
                        [
                            [l, v, y],
                            [l + 2.7, v, y],
                            [l + 2.7, v, y + 2],
                            [l, v, y + 2],
                        ],
                        '#474c4e',
                    );
                }

                for (let l = sketchZ + 1; l < v - 2; l += 4.5) {
                    strip(
                        [
                            [u, l, y],
                            [u, l + 2.7, y],
                            [u, l + 2.7, y + 2],
                            [u, l, y + 2],
                        ],
                        '#454143',
                    );
                }
            }
        }

        ctx.restore();
        ctx.font = 'bold 33px Arial';
        ctx.fillStyle = 'white';
        ctx.fillText('›', 28, 564);
        ctx.textAlign = 'right';
        ctx.fillText(brand, 830, 565, 389);
    });

    pose(x, builder.ground(x, z), z, a, () => {
        const v = w * 0.695;

        for (const side of [-1, 1]) {
            box(metal, iron, w * 0.406 * side, 1.765, -0.116, 0.114, 3.892, 0.112);
        }

        box(metal, iron, 0, 2.463, 0, w + 0.097, v + 0.084, 0.136);
        panel(art, 0xff_ff_ff, 0, 2.462, 0.076, w, v);

        for (let i = 0; i < 3; i++) {
            box(metal, steel, 0, 2.463 + (i - 1) * v * 0.457, -0.086, w, 0.063, 0.078);
        }
    });
};

// the ventilating strip of the old precast fence has a real opening on both sides
const precast = builder => {
    const m = builder.graphic('Бетонная секция', 144, 192, (ctx, w, h) => {
        ctx.fillStyle = '#e2e4de';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 1111; i++) {
            ctx.fillStyle = i % 3 ? '#747f8321' : '#fffdee59';

            ctx.fillRect(
                (((7747 * i) % 877) * w) / 877,
                (((i * 1337) % 789) * h) / 789,
                1 + (i % 3),
                0.9 + (i % 2),
            );
        }

        const circle = (r, color) => {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, r, 0, Math.PI * 2);
            ctx.fill();
        };

        circle(54, '#b3bdb9');
        ctx.globalCompositeOperation = 'destination-out';
        circle(49, '#fff');
    });

    m.alphaTest = 0.51;
    return m;
};

const concreteFence = (builder, {points, high = 2.287, tint = 0x9c_c3_b4}) => {
    const {box, concrete, matte, pose, ground, level, panel} = builder;
    const head = precast(builder);

    for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1],
            [u, v] = points[i];

        const n = Math.max(1, Math.round(Math.hypot(u - x, v - z) / 2.968)),
            s = Math.hypot(u - x, v - z) / n;

        for (let j = 0; j < n; j++) {
            const t = (j + 0.5) / n;
            const a = x + (u - x) * t;
            const b = z + (v - z) * t;

            pose(a, ground(a, b), b, Math.atan2(v - z, u - x), () => {
                box(
                    concrete,
                    0xaa_b7_ac,
                    0,
                    (high - 0.716) * 0.5,
                    0,
                    s - 0.026,
                    high - 0.347,
                    0.137,
                );

                box(matte, tint, 0, high - 0.026, 0, s - 0.026, 0.103, 0.188);
                box(concrete, 0xc0_df_d6, -s * 0.5, high * 0.423, 0, 0.181, high * 1.178, 0.249);
                level(281);
                box(concrete, 0x82_96_8a, 0, 0.044, 0, s, 0.18, 0.216);
                box(matte, tint, 0, high - 0.533, 0, s, 0.118, 0.217);
                box(matte, tint, 0, high * 0.367, 0.081, 0.099, high - 0.45, 0.05);

                for (const e of [-1, 1]) {
                    box(
                        matte,
                        tint,
                        e * s * 0.439,
                        high * 0.371,
                        0.081,
                        0.124,
                        high - 0.488,
                        0.079,
                    );
                }

                const m = Math.max(2, Math.round(s / 0.331));

                for (let k = 0; k < m; k++) {
                    const innerX = s * ((k + 0.5) / m - 0.5);
                    const r = s / m;
                    panel(head, 0xb7_e6_d6, innerX, high - 0.272, 0.078, r + 0.006, 0.432);
                    panel(head, 0x7f_98_94, innerX, high - 0.272, -0.082, r + 0.006, 0.43, PI);
                }

                level();
            });
        }
    }
};

const fittings = (p, project) => {
    const {
        fences = [],
        cabins = [],
        stocks = [],
        lights = [],
        boards = [],
        machines = [],
        heaps = [],
        pipes = [],
    } = project;

    for (const item of fences) {
        if (item.slab) {
            concreteFence(p, item);
        } else {
            buildConstructionFence(p, item.points, {high: 2.283, ...item});
        }
    }

    for (const props of cabins) {
        buildSiteCabin(p, ...props);
    }

    for (const props of stocks) {
        buildPalletStack(p, ...props);
    }

    for (const [x, z, a, h] of lights) {
        siteLamp(p, x, z, a, {heads: 2, reach: 0.617, bulb: -0.19}, () =>
            floodlight(p, x, z, a, h),
        );
    }

    for (const props of boards) {
        passport(p, project, ...props);
    }

    for (const props of machines) {
        buildWheelLoader(p, ...props);
    }

    for (const props of heaps) {
        buildAggregateHeap(p, ...props);
    }

    for (const props of pipes) {
        buildConduits(p, ...props);
    }
};

export const buildConstructionSite = (site, origin, plan, radius = 96) => {
    site(origin, p => fittings(p, plan), 568, radius);

    if (plan.cranes?.length) {
        site(
            origin,
            p => {
                for (const props of plan.cranes) {
                    buildTowerCrane(p, ...props);
                }
            },
            1768,
            radius + 36,
        );
    }
};
