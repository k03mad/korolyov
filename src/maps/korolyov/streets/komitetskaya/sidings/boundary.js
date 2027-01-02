import {DoubleSide} from 'three';

import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildFenceSections} from '../../../../../city/furniture/panel-fence.js';
import {random} from '../../../../../core/planar.js';

import {wireGate, meshRuns, sheetFence, cottageGate, cottageRuns} from './works-plan.js';

const iron = 0x5d_5e_53;
const white = 0xe7_e3_dd;
const rust = 0x82_47_35;

const shading = builder => {
    const mesh = builder.graphic('komitetskaya-shading', 288, 144, (ctx, w, h) => {
        const rnd = random(708);

        for (let i = 0; i < 56; i++) {
            ctx.fillStyle = i % 2 ? '#456552' : '#345842';
            ctx.fillRect(0, i * 2.636, w, 1.311);
        }

        ctx.fillStyle = '#748676';

        for (let x = 0; x < w; x += 5.76) {
            ctx.fillRect(x, 0, 1.071, h);
        }

        for (let i = 0; i < 313; i++) {
            ctx.fillStyle = i % 2 ? '#466452' : '#3e5a50';
            ctx.fillRect(w * rnd(), h * rnd(), 5 + 21 * rnd(), 0.8 + rnd());
        }
    });

    mesh.side = DoubleSide;
    mesh.alphaTest = 0.62;
    return mesh;
};

const buildCurtain = (builder, w, i) => {
    const {box, metal, panel, rod} = builder;
    const h = 1.556 + Math.sin(i * 1.651) * 0.055;
    const x = -w * 0.5;
    box(metal, iron, x, 0.762, 0, 0.062, 1.697, 0.057);
    rod(metal, iron, [x, h, 0], [-x, h, 0], 0.024);
    panel(shading(builder), 0xff_ff_ff, 0, h * 0.5, 0.012, w + 0.039, h - 0.067);
};

const buildSheet = (builder, w, i) => {
    const {box, metal, concrete, level} = builder;
    const grey = i % 2 ? 0xa9_ae_a9 : 0xb6_ba_b7;
    box(concrete, 0x89_7f_6f, 0, 0.114, 0, w + 0.011, 0.515, 0.196);
    box(metal, grey, 0, 0.983, 0, w, 1.237, 0.058);
    box(metal, iron, -w * 0.5, 0.791, 0, 0.076, 1.713, 0.105);
    box(metal, 0x99_9e_9c, 0, 1.565, 0.002, w, 0.065, 0.102);
    level(141);

    for (let j = 0; j < 10; j++) {
        box(metal, grey, 0, 0.42 + 0.118 * j, 0, w, 0.028, 0.091);
    }

    level();
};

const buildGate = (builder, w, i) => {
    const {box, metal, matte, panel, level} = builder;
    const s = i === 0 ? -1 : 1;
    const blue = 0x1a_75_e3;
    box(matte, blue, 0, 0.95, 0, w - 0.018, 1.796, 0.088);
    box(metal, iron, s * w * 0.5, 0.904, 0, 0.094, 1.973, 0.145);

    for (const y of [0.113, 1.799]) {
        box(metal, iron, 0, y, -0.069, w, 0.059, 0.046);
    }

    const stop = builder.graphic('komitetskaya-no-stop', 192, 249, (ctx, width, height) => {
        ctx.fillStyle = '#a83536';
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = '#f8f6df';
        ctx.fillRect(6, 7, width - 12, height - 14);
        ctx.fillStyle = '#3d5d9c';
        ctx.lineWidth = 12;
        ctx.strokeStyle = '#c23229';
        ctx.beginPath();
        ctx.arc(96, 126, 69, 0, Math.PI * 2);
        ctx.fill();
        ctx.moveTo(48, 78);
        ctx.lineTo(144, 174);
        ctx.moveTo(144, 78);
        ctx.lineTo(48, 174);
        ctx.stroke();
    });

    panel(stop, 0xff_ff_ff, 0.197 * s, 1.187, 0.061, 0.356, 0.462);
    level(122);
    box(metal, iron, -s * (w * 0.5 - 0.027), 0.963, 0.051, 0.041, 1.839, 0.051);
    box(metal, white, -s * (w * 0.5 - 0.067), 0.63, 0.081, 0.127, 0.062, 0.047);

    for (let j = 0; j < 6; j++) {
        box(
            matte,
            0x28_7c_e3,
            s * (w * 0.5 - 0.54) - s * j * 0.481,
            0.941,
            0.051,
            0.077,
            1.674,
            0.023,
            0,
            0,
            0.053,
        );
    }

    level();
};

