import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';

const {PI} = Math;
const iron = 0x5c_42_35;
const enamel = 0x3e_79_b7;
const cobalt = 0x33_62_90;
const wine = 0x88_35_33;
const cream = 0xdd_db_cb;
const black = 0x37_36_34;
const signs = [-1, 1];

// восточная стена, ось X направлена к Школьной
const buildCabin = builder => {
    const {box, metal, matte, level} = builder;

    const length = 5.57,
        w = 2.55;

    const mid = -4.085;
    box(metal, enamel, mid, 1.298, length * 0.5, w, 2.964, length);
    box(metal, cobalt, mid, 2.788, length * 0.5, w + 0.131, 0.094, length + 0.137);
    box(metal, 0x88_8d_8f, mid, 2.864, length * 0.5, w + 0.146, 0.061, length + 0.189);

    for (const s of signs) {
        const x = mid + s * (w * 0.5 + 0.024);

        for (const y of [0.105, 2.617]) {
            box(metal, cobalt, x, y, length * 0.5, 0.058, 0.08, length);
        }

        level(133);

        for (let i = 0; i < 32; i++) {
            box(metal, enamel, x, 1.381, ((i + 0.5) * length) / 32, 0.039, 2.549, 0.041);
        }

        level();
    }

    for (const h of [0.084, 2.705]) {
        box(metal, cobalt, mid, h, length + 0.043, w, 0.059, 0.075);
    }

    for (const x of [mid - 1.228, mid + 1.228]) {
        box(metal, cobalt, x, 1.411, length + 0.043, 0.067, 2.602, 0.075);
    }

    box(matte, cream, mid - 0.557, 1.752, length + 0.042, 0.811, 1.197, 0.136);
    box(matte, 0x49_51_4e, mid - 0.557, 1.754, length + 0.131, 0.669, 1.022, 0.052);
    box(metal, cream, mid - 0.557, 1.149, length + 0.124, 0.846, 0.069, 0.149);
    box(metal, cobalt, mid + 0.527, 1.175, length + 0.065, 0.918, 2.287, 0.088);
    box(metal, enamel, mid + 0.527, 1.149, length + 0.126, 0.843, 2.201, 0.05);
    box(metal, iron, mid + 0.211, 1.069, length + 0.167, 0.164, 0.027, 0.049);
};

const buildRearExit = builder => {
    const {box, metal, matte, pose} = builder;

    const l = 3.739,
        w = 4.808,
        x = 3.074;

    box(matte, iron, x, 1.186, l * 0.5, w - 0.021, 3.136, l - 0.021);
    const wall = {base: -0.352, h: 3.119, width: 0, tile: wallFinish.brick, color: 0xcd_78_5d};

    for (const s of signs) {
        pose(x + s * w * 0.5, 0, l * 0.5, -s * PI * 0.5, () =>
            buildElevation(builder, {...wall, w: l}),
        );
    }

    buildElevation(builder, {...wall, x, z: l, w});
    box(metal, wine, x, 2.81, l * 0.5, w + 0.432, 0.184, l + 0.404);
    box(metal, cream, x, 2.928, l * 0.5, w + 0.464, 0.057, l + 0.425);
    box(metal, iron, 2.231, 1.148, l + 0.075, 1.205, 2.309, 0.116);
    box(metal, black, 2.231, 1.137, l + 0.154, 1.083, 2.215, 0.072);
    box(metal, cream, 2.614, 1.127, l + 0.204, 0.199, 0.04, 0.071);
    box(metal, cobalt, 2.231, 2.361, l + 0.429, 1.519, 0.092, 0.928, 0, 0.127);
    box(metal, wine, 5.336, 1.381, l + 0.129, 0.126, 2.767, 0.126);
};

