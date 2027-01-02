import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';

export const paintWallBase = (builder, layout, w, height) => {
    const {base, floor, color, isCorner} = layout;
    const {box, concrete, matte} = builder;

    box(
        concrete,
        isCorner ? 0x9b_39_30 : 0x91_3c_34,
        0,
        (base - 1.153) * 0.5,
        -0.069,
        w + 0.004,
        base + 1.153,
        0.125,
    );

    box(matte, 0x73_30_28, 0, base - 0.035, 0.005, w + 0.019, 0.069, 0.083);
    const y = base + 5 * floor;
    buildElevation(builder, {w, base: y, h: height - y, width: 0, color, tile: wallFinish.painted});
};

export const panelFinish = (layout, seed) => ({
    base: layout.base,
    h: layout.floor,
    rows: 5,
    height: 1.494,
    width: 1.819,
    tile: wallFinish.painted,
    kind: wallStyle.panel,
    color: layout.color,
    seed,
});

export const buildStairWindows = (builder, face) => {
    // по два низких окна на пролёт
    const {base, h} = face;
    buildElevation(builder, {...face, rows: 1, width: 0});
    buildElevation(builder, {...face, base: base + h, rows: 8, h: h * 0.5, height: 0.664});
};

export const sealJoints = (builder, layout, front) => {
    const {base, floor, bay, offset, isCorner} = layout;
    const {level, matte, box} = builder;
    level(216);
    const seal = isCorner ? 0xeb_e5_d9 : 0xda_dc_d5;

    const corner = front
        ? [
              [1, 8, 13],
              [1, 17, 21],
              [2, 8, 9],
              [2, 11, 21],
              [3, 10, 19],
              [4, 9, 16],
              [4, 19, 23],
          ]
        : [
              [1, 1, 7],
              [2, 9, 12],
              [3, 15, 21],
              [4, 5, 8],
          ];

    const mint = front
        ? [
              [1, 18, 24],
              [2, 0, 8],
              [3, 3, 7],
              [4, 8, 14],
          ]
        : [
              [1, 6, 9],
              [2, 18, 24],
              [4, 11, 17],
          ];

    const rows = isCorner ? corner : mint;

    for (const [row, first, last] of rows) {
        const y = base + floor * row;
        const h = isCorner ? 0.181 : 0.123;

        box(
            matte,
            seal,
            (offset(first) + offset(last)) * 0.5,
            y,
            0.023,
            (last - first + 1) * bay - 0.041,
            h,
            0.029,
        );

        for (let i = first; i <= last; i++) {
            if ((i + row) % 4 === 0) {
                continue;
            }

            const dy = ((i + row) % 3 === 0 ? 0.73 : 1) * floor;
            box(matte, seal, offset(i) - bay * 0.5, y + dy * 0.5, 0.014, h, dy, 0.021);
        }
    }

    level();
};
