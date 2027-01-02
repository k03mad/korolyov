import {buildChainLink} from '../../../../../city/furniture/chain-link.js';
import {buildYardBins} from '../../../../../city/furniture/covered-bins.js';
import {buildConstructionFence} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';
import {buildOverheadLightWire} from '../../../streets/kaliningradskaya/courtyard-lighting.js';

import {buildRedBrickHouse} from './brick-houses.js';
import {buildCornerWall} from './corner-wall.js';
import {buildSandHouse} from './sand-house.js';
import {buildShkolnaya4} from './school-house.js';
import {
    gardenEdges,
    schoolYards,
    schoolPosts,
    schoolSigns,
    courtPosts,
    garageFence,
    bins,
} from './yard-plan.js';

const iron = 0x5d_51_47;
const steel = 0x83_78_6c;

const buildPoleFrame = ({box, metal, rod}) => {
    const tint = 0x91_69_4a;

    for (const dir of [-1, 1]) {
        const x = dir * 0.387;
        box(metal, tint, x, 4.611, 0.792, 0.067, 1.227, 0.055);
        rod(metal, tint, [0, 3.126, 0.017], [x, 4.018, 0.836], 0.067);

        for (const y of [4.018, 5.206]) {
            box(metal, tint, x, y, 0.387, 0.069, 0.056, 0.871);
        }
    }

    for (const y of [4.018, 5.206]) {
        for (const z of [0.087, 0.792]) {
            box(metal, tint, 0, y, z, 0.808, 0.051, 0.067);
        }
    }
};

const buildPoles = builder => {
    const {box, level, ground, concrete, metal, matte, pose} = builder;

    for (const [i, [x, z, h]] of [...schoolPosts, ...courtPosts].entries()) {
        const isStreet = i < schoolPosts.length;
        const isWood = i === 2 || i === 4;

        pose(x, ground(x, z), z, isStreet ? -0.825 : 0, () => {
            box(
                isWood ? matte : concrete,
                isWood ? 0x76_57_41 : 0xb4_ae_a0,
                0,
                h * 0.5 - 0.114,
                0,
                0.248,
                h + 0.227,
                0.251,
            );

            box(metal, iron, 0, h - 0.187, 0, 0.114, 0.078, 1.255);

            if (isStreet && i !== 4) {
                builder.line(
                    metal,
                    steel,
                    [
                        [0, 6.016, -0.063],
                        [0, 6.583, -0.726],
                        [0, 6.754, -1.272],
                        [0, 6.77, -1.779],
                    ],
                    0.084,
                    0.075,
                );

                box(metal, steel, 0, 6.769, -1.906, 0.329, 0.136, 0.949);
                box(matte, 0xeb_e6_d9, 0, 6.677, -1.946, 0.284, 0.082, 0.761);
            }

            level(192);

            for (const offset of [-0.521, 0.521]) {
                box(metal, iron, 0, h - 0.088, offset, 0.094, 0.191, 0.086);
                box(matte, 0x60_51_41, 0, h + 0.029, offset, 0.137, 0.129, 0.129);
            }

            if (i === 2) {
                buildPoleFrame(builder);
            }

            if (isStreet) {
                for (const y of [1.435, 1.889, 2.214]) {
                    box(matte, 0xdb_cd_b0, 0.017, y, -0.133, 0.178, 0.227, 0.018, 0, 0, -0.09);
                }
            }

            level();
        });
    }

    const connect = line => {
        for (const t of [-0.521, 0.521]) {
            const p = post => {
                const [x, z, h] = post;
                const a = schoolPosts.includes(post) ? -0.825 : 0;
                return [x - Math.sin(a) * t, ground(x, z) + h + 0.032, z + Math.cos(a) * t];
            };

            for (let i = 1; i < line.length; i++) {
                const v = p(line[i - 1]),
                    w = p(line[i]);

                const d = Math.hypot(v[0] - w[0], v[2] - w[2]);
                buildOverheadLightWire(builder, v, w, 1, d * (0.033 + 0.007 * t));
            }
        }
    };

    connect(schoolPosts);
    connect([schoolPosts[0], ...courtPosts.slice(0, 6)]);
    connect([schoolPosts[3], ...courtPosts.slice(6)]);
};

const buildRailwayYards = builder => {
    buildRoadSignGroup(builder, schoolSigns);
    buildPoles(builder);

    buildChainLink(builder, gardenEdges);
    buildConstructionFence(builder, garageFence, {tint: 0x75_43_32, high: 2.069});

    const [x, z, a] = bins;
    builder.pose(x, builder.ground(x, z), z, a, () => buildYardBins(builder));
};

export const registerBolshevoSchoolQuarter = (block, site, frame) => {
    block(5947, buildCornerWall, 0, 428);
    block(5803, buildShkolnaya4, 0, 638);
    block(5804, buildSandHouse, Math.PI, 659);
    block(5805, buildRedBrickHouse, Math.PI, 668);
    block(5807, buildRedBrickHouse, Math.PI, 694);
    site(frame(...schoolYards), buildRailwayYards, 550, 121);
};
