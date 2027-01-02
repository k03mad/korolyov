import {courtOrigin, southSections} from './apartment-plots.js';
import {buildCornerAnnex} from './corner-annex.js';
import {buildPanelEnd} from './panel-end.js';
import {buildPanelSection} from './panel-section.js';
import {buildSouthPlayground} from './playground.js';
import {buildSouthFurniture} from './street-furniture.js';

const buildHouse32 = builder => {
    const level = builder.ground(0, -10.1);

    for (const [i, [x, u, z, v]] of southSections.entries()) {
        builder.pose((x + u) * 0.5, level, (z + v) * 0.5, 0, () => {
            buildPanelSection(builder, u - x, v - z, 10, 2.204 + i * 0.391, {
                edge: i === 3 ? -1 : 0,
                door: i === 1,
                pale: i === 1,
            });

            if (i === 0 || i === 3) {
                const s = i === 0 ? -1 : 1;

                builder.pose(s * (u - x) * 0.5, 0, 0, -s * Math.PI * 0.5, () =>
                    buildPanelEnd(builder, v - z, 10, {wing: s === 1}),
                );
            }
        });
    }
};

export const registerBolshaya32 = (site, frame) => {
    const f = frame(...courtOrigin);
    site(f, buildHouse32, 1562, 52);
    site(f, buildCornerAnnex, 693, 69);
    site(f, buildSouthFurniture, 392, 76);
    site(f, buildSouthPlayground, 391, 47);
};
