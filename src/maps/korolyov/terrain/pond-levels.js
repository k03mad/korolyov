import {korolyovLandGrid, rasterizeLandPolygon} from './rasterization.js';
import {forEachRiverSample, getKorolyovSurveyData} from './water.js';

export const groundGrid = {nx: 1217, nz: 1153, pitch: 10};
const {nx, nz, pitch} = groundGrid;
const {west, north, step, columns} = korolyovLandGrid;

// long stretches of the Klyazma and Ucha have a fall even where both banks are mapped
const reaches = new Set([1, 162, 181, 213, 215, 236]);
const neighbors = [-1, 1, -nx, nx, -nx - 1, -nx + 1, nx - 1, nx + 1];

// each wet texel shares its four height samples with the adjoining cells
const pondNodes = () => {
    const wet = new Set();

    for (const [id, [type, outline, holes]] of getKorolyovSurveyData().zones.entries()) {
        if (type !== 0 || reaches.has(id)) {
            continue;
        }

        rasterizeLandPolygon(outline, holes, (start, end) => {
            const z = Math.floor(start / columns);
            const row = Math.round(((z + 0.5) * step) / pitch) * nx;

            for (let i = start; i < end; i++) {
                const node = row + Math.round((((i % columns) + 0.5) * step) / pitch);
                wet.add(node);

                for (const offset of neighbors) {
                    wet.add(node + offset);
                }
            }
        });
    }

    return wet;
};

// lock the channel before blending nearby banks, particularly the dyke along Rybkhoz
const riverNodes = (heights, shore) => {
    const nearest = new Map();

    forEachRiverSample((x, z, level, name) => {
        const u = (x - west) / pitch,
            v = (z - north) / pitch;

        for (let j = Math.floor(v) - 2; j <= Math.ceil(v) + 2; j++) {
            for (let i = Math.floor(u) - 2; i <= Math.ceil(u) + 2; i++) {
                const node = j * nx + i;
                const dist = (i - u) ** 2 + (j - v) ** 2;
                const last = nearest.get(node);

                // preserve the water across the dyke even where the two banks share a grid cell
                const pond = last === undefined && heights[node] && name !== 'Яуза';

                if (dist > (last ?? (pond ? 0.93 : 6.25))) {
                    continue;
                }

                if (last === undefined) {
                    shore.push(node);
                }

                nearest.set(node, dist);
                heights[node] = Math.round(level * 1024);
            }
        }
    });
};

// pin touching pools to one plane after the valley and canopy corrections on the 40 m survey
export const levelWaterGrid = (land, gradedAreas) => {
    const wet = pondNodes();
    const heights = new Uint16Array(nx * nz);
    const ground = i => land(west + (i % nx) * pitch, north + Math.floor(i / nx) * pitch);
    const shore = [];

    for (const seed of wet) {
        const patch = [seed];
        wet.delete(seed);

        for (const node of patch) {
            for (const offset of neighbors) {
                if (wet.delete(node + offset)) {
                    patch.push(node + offset);
                }
            }
        }

        const bank = patch.map(i => ground(i)).toSorted((a, b) => a - b);
        const level = Math.round(bank[Math.floor(bank.length * 0.36)] * 1024);

        for (const node of patch) {
            heights[node] = level;
        }

        for (const node of patch) {
            if (neighbors.some(offset => !heights[node + offset])) {
                shore.push(node);
            }
        }
    }

    riverNodes(heights, shore);

    // blend the bank into the unmodified hillside without introducing a ledge at the waterline
    let front = shore;

    for (const weight of [0.948, 0.826, 0.692, 0.546, 0.376, 0.212, 0.077]) {
        const next = new Set();

        for (const node of front) {
            for (const offset of neighbors) {
                const index = node + offset;

                if (!heights[index] && index > nx && index < nx * (nz - 1)) {
                    next.add(index);
                }
            }
        }

        const targets = [];

        for (const i of next) {
            let count = 0,
                total = 0;

            for (const offset of neighbors) {
                const y = heights[i + offset];

                if (y) {
                    total += y;
                    count++;
                }
            }

            targets.push([
                i,
                Math.round((total / count) * weight + ground(i) * 1024 * (1 - weight)),
            ]);
        }

        for (const [i, y] of targets) {
            heights[i] = y;
        }

        front = next;
    }

    // use the same bilinear base as the terrain texture under long engineered slopes
    for (const [x0, z0, x1, z1] of gradedAreas) {
        const left = Math.max(0, Math.floor((x0 - west) / pitch));
        const right = Math.min(nx - 1, Math.ceil((x1 - west) / pitch));
        const top = Math.max(0, Math.floor((z0 - north) / pitch));
        const bottom = Math.min(nz - 1, Math.ceil((z1 - north) / pitch));

        for (let j = top; j <= bottom; j++) {
            for (let i = left; i <= right; i++) {
                const node = j * nx + i;
                heights[node] ||= Math.round(ground(node) * 1024);
            }
        }
    }

    return (x, z) => {
        const u = (x - west) / pitch,
            v = (z - north) / pitch;

        const i = Math.floor(u),
            j = Math.floor(v);

        const a = j * nx + i;

        if (!(heights[a] || heights[a + 1] || heights[a + nx] || heights[a + nx + 1])) {
            return land(x, z);
        }

        const dx = u - i,
            dz = v - j;

        const level = k => heights[k] / 1024 || ground(k);
        const top = level(a) * (1 - dx) + level(a + 1) * dx;
        const bottom = level(a + nx) * (1 - dx) + level(a + nx + 1) * dx;
        return top * (1 - dz) + bottom * dz;
    };
};
