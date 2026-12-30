import {addBuildingVolumes} from '../../../prospekt-korolyova/arcades/arcade-plan.js';

const {PI} = Math;
const redResidenceCentre = -3.194;
const redFront = 23.867;
export {redResidenceCentre};

export const RED_RESIDENCE_FLOOR_HEIGHT = 3.204,
    RED_RESIDENCE_SHOP_TOP = 4.966;

const overhead = RED_RESIDENCE_SHOP_TOP + RED_RESIDENCE_FLOOR_HEIGHT * 9;
export const RED_RESIDENCE_MAIN_ROOF = overhead + 2.787;

export const RED_RESIDENCE_SIDE_ROOF = RED_RESIDENCE_MAIN_ROOF - 2 * RED_RESIDENCE_FLOOR_HEIGHT,
    RED_RESIDENCE_WING_ROOF = RED_RESIDENCE_SHOP_TOP + 6 * RED_RESIDENCE_FLOOR_HEIGHT + 0.459;

// coordinates relative to the axis of the painted semicircle above the two portals
const walls = [
    ['centre', 3.689, redFront],
    ['jamb', 3.689, 25.764],
    ['gallery', 10.311, 25.764],
    ['jamb', 10.311, redFront],
    ['blind', 14.211, redFront],
    ['jamb', 14.211, 24.514],
    ['stair', 18.348, 24.514],
    ['jamb', 18.348, redFront],
    ['pair', 24.368, redFront],
    ['bow', 30.817, 20.981],
    ['angle', 35.706, 16.282],
    ['peak', 39.103, 12.875],
    ['end', 42.279, 9.698],
];

const redArc = s => {
    const sections = [];
    let pt = [redResidenceCentre - 3.689, redFront];

    for (const [role, u, v] of walls) {
        const q = [redResidenceCentre + s * u, v];

        if (role !== 'centre' || s === 1) {
            sections.push({role, s, line: s === 1 ? [pt, q] : [q, pt]});
        }

        pt = q;
    }

    const corner = s > 0 ? [61.966, -8.674] : [-61.966, -4.71];
    sections.push({role: 'wing', s, line: s > 0 ? [pt, corner] : [corner, pt]});
    return sections;
};

const leftArc = redArc(-1);
leftArc.reverse();

export const redResidenceFrontage = [...leftArc, ...redArc(1)];

export const redResidenceRear = [
    [61.966, -8.674],
    [44.863, -26.051],
    [36.556, -18.556],
    [42.171, -12.662],
    [23.305, 5.403],
    [17.863, 8.501],
    [-24.113, 8.501],
    [-33.745, 0.071],
    [-41.261, -8.518],
    [-36.018, -14.296],
    [-44.218, -22.55],
    [-61.966, -4.71],
];

export const getRedResidenceOutline = b => {
    const path = [...redResidenceFrontage.map(q => q.line[0]), ...redResidenceRear.slice(0, -1)];

    path.reverse();

    return path.flatMap(([x, z]) => [
        10 * (b.x - x * b.c + z * b.s),
        10 * (b.z - x * b.s - z * b.c),
    ]);
};

export const getRedResidenceWallAxis = ([[x, z], [u, v]]) => {
    const a = Math.atan2(v - z, u - x);
    const w = Math.hypot(u - x, v - z);
    return {x: (x + u) * 0.5, z: (z + v) * 0.5, w, a};
};

export const redResidenceYardEntries = [
    [9.532, 8.501, PI],
    [-13.733, 8.501, PI],
];

const firs = [
    [-18.711, 27.973, 8.417],
    [-15.142, 28.998, 11.284],
    [-5.747, 28.878, 13.511],
    [-0.059, 29.348, 11.057],
    [8.741, 29.269, 12.208],
    [13.992, 28.143, 13.523],
    [17.568, 27.653, 7.143],
];

const redSpaces = [
    [-1.832, 34.512, 0.021, '111101110010111'],
    [45.555, 28.594, PI - 0.795, '11101110111101011'],
    [-44.902, 27.755, PI + 0.757, '101111001111101'],
];

// low retaining walls flank each pair of shop doors under the projecting bays
export const getRedResidenceLandings = (s, w) =>
    [-1, 1].map(side => {
        const span = side === s ? 8.534 : 6.105;
        const a = side === s ? -0.346 * side : -0.417 * side;
        const x = side * (w * 0.5 - 0.541 + span * 0.5 * Math.cos(a));
        const z = side * span * 0.5 * Math.sin(a) - 0.232;
        return {side, span, a, x, z};
    });

