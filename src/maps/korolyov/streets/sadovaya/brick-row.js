import {buildBrickPorches} from '../../../../city/architecture/apartments/brick-porches.js';
import {buildCompactPanelBlock} from '../../../../city/architecture/apartments/compact-panel-block.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

import {oddHouses, sadovayaSteps} from './brick-row-plan.js';

const buildRedBrickBlock = (builder, b) => {
    const {pose, metal, matte, box} = builder;
    const seven = b.id === 2585;

    buildCompactPanelBlock(builder, b, seven ? 0xb7_66_42 : 0xae_60_3e, 0x82_43_3b, true, {
        buildPorches: () =>
            buildBrickPorches(builder, b, sadovayaSteps(b), seven ? 0x72_27_20 : 0x61_2c_26),
        hasGrilles: (s, i) => (s > 0 ? i % 4 !== 1 : i % 5 === 3),
        balconyAt: (s, i) => (s > 0 ? i % 10 === 0 || i % 10 === 8 : i % 5 === 1 || i % 5 === 4),
        endWindows: 2,
    });

    const h = (b.height - 0.988) / 5;
    const bay = b.w / 20;

    for (const s of [-1, 1]) {
        pose(0, 0, b.l * 0.5 * s, s < 0 ? Math.PI : 0, () => {
            box(matte, 0x7d_4c_42, 0, 0.851, 0.075, b.w + 0.095, 0.158, 0.152);
            builder.level(238);

            for (let i = 0; i < 20; i++) {
                const x = (i - 9.5) * bay;
                const stairs = s > 0 && i % 5 === 2;

                for (let j = 0; j < 5; j++) {
                    const y = 0.722 + h * (j + 0.5) + (stairs ? 1.071 : 0.835);
                    box(matte, 0xc0_ac_91, x, y, 0.041, stairs ? 1.532 : 2.021, 0.151, 0.093);
                }

                if (s > 0 && seven && i % 5 < 2) {
                    for (let k = 0; k < 8; k++) {
                        for (const dir of [-1, 1]) {
                            box(
                                matte,
                                0xdd_d1_b7,
                                x + dir * (i % 5 === 1 ? 1.016 : 0.921),
                                1.498 + k * 0.199,
                                0.027,
                                0.194,
                                0.069,
                                0.069,
                            );
                        }
                    }
                }
            }

            builder.level();

            if (s > 0) {
                for (const [x] of sadovayaSteps(b)) {
                    builder.line(
                        metal,
                        0xd1_a7_51,
                        [
                            [x + 2.068, 3.737, 0.124],
                            [x + 2.068, 1.467, 0.124],
                            [x + 1.882, 1.283, 0.124],
                            [x + 1.634, 1.283, 0.124],
                        ],
                        0.047,
                    );
                }
            }
        });
    }
};

// a short brick gable shares the maintenance building with a long row of lower sheds
const buildPreschoolStore = (builder, b) => {
    const {box, metal, matte} = builder;
    const span = 9.248;
    const x = (b.w - span) * 0.5;
    const h = b.height;
    const v = b.l * 0.5;
    const grey = 0x9a_9b_94;
    const red = 0x9c_57_38;
    box(matte, 0xc2_bd_ab, 0, h * 0.5 - 0.634, 0, b.w, h + 0.589, b.l);
    box(matte, red, x, h * 0.5 - 0.316, 0, span, h + 0.632, b.l);

    buildElevation(builder, {
        x,
        w: span,
        z: v + 0.027,
        base: 0.058,
        h: h - 0.061,
        width: 0,
        tile: wallFinish.brick,
        color: red,
    });

    gabled(builder, x, h, v, span, b.l, 1.748, red, 0x78_65_54, 0x4e_48_3a, 0.252);

    box(
        builder.corrugated,
        0x65_64_5c,
        -span * 0.5,
        h - 0.207,
        0,
        b.w - span + 0.431,
        0.112,
        b.l + 0.602,
        0,
        0.039,
    );

    box(metal, grey, 0, 0.184, v + 0.073, b.w, 0.448, 0.157);
    box(metal, 0x64_63_59, x, h + 0.566, v + 0.078, 0.844, 0.812, 0.143);
    const count = 4;
    builder.level(195);

    for (let i = 0; i < count; i++) {
        const u = ((i + 0.5) * (b.w - span)) / count - b.w * 0.5;
        box(matte, 0x9a_94_82, u, 1.681, v + 0.023, 0.151, 2.447, 0.122);
        box(metal, 0x6a_64_5e, u, 2.648, v + 0.092, 0.443, 0.252, 0.077);
        box(metal, grey, u, 2.703, v + 0.172, 0.457, 0.053, 0.172);
    }

    for (let k = 0; k < 7; k++) {
        box(metal, 0x43_3c_31, x, h + 0.249 + k * 0.105, v + 0.161, 0.774, 0.066, 0.049);
    }

    builder.level();

    builder.pose(-b.w * 0.5, 0, 0, Math.PI * 0.5, () => {
        box(metal, 0x62_38_30, 0, 1.437, 0.072, 6.972, 2.949, 0.092);

        for (const s of [-1, 1]) {
            box(metal, 0xa9_46_39, 1.726 * s, 1.395, 0.142, 3.391, 2.854, 0.104);
            box(metal, grey, s * 0.231, 1.456, 0.251, 0.054, 0.297, 0.091);
        }
    });
};

export const registerSadovayaBrickRow = block => {
    for (const id of oddHouses) {
        block(id, buildRedBrickBlock, Math.PI, 987);
    }

    block(2593, buildPreschoolStore, Math.PI, 497);
};
