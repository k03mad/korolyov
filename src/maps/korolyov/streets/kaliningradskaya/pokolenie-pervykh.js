import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildConcreteFrame} from '../../../../city/architecture/concrete-frame.js';
import {buildConstructionSite} from '../../../../city/infrastructure/construction/site-fixtures.js';
import {buildPokoleniePervykhSalesOffice} from '../../districts/pokolenie-pervykh/sales-office.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {
    pokolenieSite,
    pokolenieTowers,
    getPokolenieTowerHeight,
    POKOLENIE_FLOOR_HEIGHT,
    POKOLENIE_BASE_HEIGHT,
} from './pokolenie-pervykh-plan.js';
import {
    buildKorolyovYouthTheatre,
    buildKaliningradskaya12Passage,
    buildKaliningradskaya16,
} from './theatre-and-houses.js';

const {PI} = Math,
    half = PI * 0.5;

const raw = 0xb3_ae_a2;
const iron = 0x30_37_3f;
const aluminium = 0x90_95_97;
const white = 0xe7_e6_df;
const sand = 0xbf_aa_68;
const grey = 0x52_4f_50;
const h = POKOLENIE_FLOOR_HEIGHT;

// the strips of mineral wool and the brackets still awaiting their facing differ by side
const section = (builder, w, n, i, side) => {
    const {box, level, metal, matte} = builder;
    const top = POKOLENIE_BASE_HEIGHT + (n - 1) * h;
    const seed = 0.736 + i * 0.147 + side * 0.185;
    const corner = i === 2 && side % 2;
    let count;

    if (corner) {
        count = 5;
    } else {
        count = i === 2 ? 14 : 10;
    }

    const span = (w - 0.434) / count;
    const closed = i === 1 && (side === 2 || side === 3);
    let open;

    if (i === 1) {
        open = ((side + 1) % 3) + 2;
    } else if (i === 2) {
        open = side === 0 ? 2 : 6;
    } else {
        open = 3;
    }

    const jacket = i === 1 && side === 0;

    for (let j = 0; j < count; j++) {
        const x = (j + 0.5 - count * 0.5) * span;
        const vertical = j === 1 || j === count - 2 || j % 6 === 4;
        const dim = (side % 2 === 0 && j >= count / 2 - 2 && j < count / 2 + 2) || j % 6 === 1;
        const dark = dim && (!closed || vertical);
        const blank = corner && (j === 2 || j === 0);
        const width = blank ? 0 : Math.min(2.284, vertical || dark ? span * 0.772 : span * 0.631);

        const shell = (lo, end, color, tile) => {
            if (end <= lo) {
                return;
            }

            let selectedHeight;

            if (blank) {
                selectedHeight = 0;
            } else {
                selectedHeight = vertical ? 2.395 : 2.144;
            }

            buildElevation(builder, {
                w: span + 0.004,
                x,
                z: 0.022,
                base: POKOLENIE_BASE_HEIGHT + h * lo,
                n: 1,
                rows: end - lo,
                h,
                width,
                height: selectedHeight,
                tile,
                kind: wallStyle.vacant,
                seed: seed + j * 0.057,
                color,
            });
        };

        const join =
            closed || jacket
                ? n - 1
                : Math.min(n - 1, open + ((j * 3 + i + side) % 5 === 0 ? 1 : 0));

        let shellColor;

        if (dark && jacket) {
            shellColor = 0x66_5f_55;
        } else {
            shellColor = jacket || closed ? sand : grey;
        }

        shell(0, join, shellColor, jacket || closed ? wallFinish.stucco : wallFinish.clinker);

        shell(join, n - 1, dark ? 0x3d_40_44 : white, dark ? wallFinish.metal : wallFinish.render);
        level(679);

        if (dark && !corner && width > 0) {
            box(
                metal,
                0x44_48_4a,
                x,
                (POKOLENIE_BASE_HEIGHT + top) * 0.5,
                0.087,
                0.113,
                top - POKOLENIE_BASE_HEIGHT,
                0.141,
            );
        }

        if (vertical || closed || jacket) {
            for (const d of [-1, 1]) {
                box(
                    metal,
                    closed ? aluminium : iron,
                    x + d * (span - 0.247) * 0.5,
                    (POKOLENIE_BASE_HEIGHT + top) * 0.5,
                    0.104,
                    0.082,
                    top - POKOLENIE_BASE_HEIGHT,
                    0.177,
                );
            }
        }

        if ((j + 2 * side) % 5 === 0 && !blank) {
            const inset = span * 0.37;

            for (let k = 0; k < n - 1; k++) {
                const y = POKOLENIE_BASE_HEIGHT + h * k + 0.185;
                box(metal, iron, x, y, 0.223, inset, 0.506, 0.483);
                box(builder.corrugated, 0x6a_6d_6c, x, y, 0.481, inset + 0.059, 0.457, 0.071);
            }
        }

        level();
    }

    for (const d of [-1, 1]) {
        box(
            matte,
            jacket ? sand : white,
            d * (w - 0.193) * 0.5,
            (POKOLENIE_BASE_HEIGHT + top) * 0.5,
            0.028,
            0.255,
            top - POKOLENIE_BASE_HEIGHT,
            0.109,
        );
    }

    box(matte, jacket ? sand : white, 0, top + 0.513, 0, w + 0.142, 1.076, 0.221);
    box(metal, iron, 0, top + 1.092, 0, w + 0.277, 0.08, 0.314);
    level(654);
    const struts = closed || jacket ? 12 : 5;

    for (let j = 0; j <= struts; j++) {
        const x = (j / struts - 0.5) * (w - 0.326);
        const dr = 0.501 * Math.cos(j * 0.725) + 1.017;
        box(metal, aluminium, x, top + 0.727 + dr * 0.5, -0.321, 0.052, dr + 0.687, 0.072);
    }

    if (jacket || closed) {
        for (let k = 1; k < n; k++) {
            box(metal, 0x75_6b_54, 0, POKOLENIE_BASE_HEIGHT + k * h + 0.014, 0.049, w, 0.07, 0.131);
        }

        const d = w / Math.round(w / 0.626);

        for (let k = 0; k < w / d; k++) {
            box(
                metal,
                aluminium,
                -w * 0.5 + (k + 0.5) * d,
                (top + POKOLENIE_BASE_HEIGHT) * 0.5,
                0.094,
                0.049,
                top - POKOLENIE_BASE_HEIGHT,
                0.096,
            );
        }
    } else {
        for (let k = 0; k < open; k++) {
            box(
                metal,
                0x85_76_63,
                0,
                POKOLENIE_BASE_HEIGHT + k * h + 0.084,
                0.052,
                w,
                0.058,
                0.127,
            );
        }
    }

    const m = Math.round(w / 5.967);

    for (let j = 0; j < m; j++) {
        const x = ((j + 0.5) / m - 0.5) * w;

        if ((j + side) % 2 === 0) {
            box(builder.brick, 0xae_68_48, x, 0.824, -0.276, w / m - 0.788, 1.973, 0.324);
        }

        if (j === m - 2) {
            box(metal, grey, x, 3.376, 0.606, 4.114, 0.316, 1.711);
            box(builder.corrugated, 0x66_7b_7c, x, 1.377, -0.292, 3.546, 2.966, 0.19);
        }
    }

    level();
};

