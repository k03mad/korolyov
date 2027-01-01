import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryWindow,
} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildLeanRoof} from '../../../streets/1-y-grazhdansky/garden-houses.js';

const {PI} = Math;
const ivory = 0xe6_e3_d5;
const turquoise = 0x44_7c_73;
const grey = 0x95_95_89;
const iron = 0xaa_ad_ac;
const brown = 0x86_59_37;
const timber = [0x86_5b_40, 0x93_65_44, 0x8c_5e_39, 0x77_52_3e, 0x80_57_40];

const buildLogFace = (builder, w, h, street) => {
    const {box, matte, level, rod} = builder;
    const rows = 14;
    const step = (h - 0.429) / rows;
    level(186);

    for (let i = 0; i < rows; i++) {
        const y = 0.43 + step * (i + 0.5);
        const half = w * 0.5 + (i % 2 ? 0.052 : 0.026);

        rod(
            matte,
            timber[i % timber.length],
            [-half, y, 0],
            [half, y, 0],
            step * 1.044,
            step * 1.044,
            10,
        );
    }

    for (const s of [-1, 1]) {
        box(matte, 0x65_45_2b, s * (w * 0.5 - 0.064), h * 0.554, 0.047, 0.18, h - 0.346, 0.171);
    }

    level();
    box(matte, turquoise, 0, h - 0.049, 0.103, w + 0.154, 0.151, 0.154);
    const cases = street ? [-4.164, -1.798, 0.744, 3.682] : [-4.262, -1.681, 3.836];

    for (const x of cases) {
        buildCountryWindow(builder, x, 1.976, 0.112, 1.168, 1.447, ivory);
        level(166);
        box(matte, 0x42_65_71, x, 2.911, 0.211, 1.578, 0.199, 0.094);
        box(matte, 0xc0_af_76, x, 2.854, 0.269, 1.465, 0.079, 0.049);

        for (const dir of [-1, 1]) {
            rod(matte, 0xad_a3_65, [x, 2.971, 0.27], [x + dir * 0.679, 2.867, 0.27], 0.045, 0.033);
        }

        level();
    }

    if (!street) {
        buildCountryDoor(builder, 1.219, 0x5b_48_36, grey);
    }
};

const buildSlateRoof = (builder, w, l, h) => {
    const {box, matte, metal, pose, level} = builder;
    const ridge = h + 3.516;

    const depth = l + 0.87,
        span = w + 1.106;

    const eave = h - 0.367;
    buildGabledRoof(builder, span, depth, eave, ridge, grey, turquoise, false);

    for (const side of [-1, 1]) {
        pose(side * w * 0.5, 0, 0, -side * PI * 0.5, () => {
            buildElevation(builder, {
                w: l + 0.063,
                h: ridge - h + 0.042,
                base: h - 0.051,
                tile: wallFinish.timber,
                width: 0,
                color: brown,
                topInset: l * 0.5,
            });

            box(matte, 0x56_40_31, 0, h + 1.013, 0.028, l * 0.695, 0.127, 0.067);
            buildCountryWindow(builder, -0.169, h + 1.637, 0.044, 1.072, 1.114, 0xba_c4_9e);
            box(metal, 0x58_45_32, 0, h + 0.277, 0.035, l - 0.496, 0.099, 0.063);
        });
    }

    const rise = ridge - eave;
    const angle = Math.atan2(rise, depth * 0.5);
    const len = Math.hypot(rise, depth * 0.5);

    for (const side of [-1, 1]) {
        const slope = side * angle;
        box(metal, iron, 0, ridge + 0.042, 0.128 * side, span + 0.083, 0.059, 0.404, 0, slope);
        level(152);
        const n = Math.ceil(span / 0.122);

        for (let i = 0; i < n; i++) {
            const x = span * ((i + 0.5) / n - 0.5);

            box(
                matte,
                i % 8 === 0 ? 0x84_82_79 : 0x9a_98_8c,
                x,
                ridge - rise * 0.5 + 0.093,
                side * depth * 0.25,
                0.072,
                0.062,
                len + 0.047,
                0,
                slope,
            );
        }

        for (let i = 1; i < 4; i++) {
            box(
                metal,
                0x84_84_79,
                0,
                ridge - (rise * i) / 4 + 0.113,
                (side * depth * i) / 8,
                span,
                0.056,
                0.052,
                0,
                slope,
            );
        }

        level();
    }
};

