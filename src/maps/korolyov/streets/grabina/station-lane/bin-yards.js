import {masterBins, masterSkip, masterScreens} from './master-plan.js';
import {groceryBins, groceryScreens} from './store-courts-plan.js';

const green = 0x27_67_53;
const steel = 0x72_73_6d;
const dark = 0x3e_3d_3a;
const rust = 0x86_47_24;

const barrier = (builder, w) => {
    const {box, metal} = builder;
    box(metal, green, 0, 0.843, 0, w, 1.94, 0.087);
    const n = Math.ceil(w / 1.26);

    for (let i = 0; i <= n; i++) {
        box(metal, steel, (i / n - 0.5) * w, 0.886, 0, 0.067, 1.931, 0.111);
    }

    box(metal, steel, 0, 1.803, 0, w + 0.047, 0.058, 0.116);
};

const container = (builder, x, color) => {
    const {box, metal} = builder;
    box(metal, color, x, 0.636, -0.137, 1.16, 0.906, 1.038);
    box(metal, dark, x, 1.102, -0.137, 1.207, 0.069, 1.087);
    box(metal, 0xd3_ce_bc, x, 0.741, -0.671, 0.436, 0.247, 0.026);

    for (const dir of [-1, 1]) {
        for (const s of [-1, 1]) {
            box(metal, steel, x + 0.435 * s, 0.148, -0.137 + dir * 0.394, 0.069, 0.168, 0.074);

            builder.orb(
                builder.matte,
                0x33_2e_2b,
                x + 0.435 * s,
                0.075,
                -0.137 + dir * 0.394,
                0.045,
                0.086,
                0.092,
                8,
            );
        }
    }
};

const canopy = (builder, n) => {
    const w = 1.46 * n;
    const {box, metal} = builder;
    box(metal, green, 0, 0.804, 1.124, w, 1.931, 0.078);
    box(metal, 0x87_8a_81, 0, 2.284, 0, w + 0.271, 0.086, 2.575, 0, 0.091);

    for (const s of [-1, 1]) {
        const x = s * (w / 2 - 0.055);
        box(metal, green, x, 0.758, 0, 0.094, 1.78, 2.25);
        box(metal, green, x, 2.218, 0, 0.081, 0.094, 2.367, 0, 0.091);
        box(metal, green, 0, 2.185 - 0.096 * s, s * 1.065, w, 0.097, 0.097);

        for (const dir of [-1, 1]) {
            box(metal, green, x, 1.07, dir * 1.085, 0.074, 2.393 - 0.197 * dir, 0.079);
        }
    }

    builder.level(124);

    for (let i = 0; i < n; i++) {
        container(builder, (i - (n - 1) / 2) * 1.46, i === n - 1 ? 0x20_53_9f : 0x55_56_55);
    }

    for (let i = 0; i <= n * 5; i++) {
        box(metal, steel, w * (i / (5 * n) - 0.5), 2.338, 0, 0.026, 0.037, 2.57, 0, 0.091);
    }

    builder.level();
};

const rim = (y, x, z) => [
    [-x, y, -z],
    [x, y, -z],
    [x, y, z],
    [-x, y, z],
    [-x, y, -z],
];

const skip = builder => {
    const {box, metal, skin} = builder;

    skin(
        metal,
        rust,
        [rim(0.046, 1.337, 0.774), rim(0.891, 1.863, 0.965), rim(1.319, 1.746, 0.959)],
        true,
    );

    box(metal, dark, 0, 0.166, 0, 2.678, 0.214, 1.584);
    builder.line(metal, 0x55_3a_2b, rim(1.32, 1.758, 0.968), 0.063, 0.059);
    builder.line(metal, 0x6b_40_2f, rim(0.899, 1.881, 0.98), 0.049, 0.064);

    for (const s of [-1, 1]) {
        for (const dir of [-1, 1]) {
            box(metal, steel, dir * 1.325, 1.142, s * 0.991, 0.073, 0.292, 0.081);
        }
    }
};

export const registerGrabinaBinYards = (site, frame, station) => {
    const place = ([x, z, a], build) => site(frame(...station.at(x, z), a), build, 227, 6);
    place(masterBins, p => canopy(p, 3));
    place(masterSkip, skip);
    place(groceryBins, p => canopy(p, 4));

    for (const [x, z, a, w] of [...masterScreens, ...groceryScreens]) {
        place([x, z, a], p => barrier(p, w));
    }
};
