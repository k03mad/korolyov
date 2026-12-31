import {buildLogSiding} from '../../../../city/architecture/log-siding.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

import {buildGardenVeranda} from './garden-veranda.js';
import {buildArchedCasement, buildBoarding, buildMuseumGutter} from './museum-details.js';
import {buildDurylinFront} from './museum-porch.js';

const {PI} = Math;
const pine = 0x2d_62_48;
const fir = 0x30_6c_50;
const weathered = 0x96_58_46;
const iron = 0x99_9e_9c;

const clamp = h => Math.max(1.214, Math.min(3.536, h));

const crossedClapboard = (builder, x, w) => {
    const {box, matte, skin, level} = builder;
    box(matte, weathered, x, 2.364, 0.091, w, 2.426, 0.119);
    level(121);
    const n = Math.max(2, 2 * Math.round(w / 1.82));

    for (let i = 0; i < n; i++) {
        const s = i % 2 ? 1 : -1;
        const u = x - w / 2 + (w * i) / n;
        const d = w / n;

        for (let j = -6; j <= 24; j++) {
            const start = 1.135 + j * 0.163;
            const y = t => start + s * t;

            if (Math.max(y(0), y(d)) < 1.224 || Math.min(y(0), y(d)) > 3.556) {
                continue;
            }

            const left = Math.max(0, ((s > 0 ? 1.214 : 3.536) - start) * s);
            const end = Math.min(d, ((s > 0 ? 3.536 : 1.214) - start) * s);

            if (end - left < 0.021) {
                continue;
            }

            const edge = t => [
                [u + t, clamp(y(t)), 0.155],
                [u + t, clamp(y(t) + 0.018), 0.155],
            ];

            skin(matte, 0x68_3e_33, [edge(left), edge(end)], true);
        }
    }

    level();
};

const gableBoards = (builder, r, top, lift) => {
    const {box, matte, level} = builder;
    level(184);
    const n = Math.round(r / 0.165);

    for (let i = 1 - n; i < n; i++) {
        const h = lift * (1 - Math.abs(i) / n);
        box(matte, 0x27_49_38, (r * i) / n, top + h / 2, 0.006, 0.013, h, 0.011);
    }

    level();
};

export const buildDurylinHouse = (builder, building) => {
    const {w, l} = building;
    const {box, pose, matte, metal} = builder;
    const front = w * 0.5;
    const side = l * 0.5;
    const eave = 3.639;
    const rise = 2.752;
    box(builder.concrete, 0x78_55_45, 0, -0.133, 0, w + 0.192, 1.127, l + 0.218);
    box(matte, 0x55_38_2b, 0, 1.98, 0, w, 3.376, l);

    for (const s of [-1, 1]) {
        pose(0, 0, s * side, s === 1 ? 0 : PI, () => {
            buildLogSiding(builder, w, eave, 0x75_45_33);

            if (s === 1) {
                crossedClapboard(builder, -front + 2.202, 4.417);
            }

            buildBoarding(builder, 0, 0.135, w + 0.136, 0.401, 1.243, pine);
            box(metal, 0x6a_72_61, 0, 1.233, 0.202, w + 0.291, 0.044, 0.171, 0, 0.077);

            const windows =
                s === 1 ? [-4.841, -2.889, -0.561, 1.738, 4.362] : [-4.769, -2.64, -0.438, 1.653];

            for (const x of windows) {
                buildArchedCasement(builder, x, 0.184, 0.819, 1.294, 2.611);
            }

            for (const t of [-1, 1]) {
                box(matte, pine, front * t, 1.964, 0.128, 0.197, 3.34, 0.177);

                if (s === 1 || t < 0) {
                    buildMuseumGutter(builder, (front - 0.114) * t, 0.288, 3.296, 0.16);
                }
            }

            box(matte, fir, 0, 3.435, 0.153, w + 0.311, 0.194, 0.173);
            box(metal, 0x5c_63_5f, 0, 3.352, 0.392, w + 0.923, 0.086, 0.135);
        });
    }

    pose(-front, 0, 0, PI * 0.5, () => {
        gabled(builder, 0, eave, 0, l, w, rise, fir, iron, 0x28_5e_40, 0.328);
        gableBoards(builder, side, eave, rise);
        buildLogSiding(builder, l, eave, 0x73_45_33);
        crossedClapboard(builder, side - 1.071, 2.146);
        buildBoarding(builder, 0, 0.124, l + 0.132, 0.386, 1.244);
        box(matte, fir, 0, 3.481, 0.136, l + 0.426, 0.218, 0.207);
        buildDurylinFront(builder);
    });

    pose(front, 0, 0, -PI * 0.5, () => {
        gableBoards(builder, side, eave, rise);
        buildLogSiding(builder, l, eave, 0x79_48_37);
        buildBoarding(builder, 0, 0.115, l + 0.151, 0.386, 1.239);
        box(matte, fir, 0, 3.49, 0.124, l + 0.442, 0.226, 0.239);
        buildGardenVeranda(builder);
    });

    for (const [x, z] of [
        [-2.861, 0.591],
        [2.519, -0.533],
    ]) {
        box(matte, 0xe3_de_c7, x, 6.061, z, 0.476, 1.535, 0.514);
        box(metal, 0x50_51_50, x, 6.872, z, 0.609, 0.106, 0.624);
    }
};
