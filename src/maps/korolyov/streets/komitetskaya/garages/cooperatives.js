import {createSiteFrame} from '../../../landmarks/site-frames.js';
import {buildOverheadLightWire} from '../../kaliningradskaya/courtyard-lighting.js';

import {
    garagePlots,
    officeRows,
    signalGates,
    signalLights,
    signalOrigin,
} from './cooperatives-plan.js';
import {buildRows} from './rows.js';

const blackPost = 0x2d_2d_2f;
const iron = 0x40_3c_38;
const steel = 0x5e_63_64;
const sides = [-1, 1];

const gate = (builder, w) => {
    const {box, metal, rod, level} = builder;

    for (const s of sides) {
        box(metal, blackPost, s * w * 0.5, 1.072, 0, 0.191, 2.565, 0.172);
        const span = w * 0.5 - 0.079;
        const x = (s * span) / 2;

        for (const y of [0.126, 0.398, 1.988]) {
            box(metal, iron, x, y, 0, span, 0.058, 0.081);
        }

        for (const u of [-1, 1]) {
            box(metal, iron, x + u * (span * 0.5 - 0.023), 1.061, 0, 0.062, 1.924, 0.081);
        }

        rod(metal, iron, [0, 0.191, 0.018], [s * (span - 0.071), 1.969, 0.018], 0.052, 0.063);
        level(245);
        const n = Math.round(span / 0.147);

        for (let j = 1; j < n; j++) {
            box(metal, iron, (s * span * j) / n, 1.085, 0, 0.023, 1.928, 0.024);
        }

        level();
    }

    box(metal, blackPost, 0, 1.017, 0.064, 0.291, 0.122, 0.091);
};

const streetlights = builder => {
    const {box, metal, ground, level, drum} = builder;
    const lamps = new Set();

    for (const line of signalLights) {
        let previous;

        for (const [x, z] of line) {
            const y = ground(x, z);
            const end = [x, y + 6.483, z];

            if (previous) {
                buildOverheadLightWire(builder, previous, end, 1, 0.612);
            }

            previous = end;

            if (lamps.has(x)) {
                continue;
            }

            lamps.add(x);
            drum(builder.matte, 0x93_8f_84, x, y + 3.548, z, 0.142, 7.636, 0.094, 8);
            box(metal, iron, x, y + 6.43, z, 0.657, 0.071, 0.122);

            builder.line(
                metal,
                steel,
                [
                    [x, y + 7.13, z],
                    [x, y + 7.532, z - 0.084],
                    [x, y + 7.681, z - 0.221],
                    [x, y + 7.737, z - 1.397],
                ],
                0.066,
                0.066,
            );

            box(metal, iron, x, y + 7.667, z - 1.353, 0.292, 0.11, 0.433);
            box(builder.lamp, 0xf4_ed_d6, x, y + 7.602, z - 1.353, 0.245, 0.031, 0.358);
            level(185);

            for (const s of sides) {
                drum(metal, iron, x + s * 0.238, y + 6.514, z, 0.069, 0.17, 0.052, 6);
            }

            box(metal, steel, x, y + 1.982, z + 0.143, 0.352, 0.51, 0.145);
            level();
        }
    }
};

const entrance = builder => {
    const {ground, pose} = builder;

    for (const [x, z, u, v] of signalGates) {
        const h = ground(u, v);
        const y = ground(x, z);
        const w = Math.hypot(u - x, v - z);

        pose(
            (x + u) / 2,
            (h + y) / 2,
            (z + v) / 2,
            Math.atan2(v - z, u - x),
            () => gate(builder, w),
            1,
            0,
            Math.atan2(h - y, w),
        );
    }

    streetlights(builder);
};

export const registerKomitetskayaGarages = (block, site, cityData) => {
    for (const [i, plot] of garagePlots.entries()) {
        const id = 15_148 + i;
        const turn = plot.origin[2] - cityData.architecture[id].a;
        block(id, builder => buildRows(builder, plot, i), turn, 692);
    }

    for (const [i, plot] of officeRows.entries()) {
        block(
            2639 + i,
            builder => buildRows(builder, plot, 13 + i, true),
            plot.origin[2] - cityData.architecture[2639 + i].a,
            668,
        );
    }

    site(createSiteFrame(...signalOrigin), entrance, 424, 69);
};