const buildBoards = (builder, w, i) => {
    const {box, matte, level} = builder;
    box(matte, 0x62_54_42, -w * 0.5, 0.828, 0, 0.123, 1.898, 0.123);
    const hue = i % 2 ? 0x81_73_59 : 0x93_80_6a;

    for (const y of [0.338, 1.349]) {
        box(matte, hue, 0, y, 0.045, w, 0.118, 0.074);
    }

    box(matte, hue, 0, 0.853, 0, w, 1.685, 0.038);
    level(139);
    const count = Math.ceil(w / 0.161);

    for (let k = 0; k < count; k++) {
        box(
            matte,
            k % 4 === 0 ? 0x83_75_5d : hue,
            w * ((k + 0.5) / count - 0.5),
            0.854,
            0,
            w / count - 0.009,
            1.711 + 0.057 * Math.sin(k * 3.223 + i),
            0.069,
        );
    }

    level();
};

const buildBrickFence = (builder, w) => {
    const {box, concrete, pose} = builder;
    box(concrete, 0x98_51_39, 0, 0.828, 0, w, 1.963, 0.177);

    for (const s of [-1, 1]) {
        pose(0, 0, s * 0.096, s > 0 ? 0 : Math.PI, () =>
            buildElevation(builder, {
                w,
                base: -0.131,
                h: 1.923,
                width: 0,
                tile: wallFinish.brick,
                color: 0xb4_66_4a,
            }),
        );
    }

    box(concrete, 0x82_47_34, -w * 0.5, 0.958, 0, 0.289, 1.979, 0.275);
    box(concrete, 0x7d_7a_75, -w * 0.5, 1.956, 0, 0.334, 0.075, 0.303);
    box(concrete, 0x88_4a_37, 0, 1.821, 0, w, 0.073, 0.214);
};

const buildGardenSheet = (builder, w) => {
    const {box, metal, level} = builder;
    box(metal, 0x91_96_8f, 0, 0.91, 0, w, 1.847, 0.097);
    box(metal, iron, w * 0.5, 0.889, 0, 0.091, 1.927, 0.138);
    level(134);

    for (let i = 0; i < 16; i++) {
        box(metal, 0x99_9e_97, w * ((i + 0.5) / 16 - 0.5), 0.912, 0, w / 32, 1.829, 0.14);
    }

    level();
};

const buildOldGate = (builder, w, i) => {
    const {box, metal, panel} = builder;
    const side = i === 0 ? -1 : 1;
    box(metal, 0x85_46_33, side * w * 0.5, 0.891, 0, 0.103, 1.934, 0.157);
    box(metal, 0x9f_54_41, 0, 0.437, 0, w - 0.039, 0.806, 0.089);
    box(metal, i === 1 ? 0xb9_77_5b : 0xcf_a8_56, 0, 1.312, 0, w - 0.039, 0.946, 0.083);

    const flaking = builder.graphic('komitetskaya-rusted-gate', 352, 184, (ctx, width, height) => {
        const rnd = random(74);
        ctx.fillStyle = '#a75a35';

        for (let j = 0; j < 504; j++) {
            const x = rnd() * width,
                y = rnd() * height;

            ctx.fillRect(x, y, 1 + 2 * rnd(), 2 + 21 * rnd() ** 3);
        }
    });

    flaking.alphaTest = 0.372;
    panel(flaking, 0xff_ff_ff, 0, 1.324, -0.055, w - 0.039, 0.899, Math.PI);
    box(metal, rust, -side * (w * 0.5 - 0.04), 0.917, 0, 0.068, 1.861, 0.113);
    box(metal, rust, 0, 0.811, 0, w, 0.062, 0.109);
};

export const buildWorksBoundary = builder => {
    for (const run of meshRuns) {
        buildFenceSections(builder, run, 3.713, buildCurtain);
    }

    buildFenceSections(builder, sheetFence, 3.142, buildSheet);
    buildFenceSections(builder, wireGate, 8.059, buildGate);

    const [south, north] = cottageRuns;
    buildFenceSections(builder, south.slice(0, 2), 2.27, buildGardenSheet);
    buildFenceSections(builder, south.slice(1), 2.833, buildBoards);
    buildFenceSections(builder, north, 2.788, buildBrickFence);

    buildFenceSections(builder, cottageGate, 3.041, buildOldGate);
};
