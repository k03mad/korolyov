import {buildTimberDeck} from '../../../city/furniture/boardwalk.js';
import {rect} from '../../../core/planar.js';

// each of these short ways spans just the stream, with a different trail on either bank
const bridges = [
    [335, 1.53],
    [272, 1.33],
    [1808, 1.21],
    [232, 1.42],
    [260, 1.751],
    [103, 1.119],
    [104, 1.247],
    [12, 1.268],
];

export const prepareWoodlandCrossings = (cityData, createSiteFrame) => {
    cityData.streamBridges = bridges.map(([id, width]) => {
        const [x, z, u, v] = cityData.plan.sides[id][1].map(n => n * 0.1);
        const f = createSiteFrame((x + u) * 0.5, (z + v) * 0.5, Math.atan2(x - u, v - z));
        const length = Math.hypot(u - x, v - z);
        const hasShelf = id === 335;
        cityData.footbridges.set(id, null);

        for (const s of [-1, 1]) {
            const [a, b] = f.at(s * (width - 0.073) * 0.5, 0);
            cityData.add(rect(a, b, 0.12, length - 0.092, f.a), 1.164, 'wood');
        }

        return {f, width, length, hasShelf};
    });
};

const span = (builder, {width, length, hasShelf}) => {
    const {box, rod, matte, level} = builder;

    const grey = 0x75_64_53,
        wood = 0x88_64_45;

    const half = length * 0.5;
    const height = hasShelf ? 0.408 : 0.294;
    const n = Math.ceil(length / 2.721);
    buildTimberDeck(builder, 0, 0, width, length + 0.23, height);

    for (const s of [-1, 1]) {
        const x = s * (width - 0.072) * 0.5;
        const log = x * 0.714;
        rod(matte, grey, [log, height - 0.242, -half], [log, height - 0.242, half], 0.12);
        box(matte, wood, x, height + 0.918, 0, 0.115, 0.084, length);

        for (let j = 0; j <= n; j++) {
            const z = -half + 0.087 + ((length - 0.174) * j) / n;
            box(matte, grey, x, height + 0.387, z, 0.079, 1.135, 0.098);

            if (j % 2 === 0 || j === n) {
                box(matte, grey, log, height - 0.529, z, 0.137, 0.739, 0.151);
                box(matte, wood, x * 0.51, height - 0.136, z, width * 0.573, 0.128, 0.129);
            }
        }

        level(123);

        if (hasShelf) {
            box(matte, wood, x, height + 0.426, 0, 0.048, 0.083, length);

            for (let j = 0; j <= n; j += 2) {
                const z = -half + 0.087 + ((length - 0.174) * j) / n;

                rod(
                    matte,
                    wood,
                    [x, height + 0.132, z],
                    [x, height + 0.886, z + (j === n ? -0.68 : 0.68)],
                    0.041,
                );
            }
        }

        level();
    }

    for (const sign of [-1, 1]) {
        for (let i = 1; i <= (hasShelf ? 2 : 1); i++) {
            const h = height - i * 0.139;

            box(
                matte,
                grey,
                0,
                h * 0.5 - 0.041,
                sign * (half + 0.293 * i),
                width + 0.062,
                h + 0.082,
                0.371,
            );
        }
    }

    if (hasShelf) {
        const x = width * 0.5 + 0.093;
        box(matte, 0x96_6f_4d, x, height + 0.988, 0, 0.411, 0.052, 1.197);

        for (const z of [-0.411, 0.411]) {
            rod(matte, grey, [x - 0.124, height + 0.437, z], [x + 0.126, height + 0.95, z], 0.038);
        }
    }
};

export const buildWoodlandCrossings = (site, cityData) => {
    for (const bridge of cityData.streamBridges) {
        const {f, length} = bridge;
        const left = cityData.land(...f.at(0, -length * 0.5));
        const right = cityData.land(...f.at(0, length * 0.5));
        const tilt = Math.atan2(left - right, length);
        const mid = (left + right) * 0.5 - cityData.land(f.x, f.z);
        site(f, b => b.pose(0, mid, 0, 0, () => span(b, bridge), 1, tilt), 256);
    }
};
