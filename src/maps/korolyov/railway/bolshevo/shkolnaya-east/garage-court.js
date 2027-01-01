import {buildConstructionFence} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';
import {buildSpeedMark} from '../../../../../city/roads/speed-mark.js';
import {buildMetalGate} from '../../../streets/1-y-grazhdansky/shkolny-gates.js';
import {buildOverheadLightWire} from '../../../streets/kaliningradskaya/courtyard-lighting.js';
import {buildClimbingVine} from '../school-quarter/grazhdanskaya-corner.js';
import {schoolStreet} from '../school-quarter/street-plan.js';

import {buildCornerHouse} from './corner-house.js';
import {courtEdges, courtSheds, courtPosts, warningPost} from './garage-court-plan.js';
import {
    buildShkolnaya14,
    buildShkolnaya16,
    buildShkolnaya16A,
    buildSalmonWing,
} from './garden-houses.js';
import {buildDoubleGarage, buildBoardStore, courtBuildings} from './yard-garages.js';

const {PI} = Math;
const iron = 0x40_36_33;
const silver = 0x8e_97_9c;
const green = 0x17_5c_46;
const dark = 0x37_32_31;

const buildGreenWicket = builder => {
    const {box, metal, graphic, panel, level} = builder;
    buildMetalGate(builder, 5.183, 1.996, green, iron, true);

    for (const x of [-1.054, 0.096]) {
        box(metal, silver, x, 1.078, 0.207, 0.051, 2.273, 0.071);
    }

    box(metal, silver, -0.479, 2.207, 0.207, 1.204, 0.063, 0.071);
    box(metal, 0x71_86_80, 0.514, 1.158, 0.187, 0.273, 0.211, 0.091);
    box(metal, 0x79_39_33, 0.521, 1.157, 0.243, 0.23, 0.033, 0.036);

    const plate = graphic('bolshevo-green-wicket-16', 416, 338, (ctx, w, h) => {
        for (const stroke of [false, true]) {
            ctx.fillStyle = stroke ? '#eeeee9' : '#597796';
            const inset = stroke ? 11 : 3;
            ctx.beginPath();
            ctx.arc(208, 169, 165 - inset, 0, 2 * PI);
            ctx.fill();
            ctx.beginPath();
            ctx.roundRect(inset, 71 + inset, w - 2 * inset, h - 142 - 2 * inset, 21);
            ctx.fill();
        }

        ctx.fillStyle = '#324a7a';
        ctx.textAlign = 'center';
        ctx.font = 'bold 92px serif';
        ctx.fillText('16', 208, 123);
        ctx.fillRect(61, 136, 294, 4);
        ctx.font = 'bold 44px serif';
        ctx.fillText('ШКОЛЬНАЯ', 208, 193);
        ctx.font = 'bold 42px serif';
        ctx.fillText('кв.2', 208, 248);
    });

    plate.emissiveIntensity = 0.017;
    plate.alphaTest = 0.411;
    level(127);
    panel(plate, 0xff_ff_ff, 0.516, 1.864, 0.233, 0.519, 0.422);
    level();
};

const buildBarSection = ({box, metal}, w, h) => {
    const n = Math.ceil(w / 0.167);

    for (let i = 0; i <= n; i++) {
        box(metal, dark, w * (i / n - 0.5), h * 0.5, 0, 0.043, h, 0.042);
    }

    for (const y of [0.072, h]) {
        box(metal, dark, 0, y, 0, w, 0.072, 0.089);
    }

    for (const dir of [-1, 1]) {
        box(metal, iron, dir * w * 0.5, h * 0.5, 0, 0.122, h + 0.115, 0.111);
    }
};