const tower = (builder, w, d, n, i) => {
    const {level, box, pose, concrete, metal} = builder;
    const top = POKOLENIE_BASE_HEIGHT + (n - 1) * h;

    buildConcreteFrame(builder, w - 0.18, d - 0.181, 1, {
        h: POKOLENIE_BASE_HEIGHT - 0.128,
        base: 0.128,
        works: 0,
        exposed: false,
    });

    box(
        concrete,
        raw,
        0,
        (POKOLENIE_BASE_HEIGHT + top) * 0.5,
        0,
        w - 0.047,
        top - POKOLENIE_BASE_HEIGHT,
        d - 0.049,
    );

    for (let k = 0; k < 4; k++) {
        const a = half * k,
            l = k % 2 ? w : d;

        pose(-Math.sin(a) * l * 0.5, 0, Math.cos(a) * l * 0.5, a, () =>
            section(builder, k % 2 ? d : w, n, i, k),
        );
    }

    box(builder.matte, 0x5b_59_56, 0, top + 0.067, 0, w - 0.126, 0.146, d - 0.126);
    const count = i === 2 ? 2 : 1;

    for (let j = 0; j < count; j++) {
        const x = ((j + 0.5) / count - 0.5) * w;
        box(concrete, white, x, top + 1.849, 0, 8.782, 3.741, 5.839);
        box(metal, grey, x, top + 3.777, 0, 8.919, 0.127, 5.997);
        box(builder.corrugated, aluminium, x - 2.172, top + 1.125, 2.977, 1.709, 2.217, 0.129);
        box(concrete, 0x97_8c_83, x + 3.699, top + 2.271, 1.816, 0.83, 4.549, 0.773);

        box(
            builder.lamp,
            builder.light(0xff_3d_1c, 3.123),
            x + 3.693,
            top + 4.747,
            1.81,
            0.283,
            0.394,
            0.28,
        );

        level(711);

        for (let k = 0; k < 4; k++) {
            const u = x + (k - 1.5) * 3.924;
            builder.drum(metal, aluminium, u, top + 0.772, -6.927, 0.713, 1.424, 0.617, 10);
            builder.drum(metal, grey, u, top + 1.627, -6.927, 0.945, 0.218, 0.534, 10);
        }

        level();
    }
};

