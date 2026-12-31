import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildCargoDoor} from '../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

const STEEL = 0x57_57_53;
const CONCRETE = 0xc3_ba_a7;
const RED_BRICK = 0xb2_5b_38;
const OCHRE = 0xc5_8a_51;

const buildFactoryWindow = (builder, x, width, sill, head, rows) => {
    const {box, metal, level} = builder;
    const half = width * 0.5;
    const h = head - sill;
    box(metal, STEEL, x, sill + h * 0.5, 0.05, width + 0.14, h + 0.14, 0.116);

    buildGlassRibbon(
        builder,
        [
            [x - half, 0.12],
            [x + half, 0.12],
        ],
        sill,
        head,
        {
            n: 4,
            rows,
            tint: 0xa7_ae_ac,
            silver: true,
            split: false,
        },
    );

    level(367);
    box(metal, CONCRETE, x, sill - 0.067, 0.108, width + 0.29, 0.108, 0.31);
    box(metal, STEEL, x, sill + h * 0.5, 0.15, 0.076, h, 0.085);

    for (let i = 1; i < rows; i++) {
        box(metal, STEEL, x, sill + (h * i) / rows, 0.15, width, 0.066, 0.083);
    }

    level();
};

export const buildBrickWorkshop = (builder, building) => {
    const {box, metal, concrete} = builder;
    const {id, height} = building;
    const top = height - 0.19;
    const isMill = id === 41 || id === 42;

    tracedWalls(
        builder,
        building,
        top,
        isMill ? RED_BRICK : OCHRE,
        (i, w, base) => {
            // buildings 24 and 24A have two common walls
            if ((id === 41 && (i === 1 || i === 2)) || (id === 42 && i >= 4)) {
                return;
            }

            box(metal, STEEL, 0, top - 0.09, 0.06, w + 0.26, 0.19, 0.34);
            const bays = Math.max(1, Math.round(w / (isMill ? 6.14 : 7.78)));
            const pitch = w / bays;

            for (let k = 0; k < bays; k++) {
                const x = pitch * (k + 0.5) - w * 0.5;

                if (k && isMill) {
                    box(
                        concrete,
                        CONCRETE,
                        x - pitch * 0.5,
                        (top + base) * 0.5,
                        0.068,
                        0.32,
                        top - base,
                        0.206,
                    );
                }

                if (pitch > 5.28 && (k % 6 === 1 || k === bays - 2) && i !== 0) {
                    buildCargoDoor(builder, x, 0.02, 4.23, base + 0.08, 4.21, STEEL);
                    continue;
                }

                if (id === 41 && i === 0) {
                    for (let j = 0; j < 3; j++) {
                        const sill = 1.38 + 3.18 * j;
                        buildFactoryWindow(builder, x, pitch * 0.71, sill, sill + 1.94, 2);
                    }
                } else if (isMill) {
                    buildFactoryWindow(builder, x, pitch * 0.67, 1.56, top - 1.11, 4);
                } else if (w > 16) {
                    buildFactoryWindow(builder, x, pitch * 0.54, top - 2.61, top - 0.88, 2);
                } else {
                    for (let j = -1; j <= 1; j++) {
                        buildFactoryWindow(
                            builder,
                            x + j * pitch * 0.205,
                            0.76,
                            top - 2.49,
                            top - 0.98,
                            1,
                        );
                    }
                }
            }
        },
        STEEL,
    );
};
