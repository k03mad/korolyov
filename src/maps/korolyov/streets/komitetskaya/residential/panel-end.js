import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';

import {sillBase, storey} from './apartment-plots.js';
import {basement, buildBay, chalk, cream, roofEdge} from './glazed-balconies.js';

const brown = 0xb7_94_7f;
const sand = 0xd7_b9_a2;
const sides = [-1, 1];

export const buildPanelEnd = (
    builder,
    w,
    levels,
    {wing = false, white = false, glazed = false, ochre = false, start = 0, redTop = false} = {},
) => {
    const {box, pose, matte, metal, level} = builder;
    const top = sillBase + storey * levels;
    const base = sillBase + storey * start;
    const rows = levels - start;
    const r = w * 0.5;

    if (!start) {
        box(matte, 0x93_89_7c, 0, 0.191, -0.119, w, 1.494, 0.321);
        box(metal, basement, 0, 0.9, 0.085, w, 0.129, 0.153);
    }

    buildElevation(builder, {
        w,
        z: 0.042,
        base,
        h: storey,
        rows,
        n: 4,
        width: 0,
        color: ochre ? 0xea_ca_92 : 0xbb_aa_97,
        tile: wallFinish.pebble,
        kind: wallStyle.panel,
    });

    const depth = wing ? 1.8 : 0;
    const offset = wing ? 1.3 : 0;
    const trim = white ? 0xe7_b8_73 : brown;
    box(matte, trim, 0, top + 0.213, -0.238, w, 0.682, 0.679);
    box(metal, roofEdge, 0, top + 0.604, -0.263, w + 0.124, 0.139, 0.863);

    if (wing) {
        box(matte, brown, offset, top * 0.5 - 0.069, depth * 0.5, 4.6, top + 0.478, depth);
        box(matte, 0x97_91_80, offset, 0.231, depth * 0.5, 4.638, 1.312, depth + 0.079);
        box(metal, roofEdge, offset, top + 0.573, depth * 0.5, 4.747, 0.192, depth + 0.268);
    }

    pose(offset, 0, depth, 0, () => {
        if (wing) {
            pose(0, 0, 0.043, 0, () =>
                buildBay(builder, 4.62, levels, 0.725, {
                    depth,
                    grille: redTop,
                    plaster: redTop ? chalk : 0xc3_87_73,
                    cap: redTop ? 0xbd_5e_4d : 0xc3_87_73,
                }),
            );

            return;
        }

        if (glazed) {
            for (const s of sides) {
                pose(s * 1.467, 0, 0.109, 0, () =>
                    buildBay(builder, 2.935, levels, 0.485 + 0.031 * s, {
                        depth: 0.31,
                        grille: true,
                    }),
                );
            }

            return;
        }

        buildElevation(builder, {
            w: 4.584,
            z: 0.057,
            base,
            h: storey,
            rows,
            n: 2,
            width: 0,
            tile: white || start ? wallFinish.whiteBrick : wallFinish.brick,
            color: white ? chalk : 0xd9_b8_a4,
            kind: wallStyle.grout,
        });

        box(matte, white ? trim : sand, 0, top + 0.182, 0.063, 4.607, 0.764, 0.127);

        for (const s of sides) {
            box(
                matte,
                white ? chalk : sand,
                2.218 * s,
                (base + top) * 0.5,
                0.087,
                0.116,
                top - base,
                0.117,
            );

            builder.rod(
                matte,
                brown,
                [0, top + 0.581, 0.154],
                [1.73 * s, top - 0.12, 0.154],
                0.154,
            );
        }
    });

    for (const s of sides) {
        pose(s * (r - 0.84), 0, 0, 0, () => {
            const split = Math.max(start, levels - 3);

            for (const [first, count, color] of [
                [start, split - start, white ? chalk : cream],
                [split, levels - split, chalk],
            ]) {
                if (count === 0) {
                    continue;
                }

                buildElevation(builder, {
                    w: 1.689,
                    z: 0.063,
                    base: sillBase + first * storey,
                    h: storey,
                    rows: count,
                    width: 0,
                    tile: wallFinish.whiteBrick,
                    color,
                });
            }

            level(267);

            for (let i = start; i < levels; i++) {
                for (let j = 0; j < 3; j++) {
                    box(
                        matte,
                        i < levels - 3 && !white ? cream : chalk,
                        -s * 0.887,
                        sillBase + (i + 0.118 + 0.333 * j) * storey,
                        0.057,
                        0.168,
                        0.298,
                        0.058,
                    );
                }
            }

            level();
        });

        const count = Math.floor((r - 2.441) / 0.461);

        for (let i = 0; i < count; i++) {
            box(
                matte,
                white ? cream : sand,
                s * (2.473 + ((i + 0.5) * (r - 2.473)) / count),
                top + 0.206,
                0.102,
                0.127,
                0.538,
                0.121,
            );
        }
    }
};
