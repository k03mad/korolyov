import {buildYardBins} from '../../../../../city/furniture/covered-bins.js';
import {buildFenceSections} from '../../../../../city/furniture/panel-fence.js';
import {mat} from '../../../../../city/furniture/sports-ground.js';
import {random} from '../../../../../core/planar.js';
import {addFenceColliders} from '../../../buildings/courtyard-layout.js';

import {courtPaving} from './south-walks.js';

const sides = [-1, 1];
const steel = 0x9d_a0_a2;
const red = 0x99_4b_3a;
const light = 0xe7_e2_d8;
const court = [-63.69, -128.873, -45.273, -113.945];
const [x0, z0, x1, z1] = court;

export const cageEdges = [
    [x1, z1 - 4.323],
    [x1, z0],
    [x0, z0],
    [x0, z1],
    [x1, z1],
    [x1, z1 - 2.147],
];

export const goals = [
    [x0 + 0.888, -121.417, -Math.PI / 2, 1.323, 1.559, red],
    [x1 - 0.888, -121.417, Math.PI / 2, 1.323, 1.559, red],
    [-19.533, -54.246, Math.PI - 0.046695, 1.692, 1.957, light],
];

const waste = [-42.37, -123.073, Math.PI / 2];

const buildGoal = (builder, w, h, tone) => {
    const {box, metal, rod} = builder;
    box(metal, tone, 0, h, 0, 2 * w + 0.079, 0.077, 0.079);

    for (const s of sides) {
        const x = s * w;
        box(metal, tone, x, h * 0.5 - 0.028, 0, 0.074, h + 0.122, 0.074);
        rod(metal, tone, [x, h, 0], [x, 0.111, -0.757], 0.057);
        box(metal, tone, x, 0.115, -0.37, 0.058, 0.061, 0.785);

        if (tone === light) {
            for (let i = 0; i < 3; i++) {
                box(metal, 0x33_46_68, x, 0.281 + i * 0.685, 0, 0.083, 0.234, 0.083);
            }

            box(metal, 0x33_46_68, s * 0.781, h, 0, 0.412, 0.082, 0.088);
        }
    }

    box(metal, tone, 0, 0.113, -0.761, w * 2 + 0.053, 0.061, 0.059);
};

const buildBarSection = (builder, w) => {
    const {level, box, metal} = builder;

    for (const s of sides) {
        box(metal, steel, s * (w * 0.5 - 0.036), 1.653, 0, 0.076, 3.519, 0.077);
    }

    for (const y of [0.062, 1.748, 3.082, 3.385]) {
        box(metal, steel, 0, y, 0, w, 0.059, 0.064);
    }

    level(238);
    const n = Math.ceil(w / 0.152);

    for (let i = 1; i < n; i++) {
        box(metal, steel, (i / n - 0.5) * w, 1.695, 0, 0.028, 3.369, 0.024);
    }

    level();
};

const pitch = builder =>
    builder.graphic('komitetskaya-15-green', 542, 512, (ctx, w, h) => {
        const rand = random(3507);
        ctx.fillStyle = '#449882';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 4063; i++) {
            const x = rand() * w,
                y = rand() * h;

            const worn =
                y < 8 + rand() * 26 ||
                Math.hypot(x - 15, y - 13) < 42 + rand() * 54 ||
                Math.hypot(0.68 * (x - 238), y - h + 59) < 26 + rand() * 29;

            if (worn) {
                ctx.fillStyle = 'rgba(212,191,148,.245)';
            } else {
                ctx.fillStyle = rand() < 0.45 ? 'rgba(44,100,83,.109)' : 'rgba(134,178,129,.089)';
            }

            ctx.beginPath();
            ctx.ellipse(x, y, 5 + rand() * 17, 3 + rand() * 10, rand() * Math.PI, 0, Math.PI * 2);
            ctx.fill();
        }
    });

export const buildBallCourts = builder => {
    mat(builder, ...court, 0xb6_ac_92);
    buildFenceSections(builder, cageEdges, 2.669, buildBarSection);
    mat(builder, -25.937, -66.491, -11.361, -52.754, 0xff_ff_ff, 0.034, pitch(builder));
    mat(builder, -15.977, -52.754, -11.361, -46.962, 0x44_98_82);

    for (const [x, z, a, w, h, tint] of goals) {
        builder.pose(x, builder.ground(x, z), z, a, () => buildGoal(builder, w, h, tint));
    }

    const [x, z, a] = waste;
    builder.pose(x, builder.ground(x, z), z, a, () => buildYardBins(builder));
};

export const placeBallCourts = (f, {block, tiles}, cover) => {
    addFenceColliders(f, block, cageEdges, 3.389);
    const {square} = courtPaving(f, tiles, cover);
    square(...court, 'earth');
    square(-25.937, -66.491, -11.361, -52.754, 2);
    square(-15.977, -52.754, -11.361, -46.962, 2);

    for (const [x, z, a, w, h] of goals) {
        block(
            f,
            x + 0.372 * Math.sin(a),
            z - 0.372 * Math.cos(a),
            2 * w + 0.093,
            0.824,
            h,
            'rail',
            a,
        );
    }

    block(f, waste[0], waste[1], 6.928, 2.572, 2.66, 'rail', waste[2]);
};