export const prepareRedResidenceCourt = (
    cityData,
    {estate, frame, block, pad, pave, apron, glow, lot, tiles, path},
) => {
    const {f, tree, porch, plantedBed} = estate(5364, PI);
    const b = cityData.architecture[5364];

    addBuildingVolumes(b, f, [
        [-19.311, 8.501, 12.811, 24.396, RED_RESIDENCE_MAIN_ROOF],
        [-27.398, 8.501, 21.173, 23.871, RED_RESIDENCE_SIDE_ROOF],
    ]);

    for (const s of [-1, 1]) {
        for (const {role, line} of redArc(s)) {
            if (!['bow', 'peak', 'gallery', 'wing', 'angle'].includes(role)) {
                continue;
            }

            const {x, z, a, w} = getRedResidenceWallAxis(line);
            const l = role === 'peak' ? 17.17 : 15.36;
            const [u, v] = f.at(x + Math.sin(a) * l * 0.5, z - Math.cos(a) * l * 0.5);

            let selectedHeight;

            if (role === 'wing') {
                selectedHeight = RED_RESIDENCE_WING_ROOF;
            } else {
                selectedHeight =
                    role === 'gallery' ? RED_RESIDENCE_MAIN_ROOF : RED_RESIDENCE_SIDE_ROOF;
            }

            b.volumes.push({
                x: u,
                z: v,
                a: f.a + a,
                width: w + 0.376,
                depth: l,
                height: selectedHeight,
            });

            const g = frame(...f.at(x, z), f.a + a);

            const steps = (stepsX, d, stepsWidth, h) => {
                block(g, stepsX, d * 0.5, stepsWidth, d, h);
                glow(g, stepsX, Math.min(d - 0.084, 1.492), 4.353, 0xff_dd_b4);
            };

            if (role === 'gallery') {
                steps(0, 2.935, 3.257, 1.393);
            }

            if (role === 'bow') {
                steps(0, 4.293, 6.627, 1.156);

                for (const e of getRedResidenceLandings(s, w)) {
                    const t = frame(...g.at(e.x, e.z), g.a + e.a);
                    block(t, 0, 1.144, e.span, 2.218, 1.098);
                }

                glow(g, 1.694, 2.472, 4.525, 0xd1_f8_f6);
            }

            if (role === 'wing') {
                const door = -w * 0.5 + (s > 0 ? 6.48 : 2.331);
                steps(door, s > 0 ? 2.611 : 2.046, s > 0 ? 3.381 : 2.678, 0.987);

                if (s > 0) {
                    block(g, door + 6.994, 0.929, 10.741, 1.517, 0.718);
                } else {
                    const edge = estate(g);

                    for (const j of [5.565, 9.012, 12.564, 15.381, 20.44]) {
                        const innerU = j - w * 0.5,
                            innerV = 1.271 + 0.031 * j;

                        edge.tree(innerU, innerV, 4.181 + 0.237 * Math.sin(j), 0, true);

                        for (const k of [-1, 0, 1]) {
                            edge.plantedBed(innerU + 0.491 * k, innerV, 0.512, 2);
                        }
                    }
                }

                glow(g, w * 0.312, 1.219, 4.113, s < 0 ? 0xff_bc_9a : 0xb8_c5_ff);
            }
        }
    }

    for (const door of redResidenceYardEntries) {
        porch(...door);
    }

    path(f, 9.532, 5.674, 17.867, 1.715, 2.282);
    path(f, 17.867, 1.715, 23.97, -11.768, 1.839);
    path(f, -13.733, 5.674, -20.785, 1.654, 2.681);
    path(f, -20.785, 1.654, -27.674, -11.881, 1.849);

    // raised landings and dark paving give way to a continuous strip of asphalt by the firs
    tiles(f, [
        [-24.917, 22.578],
        [22.238, 22.738],
        [21.829, 30.079],
        [-23.697, 30.079],
    ]);

    apron(f, -23.697, 30.029, 22.333, 40.551);

    for (const side of [-1, 1]) {
        const a = side > 0 ? -0.781 : 0.74;
        const front = side > 0 ? 31.719 : 36.518;
        const g = frame(...f.at(side * front, 18.614), f.a + a);

        if (side > 0) {
            pave(g, -10.318, -5.51, 37.956, 2.768);
        }

        if (side < 0) {
            pave(g, -35.559, -4.513, 9.967, 3.418);
        }

        apron(g, side > 0 ? -10.31 : -35.559, 2.723, side > 0 ? 37.956 : 9.968, 7.091);
    }

    // the corner paths meet the aisles without a grass triangle in front of the steps
    tiles(
        f,
        [
            [16.171, 23.297],
            [29.668, 18.733],
            [35.471, 24.737],
            [22.297, 36.306],
        ],
        false,
        -0.014,
    );

    tiles(
        f,
        [
            [-37.494, 17.74],
            [-24.085, 22.017],
            [-23.218, 36.397],
            [-39.118, 20.753],
        ],
        false,
        -0.017,
    );

    for (const [x, z, a, slots] of redSpaces) {
        pad(
            f,
            x,
            z,
            a,
            Array.from(slots, c => c === '1'),
            2.677,
        );

        for (let i = 0; i < slots.length; i += 2) {
            const offset = (i + 0.5 - slots.length * 0.5) * 2.677;
            lot(f, x + offset * Math.cos(a), z + offset * Math.sin(a));
        }
    }

    for (const [x, z, h] of firs) {
        tree(x, z, h, 4, true);

        for (const s of [-1, 1]) {
            plantedBed(x + s * 0.887, z + 0.369, 0.792, 0);
        }
    }
};
