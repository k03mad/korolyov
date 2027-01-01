import {buildElevation, wallStyle} from '../../../../../city/architecture/apartments/walls.js';

import {bayDepth, bayHalf, bevel} from './block-plan.js';

const trim = 0xf1_ee_e5;
const slate = 0x6f_70_72;
const sides = [-1, 1];

export const buildBayWindow = (builder, x, wall, top, isGlazed) => {
    const {box, metal, plaster, pose} = builder;
    const {base, h} = wall;

    const draw = (w, width) => {
        const high = base + 3 * h;
        const tint = isGlazed ? 0xb5_b6_b3 : trim;

        buildElevation(builder, {...wall, w, width, rows: 3, color: trim});

        buildElevation(builder, {
            ...wall,
            w,
            width: isGlazed ? w - 0.224 : width,
            base: high,
            color: tint,
            kind: wallStyle.sash,
            height: isGlazed ? 2.104 : 1.817,
        });

        box(builder.concrete, 0xb2_ac_9e, 0, -0.182, -0.056, w + 0.063, 1.486, 0.094);
        box(plaster, trim, 0, base - 0.041, 0.014, w + 0.087, 0.136, 0.17);

        for (let i = 0; i < 4; i++) {
            const floor = base + i * h;
            const y = floor + 0.791;
            const z = isGlazed && i === 3 ? 0.093 : 0.045;
            const span = isGlazed && i === 3 ? w - 0.22 : width;
            box(metal, slate, 0, y, 0.094, span + 0.142, 0.064, 0.186);
            box(metal, trim, 0, y + 1.285, z, span, 0.056, 0.064);

            if (width > 1.3) {
                box(metal, trim, 0, y + 0.831, z, 0.059, 1.683, 0.067);
            }

            for (const s of sides) {
                box(
                    plaster,
                    i === 3 ? tint : trim,
                    s * (span * 0.5 + 0.068),
                    y + 0.88,
                    0.016,
                    0.119,
                    1.874,
                    0.156,
                );
            }

            if (i < 3) {
                box(plaster, trim, 0, floor + h - 0.436, 0.011, w + 0.132, 0.118, 0.185);
                box(plaster, trim, 0, floor + h + 0.608, 0.032, w + 0.133, 0.124, 0.188);
            }
        }

        box(plaster, trim, 0, top - 0.312, 0.037, w + 0.139, 0.174, 0.159);
        box(metal, slate, 0, top - 0.128, 0.093, w + 0.18, 0.113, 0.244);
    };

    pose(x, 0, 0, 0, () => {
        pose(0, 0, bayDepth, 0, () => draw(bayHalf * 2, 1.764));

        for (const s of sides) {
            pose(
                s * (bayHalf + bevel * 0.5),
                0,
                bayDepth * 0.5,
                -s * Math.atan2(bayDepth, bevel),
                () => draw(Math.hypot(bevel, bayDepth), 0.796),
            );

            const u = s * (bayHalf + bevel);
            box(plaster, trim, u, top * 0.5 - 0.238, 0.019, 0.17, top + 0.483, 0.204);
            box(metal, 0x94_8f_88, u + s * 0.156, top * 0.5, 0.135, 0.095, top, 0.111);

            builder.skin(
                metal,
                slate,
                [
                    [
                        [s * (bayHalf + 0.138), top - 0.073, bayDepth + 0.218],
                        [u + s * 0.188, top - 0.078, -0.059],
                    ],
                    [
                        [0, top + 0.61, -0.255],
                        [s * 0.342, top + 0.61, -0.611],
                    ],
                ],
                s < 0,
            );
        }

        builder.skin(metal, slate, [
            [
                [-bayHalf - 0.137, top - 0.073, bayDepth + 0.218],
                [bayHalf + 0.137, top - 0.073, bayDepth + 0.218],
            ],
            [
                [-0.002, top + 0.61, -0.255],
                [0.002, top + 0.61, -0.255],
            ],
        ]);
    });
};

const bottom = row => row.map(([u, , z]) => [u, -0.157, z]);

export const buildGable = (builder, x, top, color, large) => {
    const {box, plaster, metal} = builder;
    const r = large ? 3.541 : 2.027;
    const h = large ? 4.274 : 1.831;
    const plinth = large ? 2.118 : 0;
    const y = large ? 2.464 : 0.698;
    const radius = large ? 0.686 : 0.411;
    const line = [];

    builder.pose(x, top - 0.294, large ? 0.496 : 0.236, 0, () => {
        const n = 24;

        for (let i = 0; i <= n; i++) {
            const a = (1 - i / n) * Math.PI;
            const u = (large ? r - 0.288 : r) * Math.cos(a);
            const k = plinth + Math.sin(a) ** (large ? 2.096 : 1.342) * h;
            line.push([u, k + 0.06, 0.045]);
        }

        if (large) {
            line.unshift([-r, plinth + 0.059, 0.045]);
            line.push([r, plinth + 0.059, 0.045]);

            for (const s of sides) {
                box(
                    plaster,
                    color,
                    s * (r - 0.048),
                    plinth * 0.5,
                    -0.106,
                    0.227,
                    plinth + 0.036,
                    0.421,
                );
            }
        }

        const back = line.map(([u, k]) => [u, k, -0.735]);
        builder.skin(plaster, color, [bottom(line), line]);
        builder.skin(plaster, color, [back, bottom(back)]);
        builder.skin(metal, slate, [line, back]);
        builder.line(metal, slate, line, 0.129, 0.19);
        box(plaster, color, 0, 0.063, -0.074, 2 * r + 0.179, 0.482, 0.328);

        const ring = [];

        for (let i = 0; i <= 24; i++) {
            const a = (i * Math.PI) / 12;
            const u = radius * Math.cos(a);
            const t = radius * Math.sin(a);
            ring.push([u, y + t, 0.127]);
        }

        builder.skin(builder.matte, 0x41_43_41, [ring.map(() => [0, y, 0.118]), ring], true);
        builder.line(plaster, trim, ring, 0.129, 0.148);

        for (let i = -2; i <= 2; i++) {
            box(metal, slate, 0, y + radius * 0.274 * i, 0.147, radius * 1.52, 0.033, 0.053);
        }
    });
};
