import {buildSteelRail} from '../../../../city/architecture/mall-parts.js';
import {buildShowcaseBay} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';

import {scooters} from './house-17-plan.js';

const {PI} = Math;
const half = PI * 0.5;
const black = 0x22_24_25;
const steel = 0x92_97_97;
const orange = 0xe6_51_18;
const frost = 0xe6_e9_e6;

// each display case has a tiled base, a green floor and a continuous outer pane
const pane = (builder, x, z, w, n) => {
    const {box, metal} = builder;

    const film = builder.graphic('showroom-sky', 128, 128, (ctx, width, height) => {
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, '#1d3344');
        grad.addColorStop(0.61, '#b3c9d5');
        grad.addColorStop(1, '#555d58');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
    });

    film.transparent = true;
    film.depthWrite = false;
    film.opacity = 0.246;
    builder.panel(film, 0xff_ff_ff, x, 1.868, z, w, 2.966);

    for (let i = 0; i <= n; i++) {
        box(metal, 0x52_51_4f, x + (i / n - 0.5) * w, 1.875, z, 0.043, 3.027, 0.05);
    }

    for (const y of [0.382, 3.386]) {
        box(metal, 0x56_54_4e, x, y, z, w, 0.066, 0.087);
    }

    for (let i = 0; i < w / 0.471; i++) {
        box(metal, 0x8c_85_79, x - w * 0.5 + i * 0.471, -0.133, z - 0.021, 0.009, 0.951, 0.016);
    }

    box(metal, 0x8c_85_79, x, 0.023, z - 0.022, w, 0.012, 0.016);
};

const buildCase = (builder, x, z, w, n) => {
    const {box, matte, granite} = builder;
    box(granite, 0x52_4a_43, x, -0.176, z * 0.5 - 0.011, w, 1.063, z - 0.019);
    box(matte, 0x56_79_2b, x, 0.387, z * 0.5 - 0.029, w, 0.062, z - 0.067);
    box(matte, orange, x, 1.921, 0.086, w, 3.124, 0.166);
    box(matte, 0x54_42_36, x, 3.346, z * 0.5, w, 0.119, z);
    pane(builder, x, z, w, n);
};

const bike = (builder, x, z, color, scale, angle, hasMotor = false) => {
    builder.pose(
        x,
        0.414,
        z,
        angle,
        () => {
            buildBicycle(builder, builder.matte, color, false, true);

            if (hasMotor) {
                builder.box(builder.metal, black, 0, 0.431, 0.229, 0.177, 0.283, 0.284);
                builder.box(builder.metal, black, 0, 0.763, 0.472, 0.272, 0.069, 0.403);
            }
        },
        scale,
    );
};

export const buildBikeWindow = builder => {
    buildCase(builder, 29.223, 1.058, 9.731, 4);

    for (const x of [26.445, 30.765]) {
        buildShowcaseBay(builder, x, 0.184, 2.207, 0.511, 29, 1, -1, steel, 2.656);
    }

    builder.box(builder.matte, black, 28.621, 1.389, 0.487, 1.099, 1.956, 0.526);

    for (let i = 0; i < 4; i++) {
        builder.box(
            builder.metal,
            0xcc_75_1a,
            28.621,
            0.633 + 0.477 * i,
            0.754,
            1.03,
            0.088,
            0.028,
        );
    }

    builder.pose(24.357, 0, 0.541, half, () => pane(builder, 0, 0, 1.079, 1));
    builder.box(builder.granite, 0x53_49_41, 24.349, -0.174, 0.536, 0.079, 1.065, 1.056);
    builder.level(137);
    bike(builder, 25.764, 0.635, black, 0.911, half + 0.069, true);
    bike(builder, 30.427, 0.629, 0x29_8a_b5, 1.083, half - 0.122);
    bike(builder, 32.805, 0.602, 0xba_3a_1c, 0.902, half + 0.147);
    builder.level();
};