// в торце со стороны дома 8 старая обшивка фронтона осталась над кладкой из светлых блоков
const buildWhiteAddition = (builder, w, l) => {
    const {pose, box, matte, level} = builder;
    const h = 2.978;
    box(matte, 0x90_84_75, 0, h * 0.5 - 0.157, 0, w, h + 0.315, l);

    for (const [x, z, r, length] of [
        [0, l * 0.5, 0, w],
        [0, -l * 0.5, PI, w],
        [-w * 0.5, 0, PI * 0.5, l],
    ]) {
        pose(x, 0, z, r, () => {
            box(matte, 0xdd_d5_bf, 0, h * 0.5 - 0.121, 0.011, length, h + 0.24, 0.051);
            level(103);
            const step = h / 9;

            for (let i = 0; i < 9; i++) {
                box(matte, 0x96_89_75, 0, step * i, 0.045, length, 0.026, 0.024);

                for (
                    let u = (i % 2 ? 0.193 : 0.612) - length * 0.5;
                    u < length * 0.5 - 0.029;
                    u += 0.841
                ) {
                    box(matte, 0x9c_91_7c, u, step * (i + 0.5), 0.05, 0.026, step, 0.019);
                }
            }

            level();
        });
    }

    pose(0, 0, 0, PI * 0.5, () => buildLeanRoof(builder, l, w, h, 0.176, 0x73_7a_7b, 0xdd_d5_c2));
};

export const buildShkolnaya6 = (builder, {w, l, height: h}) => {
    const {pose, box, matte, metal, rod} = builder;

    const left = 2.118,
        right = 5.578;

    const main = w - left - right;

    pose((left - right) * 0.5, 0, 0, 0, () => {
        box(matte, 0x66_45_35, 0, h * 0.5 - 0.104, 0, main, h + 0.207, l);
        box(builder.concrete, 0x89_85_78, 0, 0.057, 0, main + 0.179, 0.739, l + 0.177);

        for (const s of [-1, 1]) {
            pose(0, 0, s * l * 0.5, s > 0 ? 0 : PI, () => buildLogFace(builder, main, h, s > 0));
        }

        buildSlateRoof(builder, main, l, h);
        box(metal, 0x66_61_55, 2.967, h + 2.724, -1.836, 0.469, 3.267, 0.472);
        box(metal, iron, 2.967, h + 4.357, -1.836, 0.62, 0.161, 0.619);
        rod(metal, 0x58_55_4c, [-3.319, h + 2.375, -0.52], [-3.319, h + 5.838, -0.52], 0.051);

        for (const y of [5.146, 5.697]) {
            box(metal, iron, -3.319, h + y, -0.52, 0.865, 0.036, 0.047);
        }
    });

    pose((-w + left) * 0.5, 0, 0, 0, () => buildWhiteAddition(builder, left, l));

    pose((w - right) * 0.5, 0, 0, 0, () => {
        const edge = 3.022;
        box(matte, brown, 0, edge * 0.5 - 0.143, 0, right, edge + 0.286, l);

        buildGabledRoof(
            builder,
            right + 0.758,
            l + 0.648,
            edge - 0.16,
            5.157,
            0x87_87_7d,
            0x78_48_36,
            false,
        );

        pose(right * 0.5, 0, 0, -PI * 0.5, () => {
            buildElevation(builder, {
                w: l,
                base: edge - 0.102,
                h: 2.24,
                topInset: l * 0.5 - 0.001,
                tile: wallFinish.timber,
                color: brown,
                width: 0,
            });

            buildCountryWindow(builder, 0.132, 3.774, 0.024, 1.022, 0.901, ivory);

            for (const x of [-2.26, 0.179, 2.637]) {
                buildCountryWindow(builder, x, 1.732, 0.037, 1.192, 1.438);
            }
        });

        for (const s of [-1, 1]) {
            pose(0, 0, s * l * 0.5, s > 0 ? 0 : PI, () => {
                buildCountryWindow(builder, -1.25, 1.751, 0.032, 1.442, 1.372, ivory);

                if (s > 0) {
                    buildCountryDoor(builder, 1.144, 0x6a_43_31, 0x79_86_64);
                } else {
                    buildCountryWindow(builder, 1.331, 1.751, 0.032, 1.291, 1.372, ivory);
                }
            });
        }
    });
};
