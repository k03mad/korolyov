import {buildWindowGrille} from '../../../../../city/architecture/apartments/compact-panel-block.js';
import {
    buildCondenser,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';

import {buildBalconyStack} from './balconies.js';
import {buildDoorstep} from './doorsteps.js';
import {buildNorthPlate, buildSouthNumber} from './number-plates.js';
import {buildRoof} from './roofs.js';
import {getHouseLayout, yardOrigin} from './sections.js';
import {buildYardFurniture} from './yard-furniture.js';

const {PI} = Math;
const coating = 0x9c_a7_b3;
const brick = wallFinish.whiteBrick;
const plaster = 0xc4_b8_9e;

const finishWall = (builder, w, layout, top) => {
    const {base, floor, raised} = layout;
    const {box, concrete, matte} = builder;

    box(
        concrete,
        raised ? 0xb4_36_34 : 0x98_30_2d,
        0,
        (base - 1.026) * 0.5,
        -0.061,
        w + 0.006,
        base + 1.026,
        0.108,
    );

    box(matte, raised ? 0x93_33_2b : 0x77_34_30, 0, base - 0.034, 0.003, w + 0.032, 0.068, 0.074);
    const y = base + 5 * floor;
    buildElevation(builder, {w, base: y, h: top - y, width: 0, tile: brick, color: plaster});
};

const buildLanding = (builder, face, raised) => {
    const {base, h} = face;
    const shift = raised ? 2.395 : 1.721;
    buildElevation(builder, {...face, rows: 1, h: shift, width: 0});

    buildElevation(builder, {
        ...face,
        base: base + shift,
        rows: 4,
        width: 1.284,
        height: raised ? 2.081 : 0.993,
        kind: raised ? wallStyle.stairs : wallStyle.flat,
    });

    buildElevation(builder, {...face, base: base + shift + 4 * h, rows: 1, h: h - shift, width: 0});
};

const buildDiamondScreen = (builder, x, w, base) => {
    const {metal, rod, level} = builder;
    level(91);
    const edge = w * 0.5;

    for (const s of [-1, 1]) {
        for (let i = -6; i <= 6; i++) {
            const mid = i * 0.289;

            const a = Math.max(-edge, mid - 0.507),
                b = Math.min(edge, mid + 0.507);

            if (a < b) {
                rod(
                    metal,
                    0xd1_d1_c9,
                    [x + a, base + 1.537 + (a - mid) * 1.473 * s, 0.077],
                    [x + b, base + 1.537 + (b - mid) * 1.473 * s, 0.077],
                    0.015,
                    0.018,
                );
            }
        }
    }

    level();
};

const paintBand = (builder, x, w, base, h) => {
    buildElevation(builder, {x, w, h, base, width: 0, tile: brick, color: coating, z: 0.02});
};

const buildEnd = (builder, b, layout, sign) => {
    const {raised, base, floor} = layout;
    const {l} = b;
    const north = sign === (raised ? -1 : 1);
    finishWall(builder, l, layout, b.height);
    const step = raised ? 1.883 : 1.463;

    const wall = {
        base,
        rows: 5,
        h: floor,
        tile: brick,
        color: plaster,
        seed: b.seed + sign * 0.09,
    };

    buildElevation(builder, {...wall, w: step * 4, n: 2, width: 1.291, height: 1.486});

    for (const s of [-1, 1]) {
        const w = l * 0.5 - step * 2;
        buildElevation(builder, {...wall, w, x: (l - w) * s * 0.5, width: 0});

        if (north) {
            buildDiamondScreen(builder, s * step, 1.294, base);
        }
    }

    if (north) {
        if (!raised) {
            paintBand(builder, 0, l, base, 0.438);
        }

        buildNorthPlate(builder, b.number, -sign * (l * 0.5 - 1.027));
    }
};

const buildCourtWindows = (builder, b, layout) => {
    const {bay, base, raised, count, entrances, offset, floor} = layout;
    const stacks = raised ? [4, 7, 16, 19] : [0, 4, 5, 9, 10, 14, 15, 19];

    if (raised) {
        paintBand(builder, offset(1) - 1.185, 1.574, base + 0.14, 0.318);
        paintBand(builder, offset(23) + 0.219, 1.228, base + 0.053, 0.342);
    } else {
        paintBand(builder, offset(19) - bay * 0.5, bay * 2, base, 0.438);
    }

    for (let i = 0; i < count; i++) {
        const x = offset(i);
        const j = stacks.indexOf(i);
        const entry = entrances.indexOf(i);
        const wide = j !== -1 || (raised && [0, 11, 12, 23].includes(i));
        const width = wide ? 1.879 : 1.291;

        const face = {
            w: bay,
            x,
            base,
            rows: 5,
            h: floor,
            color: plaster,
            tile: brick,
            seed: b.seed + 0.0973 * i,
            width,
            height: 1.492,
        };

        if (entry !== -1) {
            buildLanding(builder, face, raised);
            buildDoorstep(builder, x, builder.ground(x, b.l * 0.5 + 1.215), entry, raised);
            continue;
        }

        // участок переложенного светлого кирпича у третьего подъезда
        if (!raised && i >= 9 && i <= 11) {
            buildElevation(builder, {...face, rows: 1, color: 0xdf_dc_d0});
            buildElevation(builder, {...face, rows: 4, base: base + floor});
        } else {
            buildElevation(builder, face);
        }

        if (j !== -1) {
            buildBalconyStack(builder, x, raised ? 3.189 : bay - 0.136, layout, true, j);
        }

        if (raised ? i < 5 : i >= 18) {
            buildDiamondScreen(builder, x, width, base);
        }

        if (!raised && (i === 8 || i === 16)) {
            buildWindowGrille(builder, x, width, base + 1.537);
        }
    }
};

const buildOutside = (builder, b, layout) => {
    const {base, floor, raised} = layout;

    const count = 24,
        w = b.w / count;

    const stacks = raised ? [1, 5, 6, 9, 14, 17, 18, 22] : [2, 3, 8, 9, 14, 15, 20, 21];

    for (let i = 0; i < count; i++) {
        const j = stacks.indexOf(i);
        const width = j === -1 ? 1.284 : 1.842;
        const x = (i + 0.5 - count * 0.5) * w;

        buildElevation(builder, {
            x,
            w,
            base,
            h: floor,
            width,
            height: 1.492,
            tile: brick,
            color: raised ? plaster : 0xca_c0_ac,
            rows: 5,
            seed: b.seed + 0.0427 * i + 0.513,
        });

        if (j !== -1) {
            buildBalconyStack(builder, x, w - 0.158, layout, false, j);
        }

        if (!raised && i >= 2 && i <= 5) {
            buildWindowGrille(builder, x, width, base + 1.534);
        }
    }

    if (!raised) {
        buildElevation(builder, {
            x: -w * 9,
            w: 2.136 * w,
            h: 0.633,
            base,
            width: 0,
            tile: brick,
            color: coating,
            z: 0.023,
        });

        buildCondenser(builder, 6 * w, base + 2.512, 0.062, 1, 0.738);
    }
};

const buildBrickHouse = (builder, b) => {
    const layout = getHouseLayout(b);
    const {raised, base, floor} = layout;
    const {w, l, height} = b;
    const {level, pose, box, metal} = builder;
    buildRoof(builder, b, layout);

    for (const s of [-1, 1]) {
        pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => buildEnd(builder, b, layout, s));

        pose(0, 0, l * 0.5 * s, s > 0 ? 0 : PI, () => {
            finishWall(builder, w, layout, height);

            if (s < 0) {
                buildOutside(builder, b, layout);
            } else {
                buildCourtWindows(builder, b, layout);
            }

            if (raised) {
                for (const t of [-1, 1]) {
                    buildRainPipe(
                        builder,
                        t * (w * 0.5 - 0.146),
                        height,
                        0.151,
                        builder.ground(s * t * (w * 0.5 - 0.146), s * (l * 0.5 + 0.32)) + 0.229,
                    );

                    buildRainPipe(
                        builder,
                        t * w * 0.25,
                        height,
                        0.152,
                        builder.ground(s * t * w * 0.25, s * (l * 0.5 + 0.32)) + 0.234,
                    );
                }

                buildRainPipe(builder, 0, height, 0.151);

                if (s > 0) {
                    buildSouthNumber(builder, w * 0.5 - 0.479);

                    for (const [i, row] of [
                        [3, 2],
                        [5, 3],
                        [8, 3],
                        [12, 4],
                        [15, 3],
                    ]) {
                        buildCondenser(
                            builder,
                            layout.offset(i),
                            base + row * floor + 0.398,
                            0.055,
                            1,
                            0.742,
                        );
                    }

                    level(166);

                    for (const dy of [0, 0.083]) {
                        box(metal, 0x42_3e_36, 0, base + 2.51 + dy, 0.057, w, 0.029, 0.035);
                    }

                    level();
                }
            } else {
                level(143);

                for (let i = 0; i < 12; i++) {
                    const x = ((i - 5.5) * w) / 12;

                    if (s < 0 || i % 3 !== 1) {
                        box(builder.matte, 0x36_2b_28, x, base - 0.312, 0.026, 0.642, 0.321, 0.036);
                    }
                }

                level();
            }
        });
    }
};

export const registerBirchYard = (block, site, frame) => {
    block(3270, buildBrickHouse, PI);
    block(3273, buildBrickHouse);
    site(frame(...yardOrigin), buildYardFurniture, 438, 76);
};
