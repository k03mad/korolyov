import {rect} from '../../../../core/planar.js';

// span both running tracks from outside the platform edges
const portals = [
    [-3244.4, -1261, [39, 43], [-32.61, 18.212, 55.291, 98.984, 150.847, 201.253]],
    [-778, -1358, [68, 95, 71], [-28.013, 14.734, 52.432]],
    [-643, -1365, [68, 99, 84, 91], [-35.833, 7.973, 50.841]],
    [-435, -1360, [84, 91], [-93.818, -30.774, 21.932, 76.933, 138.39]],
];

const intersection = (track, x) => {
    const {rows} = track;

    for (let i = 1; i < rows.length; i++) {
        const a = rows[i - 1],
            b = rows[i];

        if ((a.x - x) * (b.x - x) > 0 || a.x === b.x) {
            continue;
        }

        const k = (x - a.x) / (b.x - a.x);

        return {
            track,
            d: a.d + (b.d - a.d) * k,
            z: a.z + (b.z - a.z) * k,
            y: a.y + (b.y - a.y) * k,
        };
    }
};

export const getRailGantryFrames = cityData => {
    const {lines, railAt} = cityData.trains;
    const frames = [];

    for (const [x0, z0, ids, cuts] of portals) {
        for (const d of cuts) {
            const x = x0 + d;

            const cables = ids.map(id => intersection(lines[id], x)).filter(Boolean);
            cables.sort((a, b) => a.z - b.z);

            const cap = Math.max(...cables.map(p => p.y)) + 8.351;

            const end = (z, dir) => {
                for (let i = 0; i < 32; i++) {
                    const v = z + dir * (3.401 + i * 0.434);
                    const b = rect(x, v, 0.445, 0.527, 0);

                    if (
                        railAt(x, v, 2.854) ||
                        cityData.occupied(b, 0.493) ||
                        cityData.foot(x, v, 0.411) ||
                        cityData.touchRoad(b)
                    ) {
                        continue;
                    }

                    return b;
                }
            };

            const a = end(cables[0].z, -1),
                b = end(cables.at(-1).z, 1);

            if (!a || !b) {
                continue;
            }

            for (const mast of [a, b]) {
                cityData.add(mast, cap - cityData.land(x, mast.z), 'rail');
            }

            for (const {track, d: cablesDepth} of cables) {
                track.hangers.push(cablesDepth);
            }

            frames.push({x, z: z0, cap, cables, left: a.z, right: b.z});
        }
    }

    for (const path of lines) {
        path.hangers.sort((a, b) => a - b);
    }

    return frames;
};
