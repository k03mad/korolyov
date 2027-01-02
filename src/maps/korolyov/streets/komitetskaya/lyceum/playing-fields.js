import {
    buildBasketballHoop,
    createFieldLines,
    mat,
} from '../../../../../city/furniture/sports-ground.js';
import {random} from '../../../../../core/planar.js';

import {
    pitch,
    basketball,
    volleyball,
    endLine,
    goalHalfWidth,
    basketPost,
    netEnd,
} from './playing-fields-plan.js';

const {PI} = Math;
const sides = [-1, 1];
const white = 0xe6_e1_d3;
const pale = 0xc9_c4_aa;
const iron = 0x46_54_53;

// вытоптанные пятна у ворот заметны даже когда нет меловой разметки
const turf = builder =>
    builder.graphic('komitetskaya-31-pitch', 384, 768, (ctx, w, h) => {
        const rand = random(7302);
        ctx.fillStyle = '#618146';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 5093; i++) {
            const x = rand() * w,
                y = rand() * h;

            const worn = Math.hypot(
                (x - w * 0.5) * 0.63,
                Math.abs(y - h * 0.5) - (endLine * h) / 74.6,
            );

            if (worn < 14 + 22 * rand()) {
                ctx.fillStyle = 'rgba(179,147,100,0.27)';
            } else {
                ctx.fillStyle = rand() < 0.5 ? 'rgba(75,90,52,0.18)' : 'rgba(144,152,83,0.19)';
            }

            ctx.beginPath();
            ctx.ellipse(x, y, 0.54 + rand() * 11, 0.61 + rand() * 9, rand() * PI, 0, 2 * PI);
            ctx.fill();
        }
    });

const buildGoal = (builder, dir) => {
    const {box, metal, rod, level, ground} = builder;

    const z = dir * endLine;
    const back = z + dir * 1.451;

    const top = ground(0, z) + 2.194;
    const span = goalHalfWidth;
    const width = span * 2;
    box(metal, white, 0, top, z, width + 0.086, 0.093, 0.095);

    for (const s of sides) {
        const x = s * span;
        const at = ground(x, z);
        const heel = ground(x, back) + 0.089;
        rod(metal, white, [x, at, z], [x, top, z], 0.089);
        rod(metal, white, [x, top, z], [x, top - 0.123, z + dir * 0.538], 0.064);
        rod(metal, white, [x, top - 0.123, z + dir * 0.538], [x, heel, back], 0.062);
        rod(metal, white, [x, at + 0.082, z], [x, heel, back], 0.068);
    }

    const p = (u, v) => [
        u,
        ground(u, back) + 0.093 + v * (top - 0.209 - ground(u, back)),
        back - v * 0.913 * dir,
    ];

    rod(metal, white, p(-span, 0), p(span, 0), 0.065);
    rod(metal, white, p(-span, 1), p(span, 1), 0.051);
    level(134);

    for (let i = 1; i < 25; i++) {
        const x = span * (i / 12.5 - 1);
        rod(builder.matte, pale, p(x, 0), p(x, 1), 0.009);
    }

    for (let i = 1; i < 13; i++) {
        rod(builder.matte, pale, p(-span, i / 13), p(span, i / 13), 0.009);
    }

    level();
};

