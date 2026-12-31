import {addVergeGuardrail} from './guardrails.js';

// the right-hand branch joins the crest in a third lane, so the two inner beams end before the merge
export const prepareBolshevoApproaches = cityData => {
    const {roads} = cityData.plan;

    const runs = [
        [2142, 35.87, 126.6, 4.704],
        [2142, 1.835, 128, -4.794],
        [2142, 128, roads[2142].length, -4.794, -6.155],
        [2145, 82.73, 108.193, -3.077],
        [2145, 82.73, 117.541, 3.07],
        [2145, 117.541, roads[2145].length, 3.07, 6.212],
        [2158, 0, roads[2158].length, -6.155, -6.026],
        [2158, 0, roads[2158].length, 6.212, 6.026],
        [2146, 0, roads[2146].length, -4.326, -6.158],
        [2146, 0, roads[2146].length, 4.326, 6.158],
        [2177, 0, roads[2177].length, -6.158, -4.775],
        [2177, 0, roads[2177].length, 6.158, 6.321],
    ];

    for (const run of runs) {
        const road = roads[run[0]];
        road.retaining ??= [];
        addVergeGuardrail(cityData, ...run);
    }
};

export const buildApproachWalls = (road, bridge, strip) => {
    for (const {p, q} of road.retaining) {
        const side = Math.sign(p.u);
        const outer = side * 0.209;
        const inner = v => side * (road.half - 0.082) - v.u;
        strip(bridge, p, q, inner, outer, -0.018, 0.032, [0.683, 0.69, 0.686]);
        const bottom = -Math.max(p.lift, q.lift) - 0.324;
        strip(bridge, p, q, outer, side * 0.26, bottom, 0.031, [0.748, 0.71, 0.674], 3.26, true);

        strip(
            bridge,
            p,
            q,
            side * 0.277,
            side * 0.275,
            -0.251,
            0.037,
            [0.911, 0.894, 0.861],
            2.65,
            true,
        );
    }
};
