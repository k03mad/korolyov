import {buildBrickPorches} from '../../../../city/architecture/apartments/brick-porches.js';
import {buildCompactPanelBlock} from '../../../../city/architecture/apartments/compact-panel-block.js';
import {buildYardBins} from '../../../../city/furniture/covered-bins.js';
import {buildPlayBorder} from '../../../../city/furniture/playground-edges.js';
import {
    buildSlideTower,
    buildRoundabout,
    buildRopePyramid,
    buildSeesaw,
    buildTwinSlides,
    buildPairedSwings,
} from '../../../../city/furniture/slide-tower.js';
import {buildPlayHouse, buildSandbox} from '../../../../city/furniture/small-playground.js';
import {mat} from '../../../../city/furniture/sports-ground.js';

import {
    bins,
    nearSubstation,
    courtEdges,
    court10,
    court6,
    northernPlay,
    southernPlay,
    taxi,
} from './courts-plan.js';
import {sadovayaHouseRow, house10ADoors} from './housing-plan.js';
import {buildSubstation38} from './substation-38.js';
import {buildVictoryMural} from './victory-mural.js';

const buildTaxiSign = builder => {
    const {box, metal} = builder;
    const [x, z] = taxi;

    const sign = builder.graphic('sadovaya-taxi', 256, 320, ctx => {
        ctx.fillStyle = '#2262ac';
        ctx.fillRect(0, 0, 256, 320);
        ctx.fillStyle = '#f0eee3';
        ctx.fillRect(22, 25, 212, 190);
        ctx.fillStyle = '#20272b';
        ctx.fillRect(37, 118, 182, 41);
        ctx.beginPath();
        ctx.moveTo(58, 125);
        ctx.lineTo(91, 79);
        ctx.lineTo(163, 79);
        ctx.lineTo(196, 125);
        ctx.fill();
        ctx.fillRect(105, 65, 41, 17);
        ctx.fillStyle = '#f0eee3';
        ctx.beginPath();
        ctx.moveTo(80, 113);
        ctx.lineTo(96, 88);
        ctx.lineTo(153, 88);
        ctx.lineTo(172, 113);
        ctx.fill();
        ctx.fillRect(123, 86, 10, 31);

        for (const u of [75, 179]) {
            ctx.beginPath();
            ctx.arc(u, 159, 18, 0, 2 * Math.PI);
            ctx.fillStyle = '#20272b';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(u, 159, 7, 0, 2 * Math.PI);
            ctx.fillStyle = '#f0eee3';
            ctx.fill();
        }

        ctx.fillStyle = '#f3f2ef';
        ctx.font = 'bold 56px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('ТАКСИ', 128, 288, 214);
    });

    builder.pose(x, builder.ground(x, z), z, -0.249, () => {
        builder.drum(metal, 0x88_89_86, 0, 1.027, 0, 0.049, 2.447, 0.041, 8);
        box(metal, 0xac_ac_a3, 0, 2.132, 0.064, 0.588, 0.728, 0.042);
        builder.panel(sign, 0xff_ff_ff, 0, 2.134, 0.091, 0.572, 0.71);
    });
};

const buildPlayArea = (builder, toys) => {
    const north = toys === northernPlay;
    const x = north ? 9.627 : 6.657;
    const z = north ? 6.751 : 7.683;
    const split = north ? 2.467 : 0;
    mat(builder, -x, -z, split, z, north ? 0x58_74_8a : 0x42_49_54);
    mat(builder, split, -z, x, z, north ? 0x62_6c_91 : 0x42_49_54);

    const objects = {
        slide: buildSlideTower,
        rope: buildRopePyramid,
        seesaw: buildSeesaw,
        twin: buildTwinSlides,
        sand: buildSandbox,
        hut: buildPlayHouse,
        round: buildRoundabout,
    };

    for (const toy of toys) {
        const [kind, u, v] = toy;
        const a = toy[5];

        builder.pose(u, builder.ground(u, v), v, a, () => {
            if (kind === 'swing') {
                buildPairedSwings(builder, north);
            } else {
                objects[kind](builder);
            }
        });
    }

    builder.level(179);
    buildPlayBorder(builder, visit => courtEdges(north, visit), north);
    builder.level();

    if (!north) {
        buildTaxiSign(builder);
    }
};

export const registerSadovayaCourts = (block, site, frame) => {
    for (const [id, turn, tint, base] of sadovayaHouseRow) {
        block(
            id,
            (builder, b) => {
                const options =
                    id === 2581
                        ? {
                              buildPorches: () =>
                                  buildBrickPorches(builder, b, house10ADoors(b), 0x6a_35_2b),
                              hasGrilles: (s, i) => s === 1 && i % 3 === 0,
                              endWindows: 2,
                          }
                        : {};

                buildCompactPanelBlock(builder, b, tint, base, true, options);
            },
            turn,
            977,
        );
    }

    block(15_167, buildVictoryMural, 0, 532);
    block(15_166, buildSubstation38, -Math.PI * 0.5, 523);
    site(frame(...court10), builder => buildPlayArea(builder, northernPlay), 338, 13);
    site(frame(...court6), builder => buildPlayArea(builder, southernPlay), 351, 14);
    site(frame(...bins), buildYardBins, 267, 5);
    site(frame(...nearSubstation), buildYardBins, 267, 5);

    for (const id of [2570, 2571]) {
        block(
            id,
            (builder, b) => {
                const north = id === 2570;

                buildCompactPanelBlock(
                    builder,
                    b,
                    north ? 0xe1_ce_98 : 0xe9_d8_ad,
                    north ? 0x9a_45_43 : 0x93_4d_41,
                    false,
                    {
                        endWindows: 2,
                        hasGrilles: (s, i) => (s === 1 ? i % 4 === 0 : i % 5 === 3),
                    },
                );
            },
            0,
            1038,
        );
    }
};