const buildPitch = builder => {
    const {skin, ground} = builder;
    const surface = turf(builder);

    const rows = [];
    const outer = [];
    const inner = [];
    const hardEdge = [];
    const radius = 9.574;
    const run = 26.424;
    const half = 6.545;
    const length = run + radius;
    const width = half + radius;

    // один контур травы и узкие полосы грунта по его краю
    for (let i = 0; i <= 52; i++) {
        const z = length * Math.cos((PI * i) / 52);
        const t = Math.max(0, Math.abs(z) - run) / radius;
        const arc = Math.sqrt(Math.max(0, 1 - t * t));
        const reach = half + radius * arc;
        const row = [];

        for (let j = 0; j <= 21; j++) {
            const x = reach * (j / 10.5 - 1);

            row.push([
                x,
                ground(x, z) + 0.069,
                z,
                0.5 + (0.5 * x) / width,
                0.5 - (0.5 * z) / length,
            ]);
        }

        rows.push(row);

        for (const sign of sides) {
            const edge = (target, extra) => {
                const x = sign * (reach + extra * arc);
                const v = z + Math.sign(z) * extra * t;
                const point = [x, ground(x, v) + 0.066, v, x * 0.147, v * 0.147];

                if (sign > 0) {
                    target.push(point);
                } else {
                    target.unshift(point);
                }
            };

            edge(inner, -0.078);
            edge(outer, 1.779);
            edge(hardEdge, 2.025);
        }
    }

    skin(surface, 0xe5_ed_db, rows);

    for (const rim of [inner, outer, hardEdge]) {
        rim.push(rim[0]);
    }

    skin(builder.gravel, 0xaa_9e_7f, [inner, outer]);
    skin(builder.gravel, 0x94_88_67, [outer, hardEdge]);

    for (const dir of sides) {
        buildGoal(builder, dir);
    }
};

const buildBasketball = builder => {
    const {line, arc} = createFieldLines(builder, 0.087);
    mat(builder, -9.438, -17.671, 9.438, 17.671, 0x55_48_43, 0.056);
    line(-7.52, 0, 7.52, 0, 0.069, pale);
    arc(0, 0, 1.767, 0, 2 * PI, 0.067, pale);

    for (const s of sides) {
        buildBasketballHoop(builder, 0, s * basketPost, s, 0.041);

        const end = s * 14.146,
            key = s * 8.371;

        line(s * 7.52, -14.146, s * 7.52, 14.146, 0.061, pale);
        line(-7.52, end, 7.52, end, 0.061, pale);
        line(-2.436, key, 2.436, key, 0.066, pale);
        const start = s > 0 ? PI : 0;
        arc(0, key, 1.797, start, PI + start, 0.064, pale);
        arc(0, s * 12.623, 6.455, start, PI + start, 0.073, pale);

        for (const dir of sides) {
            line(dir * 2.436, key, dir * 2.436, end, 0.059, pale);
            line(dir * 6.455, s * 12.623, dir * 6.455, end, 0.073, pale);
        }
    }
};

const buildVolleyball = builder => {
    const {box, ground, metal, matte, level, line, rod} = builder;
    const paint = createFieldLines(builder, 0.081).line;
    mat(builder, -7.047, -9.935, 7.047, 9.935, 0x58_4d_45, 0.059);
    mat(builder, -13.636, -9.813, -7.092, 9.813, 0x9d_92_6e, 0.049);
    const edge = (x, h) => [x, ground(x, 0) + h + 0.137 * (x / netEnd) ** 2, 0];

    const cord = (h, color, width) => {
        const points = Array.from({length: 15}, (_, j) => edge(netEnd * (j / 7 - 1), h));
        line(matte, color, points, width, width);
    };

    for (const s of sides) {
        const x = netEnd * s;
        box(metal, iron, x, ground(x, 0) + 1.229, 0, 0.088, 2.83, 0.088);
        paint(-4.489, 9 * s, 4.489, 9 * s, 0.051, pale);
        paint(-4.489, 3 * s, 4.489, 3 * s, 0.051, pale);
        paint(4.489 * s, -9, 4.489 * s, 9, 0.051, pale);
    }

    paint(-4.489, 0, 4.489, 0, 0.051, pale);
    cord(2.283, white, 0.042);
    cord(1.34, iron, 0.022);
    level(159);

    for (let i = 1; i < 8; i++) {
        cord(1.34 + i * 0.117, iron, 0.014);
    }

    for (let i = -37; i <= 37; i++) {
        const x = i * 0.133;
        rod(matte, iron, edge(x, 1.332), edge(x, 2.278), 0.015);
    }

    level();
};

export const registerPlayingFields = (site, frame) => {
    site(frame(...pitch), buildPitch, 663, 45);
    site(frame(...basketball), buildBasketball, 521, 22);
    site(frame(...volleyball), buildVolleyball, 486, 16);
};
