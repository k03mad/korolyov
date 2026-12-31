import {rect} from '../../../../core/planar.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

// span both running tracks from outside the platform edges
const portals = [
    [-3244.4, -1261, [39, 43], [-32.61, 18.212, 55.291, 98.984, 150.847, 201.253]],
    [-778, -1358, [68, 95, 71], [-28.013, 14.734, 52.432]],
    [-643, -1365, [68, 99, 84, 91], [-35.833, 7.973, 50.841]],
    [-435, -1360, [84, 91], [-93.818, -30.774, 21.932, 76.933, 138.39]],
];

const intersection = (track, f) => {
    const {rows} = track;

    for (let i = 1; i < rows.length; i++) {
        const a = rows[i - 1],
            b = rows[i];

        const u = (a.x - f.x) * f.c + (a.z - f.z) * f.s;
        const v = (b.x - f.x) * f.c + (b.z - f.z) * f.s;

        if (u * v > 0 || Math.abs(u - v) < 0.0001) {
            continue;
        }

        const k = u / (u - v);
        const [, z] = f.local(a.x + (b.x - a.x) * k, a.z + (b.z - a.z) * k);
        return {track, d: a.d + (b.d - a.d) * k, z, y: a.y + (b.y - a.y) * k};
    }
};

export const getRailGantryFrames = cityData => {
    const {lines, railAt, chelyuskinskaya} = cityData.trains;
    const frames = [];

    const portal = (f, tracks) => {
        const cables = tracks.map(track => intersection(track, f)).filter(Boolean);

        if (cables.length === 0) {
            return;
        }

        cables.sort((a, b) => a.z - b.z);
        const cap = Math.max(...cables.map(p => p.y)) + 8.351;

        const end = (z, dir) => {
            for (let i = 0; i < 32; i++) {
                const v = z + dir * (3.401 + i * 0.434);
                const [x, south] = f.at(0, v);
                const body = rect(x, south, 0.445, 0.527, f.a);

                if (
                    railAt(x, south, 2.854) ||
                    cityData.occupied(body, 0.493) ||
                    cityData.foot(x, south, 0.411) ||
                    cityData.touchRoad(body)
                ) {
                    continue;
                }

                return {body, v};
            }
        };

        const a = end(cables[0].z, -1),
            b = end(cables.at(-1).z, 1);

        if (!a || !b) {
            return;
        }

        for (const {body} of [a, b]) {
            cityData.add(body, cap - cityData.land(body.x, body.z), 'rail');
        }

        for (const {track, d} of cables) {
            track.hangers.push(d);
        }

        frames.push({f, cap, cables, left: a.v, right: b.v});
    };

    for (const [x, z, ids, cuts] of portals) {
        const tracks = ids.map(id => lines[id]);

        for (const d of cuts) {
            portal(createSiteFrame(x + d, z), tracks);
        }
    }

    // the crossbeams turn with the four running tracks around the island
    const inner = chelyuskinskaya[1];

    for (let d = 15.71; d < inner.length - 4; d += 47.16) {
        const p = inner.at(d, -5.127);
        portal(createSiteFrame(p.x, p.z, p.a + Math.PI * 0.5), chelyuskinskaya);
    }

    for (const path of lines) {
        path.hangers.sort((a, b) => a - b);
    }

    return frames;
};