const buildGarageCourt = builder => {
    const {box, metal, matte, ground, pose, level} = builder;
    const place = (x, z, a, draw) => pose(x, ground(x, z), z, a, draw);

    for (const [tint, high, points, gate] of courtEdges) {
        if (!gate) {
            buildConstructionFence(builder, points, {tint, high});
            continue;
        }

        const [x, z] = points[0],
            [u, v] = points.at(-1);

        const w = Math.hypot(u - x, v - z);
        const angle = Math.atan2(v - z, u - x) + (gate === 'gate' ? PI : 0);

        place((x + u) * 0.5, (z + v) * 0.5, angle, () => {
            if (gate === 'bar') {
                buildBarSection(builder, w, high);
            } else if (gate === 'green') {
                buildGreenWicket(builder);
            } else {
                buildMetalGate(
                    builder,
                    w,
                    high,
                    tint,
                    gate === 'wicket' ? tint : iron,
                    gate === 'wicket',
                );
            }
        });
    }

    place(306.436, 5.259, -0.061, () => {
        box(metal, dark, 0, 2.326, 0, 9.592, 0.146, 0.146);
        box(metal, silver, 0, 2.442, 0, 9.747, 0.084, 0.292, 0, 0.166);
    });

    for (const [i, [x, z, r, w, l, h]] of courtSheds.entries()) {
        place(x, z, r, () => courtBuildings[i](builder, w, l, h));
    }

    for (const [x, z, h] of [
        [311.374, 4.931, 2.143],
        [311.783, 4.89, 2.113],
        [313.163, 4.804, 1.805],
        [315.974, 4.674, 1.885],
        [316.226, 4.662, 2.062],
        [331.237, 4.023, 1.888],
        [332.833, 3.951, 2.052],
        [333.369, 3.92, 1.468],
        [336.276, 3.796, 2.009],
        [338.625, 3.683, 1.834],
        [341.139, 3.587, 1.622],
    ]) {
        pose(x, ground(x, z) + 2.148, z, PI - 0.049, () => buildClimbingVine(builder, h, x));
    }

    for (const [i, [x, z]] of courtPosts.entries()) {
        place(x, z, -0.061, () => {
            box(matte, i ? 0x49_37_33 : 0x5b_46_35, 0, 3.716, 0, 0.183, 8.243, 0.193);

            for (const y of [6.982, 7.383]) {
                box(metal, iron, 0, y, 0, 0.294, 0.083, 0.364);
            }

            if (!i) {
                box(builder.concrete, 0xa7_a6_9d, 0, 0.717, 0.088, 0.226, 1.692, 0.237);
                box(metal, 0xb6_b8_af, -0.016, 4.227, -0.163, 0.28, 0.411, 0.182);
                level(161);

                for (const y of [2.414, 3.525]) {
                    box(metal, iron, 0.453, y, -0.089, 0.986, 0.048, 0.077);
                    box(metal, iron, 0.456, y, 0.354, 0.982, 0.048, 0.077);
                }

                for (const dx of [0, 0.931]) {
                    for (const dz of [-0.092, 0.354]) {
                        box(metal, iron, dx, 2.977, dz, 0.038, 1.171, 0.036);
                    }
                }

                level();
            }
        });
    }

    const [[x0, z0], [x1, z1]] = courtPosts;

    for (const d of [0, 0.401]) {
        buildOverheadLightWire(
            builder,
            [x0, ground(x0, z0) + 6.982 + d, z0],
            [x1, ground(x1, z1) + 6.982 + d, z1],
            1,
            0.839,
        );
    }
};

export const registerGarageCourt = (block, site, frame, cityData) => {
    block(5727, buildBoardStore, 0, 376);
    block(5728, buildShkolnaya14, 0, 517);
    block(6355, buildDoubleGarage, 0, 431);
    block(6267, buildShkolnaya16A, 0, 611);
    block(6357, buildSalmonWing, 0, 414);
    block(6356, buildShkolnaya16, 0, 534);
    block(15_202, buildCornerHouse, PI * 0.5, 611);
    const f = frame(...schoolStreet);

    const u = 325,
        v = 27;

    site(
        frame(...f.at(u, v), f.a),
        builder => {
            builder.pose(-u, 0, -v, 0, () =>
                buildGarageCourt({...builder, f, ground: (x, z) => builder.ground(x - u, z - v)}),
            );
        },
        476,
        65,
    );

    const road = cityData.plan.roads[2223];
    const p = road.at(128.941, 1.459);

    site(
        frame(...f.at(...warningPost), p.a),
        builder => buildRoadSignGroup(builder, [[0, 0, 0, 'school40']]),
        329,
        4.3,
    );

    site(frame(p.x, p.z, p.a), builder => buildSpeedMark(builder, 40), 203, 2.477);
};
