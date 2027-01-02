import {buildPanelEnd} from '../residential/panel-end.js';
import {buildPanelSection} from '../residential/panel-section.js';

import {buildCastleYard} from './castle-yard.js';
import {buildClub} from './club.js';
import {cornerOrigin, frontSections, forEachSection} from './corner-plots.js';
import {buildCornerFurniture} from './furniture.js';

const buildCornerHouses = builder => {
    const {ground, pose} = builder;
    const base = ground(-1.3, -17.151);

    forEachSection(({i, x, z, a, w, d, levels, door, west}) => {
        const y = west ? ground(door[0], door[1]) : base;

        pose(x, y, z, a, () => {
            const edge = !west && i === 3;

            buildPanelSection(builder, w, d, levels, 2.089 + 0.383 * i + a, {
                compact: true,
                whiteTrim: true,
                ivory: !west,
                redTop: !west && i > 0,
                tinted: west,
                patterned: west,
                landingPanels: west || i < 2,
                insetEnd: Number(edge) - Number(west && i === 0),
                edge: edge ? -1 : 0,
            });

            if (i === 0) {
                pose(-w * 0.5, 0, 0, Math.PI * 0.5, () =>
                    buildPanelEnd(builder, d, levels, {ochre: west}),
                );
            }

            const start = west ? 0 : (frontSections[i + 1]?.[4] ?? 0);

            if (west ? i === 3 : start < levels) {
                pose(w * 0.5, 0, 0, -Math.PI * 0.5, () =>
                    buildPanelEnd(builder, d, levels, {start, wing: edge, redTop: edge}),
                );
            }
        });
    });
};

export const registerKomitetskayaCorner = (site, frame) => {
    const f = frame(...cornerOrigin);
    site(f, buildCornerHouses, 1513, 131);
    site(f, buildClub, 676, 81);
    site(f, buildCastleYard, 392, 101);
    site(f, buildCornerFurniture, 379, 135);
};