const buildScooter = (builder, i) => {
    const {pose, drum, rod, box, metal, matte} = builder;
    const color = i === 2 ? 0xd4_b6_68 : 0xdc_42_1c;

    for (const [x, z] of [
        [-0.37, 0.622],
        [0.37, 0.622],
        [0, -0.681],
    ]) {
        pose(
            x,
            0.227,
            z,
            half,
            () => {
                drum(matte, black, 0, 0, 0, 0.226, 0.144, 0.226, 14);
                drum(metal, steel, 0, 0, 0, 0.127, 0.154, 0.127, 12);
                drum(metal, black, 0, 0, 0, 0.083, 0.166, 0.083, 9);
            },
            1,
            half,
        );
    }

    box(metal, black, 0, 0.231, 0.127, 0.644, 0.147, 1.321);
    box(matte, black, 0, 0.466, 0.148, 0.583, 0.349, 0.413);
    box(matte, 0x43_37_32, 0, 0.658, 0.153, 0.631, 0.113, 0.469);
    box(matte, black, 0, 0.791, 0.389, 0.604, 0.367, 0.107, 0, -0.082);

    if (i === 0) {
        box(metal, black, 0, 0.61, 0.697, 0.811, 0.183, 0.484);
        box(metal, color, 0, 0.813, 0.911, 0.872, 0.059, 0.058);
    } else {
        box(metal, black, 0, 0.534, 0.695, 0.796, 0.226, 0.453);
    }

    for (const s of [-1, 1]) {
        builder.line(
            metal,
            color,
            [
                [s * 0.414, 0.806, 0.933],
                [s * 0.414, 0.806, 0.116],
                [s * 0.414, 0.26, -0.063],
                [s * 0.414, 0.26, -0.394],
                [s * 0.269, 0.823, -0.497],
            ],
            0.038,
            0.039,
            6,
        );

        rod(metal, steel, [s * 0.095, 0.204, -0.681], [s * 0.095, 0.977, -0.493], 0.044);
        box(metal, color, s * 0.386, 0.506, 0.623, 0.197, 0.052, 0.505);
    }

    box(metal, black, 0, 1.024, -0.475, 0.723, 0.044, 0.072);
    box(metal, black, 0, 0.911, -0.558, 0.29, 0.208, 0.168);
    box(builder.porcelain, frost, 0, 0.903, -0.652, 0.214, 0.142, 0.051);
};

const buildShoeSign = builder => {
    const {box, metal, rod} = builder;

    const sign = builder.graphic('kominterna-shoe', 290, 217, (ctx, w, h) => {
        ctx.fillStyle = '#ffcb27';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#54291b';
        ctx.font = '900 48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('РЕМОНТ', 145, 58, 265);
        ctx.fillText('ОБУВИ', 145, 112, 248);
        ctx.fillStyle = '#261d18';
        ctx.beginPath();
        ctx.moveTo(23, 151);
        ctx.lineTo(59, 134);
        ctx.lineTo(119, 168);
        ctx.lineTo(148, 173);
        ctx.quadraticCurveTo(174, 184, 148, 192);
        ctx.lineTo(21, 192);
        ctx.fill();
        ctx.fillStyle = '#bb301b';
        ctx.fillRect(197, 134, 48, 44);
        ctx.fillRect(178, 171, 67, 22);
    });

    box(metal, 0x71_55_41, 6.732, 2.818, 2.748, 0.071, 0.061, 1.69);
    rod(metal, steel, [6.732, 2.142, 2.041], [6.732, 2.81, 3.257], 0.035);
    box(metal, steel, 6.733, 2.316, 2.973, 0.091, 0.861, 1.162);

    for (const z of [2.484, 3.456]) {
        box(metal, 0x68_5a_52, 6.807, 2.382, z, 0.054, 0.827, 0.065);
    }

    builder.panel(sign, frost, 6.677, 2.313, 2.973, 1.165, 0.866, half);
};

