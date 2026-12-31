import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon, buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {
    buildClassroomWindows,
    buildSchoolRoof,
    buildSchoolVestibule,
    buildCampusFlag,
} from '../../buildings/facades/campus.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

import {buildGymnasiumTrack} from './gymnasium-track.js';

const brick = 0xd0_8b_61;
const charcoal = 0x38_42_50;
const frame = 0x37_38_3b;
const white = 0xe6_e3_df;

const classrooms = (builder, x, w, rows, options = {}) => {
    const n = options.bays ?? Math.max(1, Math.round(w / 3.78));

    buildClassroomWindows(builder, x, 0.109, w, n, rows, {
        color: brick,
        kind: wallStyle.anthracite,
        tile: wallFinish.terracotta,
        base: 0.529,
        h: 3.721,
        cap: 0.789,
        height: 2.348,
        width: w / n - 0.969,
        plinth: charcoal,
        ...options,
    });
};

const glass = (builder, x, w, y, top, n = 3, rows = 3) => {
    const edge = w * 0.5;

    buildGlassRibbon(
        builder,
        [
            [x - edge, 0.227],
            [x + edge, 0.227],
        ],
        y,
        top,
        {n, rows, tint: frame, silver: true, split: false},
    );

    const {box, metal} = builder;

    for (const side of [-1, 1]) {
        box(metal, frame, x + edge * side, (top + y) * 0.5, 0.139, 0.125, top - y + 0.151, 0.232);
        box(metal, frame, x, side < 0 ? y : top, 0.14, w + 0.081, 0.121, 0.229);
    }
};

const sportsWing = (builder, w) => {
    const {box, metal} = builder;

    buildElevation(builder, {
        x: 0,
        z: 0.057,
        w,
        n: 1,
        base: 0.24,
        h: 12.61,
        rows: 1,
        width: 0,
        color: brick,
        tile: wallFinish.terracotta,
    });

    box(metal, charcoal, 0, 0.131, 0.08, w, 0.45, 0.114);

    for (let i = 0; i < 8; i++) {
        const x = 3.59 + 3.033 * i;
        glass(builder, x, 2.38, 4.27, 11.685, 4, 5);
        glass(builder, x, i === 1 || i === 2 ? 1.187 : 2.382, 1.065, 3.588, 3, 2);
        box(metal, charcoal, x, 10.919, 0.244, 2.347, 1.416, 0.063);
    }

    for (let i = 0; i < 3; i++) {
        const x = -7.342 - 6.783 * i;
        glass(builder, x, 5.483, 4.33, 7.36, 6, 2);
        glass(builder, x, 2.502, 1.09, 3.597, 3, 2);
        glass(builder, x + 2.661, 1.255, 1.09, 3.597, 2, 2);
    }

    buildSchoolVestibule(builder, 0.461, 0.192, 0, {
        w: 2.743,
        steps: 1,
        h: 2.69,
        shade: frame,
        door: frame,
        depth: 1.858,
        roof: 3.21,
        base: 0.168,
        tint: charcoal,
    });
};

const lobby = (builder, w) => {
    const {box, metal} = builder;
    classrooms(builder, 0, w, 3, {bays: 6, base: 4.473, width: 3.431, baseWall: false});

    for (const x of [-12.64, -7.54, 7.54, 12.64]) {
        glass(builder, x, 4.231, 0.567, 3.281, 4, 2);
    }

    box(metal, brick, 0, 3.956, 0.056, w, 1.189, 0.216);

    buildChannelLetters(
        builder,
        'МБОУ «Гимназия №18 имени И. Я. Илюшина»',
        0,
        4.046,
        0.224,
        25.39,
        0.759,
        white,
    );

    buildSchoolVestibule(builder, 0.068, 0.23, 0, {
        w: 7.159,
        steps: 2,
        shade: frame,
        door: frame,
        frame,
        depth: 2.869,
        span: 9.826,
        posts: true,
        rail: true,
        ramp: -1,
        roof: 3.057,
        base: 0.343,
    });

    addAddressPlate(builder, 'ул. Академика Легостаева', '6А', 5.094, 2.47, 0.36);
};

export const buildGymnasium18 = (builder, b) => {
    const {box, matte, metal} = builder;

    tracedWalls(
        builder,
        b,
        12.987,
        brick,
        (i, w) => {
            if (i === 2) {
                lobby(builder, w);
            } else if (i === 14) {
                sportsWing(builder, w);
            } else if (i === 16) {
                classrooms(builder, -3.39, 5.648, 4, {bays: 2, color: charcoal, width: 1.095});
                classrooms(builder, 2.803, 6.886, 4, {bays: 1, color: charcoal, width: 0});
            } else {
                const end = [5, 23, 6, 22].includes(i);
                const blank = w < 5.3 || i === 15 || i === 11;
                const tall = i === 13;
                const rows = tall ? 3 : 4;

                classrooms(builder, 0, w, rows, {
                    color: blank || i === 7 || i === 21 ? charcoal : brick,
                    bays: blank ? 1 : Math.round(w / (end ? 4.219 : 3.781)),
                    width: blank ? 0 : Math.min(end ? 2.16 : 2.565, w - 0.942),
                    seed: 0.39 + 0.31 * Math.cos(i),
                    h: tall ? 3.84 : 3.721,
                    cap: tall ? 1.127 : 0.789,
                    downpipe: w > 22,
                });

                if (w > 24 && !tall) {
                    const x = w * 0.5 - 2.536;
                    box(matte, charcoal, x, 7.526, 0.138, 4.18, 16.79, 0.396);
                    glass(builder, x, 2.224, 0.974, 15.218, 2, 8);
                }

                if (i === 19) {
                    buildSchoolVestibule(builder, -0.421, 0.149, 0, {
                        w: 3.044,
                        steps: 2,
                        tint: charcoal,
                        door: frame,
                        roof: 3.217,
                    });
                }
            }

            box(
                metal,
                frame,
                0,
                (i === 13 || i === 14 ? 12.987 : b.height) + 0.017,
                0.023,
                w + 0.171,
                0.124,
                0.297,
            );
        },
        charcoal,
    );

    // the classroom wings stand a storey above the long windows of the sports halls
    const ring = b.loops[0],
        upper = [];

    for (let i = 0; i < ring.length; i += 2) {
        if (i === 28) {
            upper.push([-9.032, 25.39]);
        } else {
            upper.push(builder.f.local(ring[i] * 0.1, ring[i + 1] * 0.1));
        }
    }

    buildGlassRoof(builder, upper, b.height, 3.319, brick, 0x71_72_70);

    for (const [x, z, w, d] of [
        [-18.417, -43, 10.19, 42.01],
        [-18.526, 39.17, 10.253, 51.612],
        [-0.12, 31.76, 35.42, 10.738],
    ]) {
        buildSchoolRoof(builder, x, z, w, d, b.height + 0.198, 3);
    }

    buildSchoolRoof(builder, 3.614, -2.681, 24.374, 54.734, 13.214, 5);

    for (const [x, z] of [
        [-26.51, -12.1],
        [21.21, -25.5],
    ]) {
        buildCampusFlag(builder, x, z, builder.ground(x, z));
    }

    buildGymnasiumTrack(builder);
};