const infill = builder => {
    for (const [x, z, w, d, a] of [
        [10.888, -122.522, 22.017, 21.21, -0.026],
        [9.621, -185.758, 17.461, 13.708, -0.027],
        [38.132, -263.139, 26.883, 24.681, -0.028],
    ]) {
        builder.pose(x, builder.ground(x, z), z, a, () =>
            buildConcreteFrame(builder, w, d, 1, {
                h: POKOLENIE_BASE_HEIGHT - 0.146,
                works: 0,
                exposed: false,
            }),
        );
    }

    const y = builder.ground(63.223, -151.114);

    builder.pose(63.223, y, -151.114, 0, () => {
        builder.box(builder.concrete, raw, 0, 0.148, 0, 28.611, 0.794, 41.07);
        builder.level(372);
        const fill = 0x70_61_54;

        for (let j = -38; j <= 38; j++) {
            builder.box(builder.metal, fill, 0, 0.565, j * 0.528, 28.288, 0.057, 0.049);
        }

        for (let j = -26; j <= 26; j++) {
            builder.box(builder.metal, fill, j * 0.538, 0.63, 0, 0.051, 0.056, 40.715);
        }

        for (let j = 0; j < 29; j++) {
            for (const d of [-1, 1]) {
                const x = -13.816 + 0.978 * j;
                builder.box(builder.metal, grey, x, 1.163, d * 19.68, 0.041, 1.23, 0.043);
            }
        }

        builder.level();
    });
};

export const registerPokoleniePervykhSites = (site, block) => {
    const origin = createSiteFrame(...pokolenieSite.origin);
    buildConstructionSite(site, origin, pokolenieSite, 289);
    site(origin, infill, 688, 273);

    for (const [i, [x, z, a, w, d, n]] of pokolenieTowers.entries()) {
        site(
            createSiteFrame(...origin.at(x, z), a),
            p => {
                if (i < 3) {
                    tower(p, w, d, n, i);
                } else {
                    buildConcreteFrame(p, w, d, 1, {
                        h: POKOLENIE_BASE_HEIGHT - 0.146,
                        top: i === 5,
                        works: i === 5 ? 1 : 0,
                        exposed: i === 5,
                    });

                    if (n > 1) {
                        buildConcreteFrame(p, w, d, n, {
                            h,
                            base: POKOLENIE_BASE_HEIGHT - h,
                            start: 1,
                            screen: 0x9a_49_2e,
                            trim: 0x8e_45_28,
                            top: i === 3,
                        });
                    }
                }
            },
            getPokolenieTowerHeight(n, i) > 20 ? 1820 : 1041,
            26,
        );
    }

    site(origin, buildPokoleniePervykhSalesOffice, 688, 27);
    block(2849, buildKorolyovYouthTheatre, PI, 827);
    block(2845, buildKaliningradskaya16, PI, 658);
    site(origin, buildKaliningradskaya12Passage, 746, 155);
};