const buildSign = builder => {
    const strip = builder.graphic('drive-master', 1024, 133, (ctx, w, h) => {
        ctx.fillStyle = '#dd4c16';
        ctx.fillRect(0, 0, w, h);
        ctx.shadowColor = '#912d15';
        ctx.shadowOffsetY = 6;
        ctx.fillStyle = '#fff9ed';
        ctx.font = 'italic 900 106px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('ДРАЙВ МАСТЕР', w * 0.5, 102, 801);
        ctx.shadowOffsetY = 0;
        ctx.lineWidth = 7;

        for (const x of [51, 973]) {
            ctx.strokeStyle = '#752b12';
            ctx.fillStyle = '#ffb321';
            ctx.beginPath();
            ctx.ellipse(x, 69, 32, 49, 0, 0, 2 * PI);
            ctx.fill();
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x - 25, 50);
            ctx.lineTo(x + 17, 86);
            ctx.lineTo(x - 23, 91);
            ctx.moveTo(x - 20, 61);
            ctx.lineTo(x + 21, 37);
            ctx.stroke();
        }
    });

    const {box, metal, rod} = builder;
    box(metal, orange, -2.323, 3.789, 1.11, 9.047, 0.966, 2.066);
    builder.panel(strip, frost, -2.323, 3.778, 2.16, 9.021, 0.968);

    // mounting brackets above the narrower shop windows are exposed
    for (let i = 0; i < 6; i++) {
        const x = 2.376 + i * 0.828;
        box(metal, steel, x, 3.765, 1.509, 0.058, 0.938, 0.066);
        box(metal, steel, x, 4.173, 1.792, 0.064, 0.061, 0.924);
        rod(metal, steel, [x, 3.593, 1.497], [x, 4.167, 2.137], 0.044);
    }

    for (const y of [3.556, 4.121]) {
        box(metal, steel, 4.499, y, 1.519, 4.556, 0.038, 0.038);
    }

    buildShoeSign(builder);
};

export const buildDriveMaster = (builder, w, ground) => {
    const {box, metal, matte} = builder;
    const y = -0.082;
    box(matte, 0x83_43_32, 4.487, 1.436, 0.99, 4.837, 3.822, 1.968);
    box(metal, steel, 4.468, 3.321, 1.07, 4.879, 0.151, 2.051);
    buildShowcaseBay(builder, 4.283, 2.014, 2.588, -0.116, 9, 3, -1, frost, 3.327);
    buildShowcaseBay(builder, 6.131, 2.019, 1.046, -0.116, 7, 1, 0, frost, 3.326);
    buildStoop(builder, 4.753, 1.96, 4.424, -0.12, 2, 0.167, 0.65);
    box(metal, 0x4e_4d_4c, 0.575, 1.47, 0.962, 3.312, 3.826, 1.973);
    buildShowcaseBay(builder, 0.58, 1.953, 3.024, y, 29, 3, 1, steel, 3.396, 1);
    buildStoop(builder, 0.122, 1.97, 2.16, y, 2, 0.135, 0.851);

    for (const x of [-0.938, 1.147]) {
        buildSteelRail(builder, x, 2.211, x, 3.131, y, y - 0.186, 0.921, 1.344, steel);
    }

    buildCase(builder, -3.899, 2.012, 5.924, 3);
    builder.pose(-w * 0.5, 0, 1.018, half, () => pane(builder, 0, 0, 2.031, 1));
    builder.level(138);
    bike(builder, -5.612, 1.228, 0xd1_35_6f, 0.614, -half);
    bike(builder, -3.416, 1.33, black, 1.093, half + 0.094, true);
    builder.level();
    buildSign(builder);

    builder.level(154);

    for (const [i, [x, z, a]] of scooters.entries()) {
        const h = ground(x, z);
        builder.pose(x, h + 0.028, z, a, () => buildScooter(builder, i));
    }

    builder.level();
};