const buildFireEscape = builder => {
    const {metal, box, rod, level} = builder;
    box(metal, wine, -0.296, 5.674, 1.176, 0.34, 11.967, 0.348);
    box(metal, iron, -0.296, 11.628, 1.176, 0.443, 0.144, 0.456);
    box(metal, iron, -1.815, 5.081, 0.063, 0.966, 2.015, 0.075);
    box(metal, black, -1.816, 5.081, 0.132, 0.858, 1.92, 0.066);
    box(metal, iron, -1.622, 4.087, 0.652, 1.894, 0.108, 1.364);
    level(154);

    for (const y of [3.15, 6.819, 8.991]) {
        box(metal, iron, -0.298, y, 0.614, 0.395, 0.081, 1.589);
        box(metal, iron, -0.298, y, 1.188, 0.419, 0.086, 0.433);
    }

    for (const s of signs) {
        const x = -1.613 + s * 0.859;
        rod(metal, iron, [x, 3.316, 0.035], [x, 4.059, 1.184], 0.057);

        for (const z of [0.159, 1.208]) {
            box(metal, iron, x, 4.547, z, 0.047, 0.991, 0.047);
        }

        box(metal, iron, x, 5.028, 0.656, 0.054, 0.049, 1.253);
        const u = -1.316 + s * 0.282;
        box(metal, iron, u, 7.035, 0.541, 0.037, 6.191, 0.052);
        box(metal, iron, u, 10.122, 0.205, 0.037, 0.039, 0.732);
        box(metal, iron, u, 9.521, -0.139, 0.037, 1.241, 0.042);
        const v = -1.563 + s * 0.328;
        box(metal, iron, v, 3.07, 1.34, 0.044, 2.063, 0.051);
        rod(metal, iron, [v, 2.049, 1.34], [v, 0.135, 2.428], 0.052);
        rod(metal, iron, [v, 3.013, 1.34], [v, 1.033, 2.428], 0.039);
        box(metal, iron, v, 0.511, 2.428, 0.04, 1.003, 0.043);
    }

    for (let i = 0; i < 19; i++) {
        box(metal, iron, -1.316, 4.352 + i * 0.29, 0.541, 0.568, 0.044, 0.085);
    }

    for (let i = 0; i < 9; i++) {
        box(metal, iron, -1.563, 3.862 - 0.207 * i, 1.34, 0.676, 0.052, 0.121);
    }

    for (let i = 0; i < 10; i++) {
        box(metal, iron, -1.563, 2.091 - 0.213 * i, 1.338 + 0.121 * i, 0.676, 0.052, 0.153);
    }

    level();
};

export const buildServiceYard = builder => {
    buildCabin(builder);
    buildRearExit(builder);
    buildFireEscape(builder);
};

const drawHotelArrow = ctx => {
    ctx.fillStyle = '#f6f7fb';
    ctx.fillRect(0, 0, 294, 426);
    ctx.fillStyle = '#2552a0';
    ctx.fillRect(5, 5, 284, 416);
    ctx.fillStyle = '#f9fbfc';
    ctx.fillRect(19, 80, 256, 217);
    ctx.font = 'bold 47px Arial';
    ctx.fillText('150 м', 24, 59, 141);
    ctx.fillRect(171, 34, 53, 21);
    ctx.beginPath();
    ctx.moveTo(217, 16);
    ctx.lineTo(272, 44);
    ctx.lineTo(217, 70);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.font = 'bold 42px Arial';
    ctx.fillText('гостиница', 147, 345, 263);
    ctx.fillText('«СТАНЦИЯ»', 147, 393, 263);
    ctx.fillStyle = '#1b1b20';

    for (const x of [41, 233]) {
        ctx.fillRect(x, 136, 18, 108);
    }

    ctx.fillRect(49, 190, 195, 22);
    ctx.fillRect(66, 167, 51, 17);
};

export const buildHotelArrow = (builder, x, z, a) => {
    const {box, metal, concrete, pose, level} = builder;
    const y = builder.ground(x, z);

    pose(x, y, z, a, () => {
        box(concrete, 0xa0_99_8d, 0, 3.319, 0, 0.261, 7.354, 0.281, 0, 0.013);
        box(metal, 0x83_83_7f, 0.125, 3.16, 0.198, 0.794, 1.158, 0.08);
        level(163);
        const material = builder.graphic('bolshevo-hotel-arrow', 294, 426, drawHotelArrow);
        builder.panel(material, 0xfe_ff_fd, 0.125, 3.16, 0.249, 0.793, 1.151);

        for (const h of [0.721, 1.379, 2.791, 3.538, 6.108]) {
            box(metal, 0x95_95_93, 0, h, 0.014, 0.293, 0.039, 0.355);
        }

        level();
    });
};
