import {clamp} from '../../../../core/planar.js';

// local origin at the centre of the eight vents, on the same axis as the garage roof
const centreX = -3271.84;
const centreZ = -977.711;
const turn = 0.02218;
const c = Math.cos(turn);
const s = Math.sin(turn);

const radius = 24.138;
const stairAngle = -0.566;
const stepHalf = 0.0426;
const polar = (a, r = radius) => [r * Math.cos(a), r * Math.sin(a)];
const arc = (a, b, n) => Array.from({length: n + 1}, (_, i) => polar(a + ((b - a) * i) / n));

export const courtWalls = [
    [
        [9.769, -27.528],
        [9.682, -24.897],
        [12.124, -22.352],
        ...arc(-0.927, stairAngle - stepHalf, 3),
    ],
    [
        ...arc(stairAngle + stepHalf, 0.131, 5),
        [27.165, 3.243],
        [30.484, 3.371],
        [30.27, 5.336],
        [30.058, 7.173],
    ],
];

export const courtStair = [...polar(stairAngle, radius - 0.168), stairAngle - Math.PI * 0.5];
export const courtRise = 0.774;

const ease = t => {
    const k = clamp(t, 0, 1);
    return k * k * (3 - 2 * k);
};

// the outer wall retains five steps above the dead end, with continuous gradients on the other drives
export const roundCourtBank = {
    bounds: [-3289, -1005, -3238, -953],
    offset(x, z) {
        const u = (x - centreX) * c + (z - centreZ) * s;
        const v = (z - centreZ) * c - (x - centreX) * s;
        const radial = radius - Math.hypot(u, v);
        const west = ease((u + 14.5) / 24.5);
        const north = ease((v + 26.65) / (20.328 - 7.209 * ease((u - 7.485) / 11.643)));
        const south = ease((21.413 - v) / 17.386);
        const corner = Math.min(v - (3.151 + (u - 24) * 0.035), 30.309 - u);
        const edge = ease((Math.max(radial, corner) + 0.064) / 0.684);
        const end = 1 - ease((u - 20.383) / 10.236) * ease((v - 5.22) / 5.875);
        return courtRise * west * north * south * edge * end;
    },
};

// keep the two ends of the vehicle network distinct across the retaining wall
export const alignRoundCourt = links => {
    const approach = links[647];
    approach[5].splice(0, 2, -32_442, -9775);
    const bend = [-32_592, -9925];
    links[650][5].splice(-2, 2, ...bend);
    const ring = links[649];

    ring[5].splice(
        0,
        6,
        ...bend,
        -32_552,
        -9879,
        -32_529,
        -9823,
        -32_526,
        -9769,
        -32_538,
        -9698,
        -32_567,
        -9630,
        -32_624,
        -9593,
    );

    ring[6] = [0, 7, 9];
};

export const courtPots = [];

for (let i = 0; i < 24; i++) {
    if (i % 6 === 0 || i === 1 || i === 23) {
        continue;
    }

    const r = i === 2 || i === 20 || i === 21 || i === 22 ? 14.233 : 16.576;
    courtPots.push(polar((i * Math.PI) / 12, r));
}

export const prepareCourtWalls = (f, block) => {
    for (const wall of courtWalls) {
        for (const [j, [x, z]] of wall.entries()) {
            block(f, x, z, 0.49, 0.49, 1.87);

            if (!j) {
                continue;
            }

            const [u, v] = wall[j - 1];

            block(
                f,
                (x + u) * 0.5,
                (z + v) * 0.5,
                Math.hypot(x - u, z - v),
                0.385,
                1.823,
                'rail',
                Math.atan2(z - v, x - u),
            );
        }
    }

    const [x, z, a] = courtStair;
    block(f, x - Math.sin(a) * 0.624, z + Math.cos(a) * 0.624, 1.599, 1.603, courtRise, 'wall', a);
};
