import {
    buildAshlar,
    buildRoofLadder,
    buildScrollCapital,
    buildValveBrickwork,
    buildValveDoor,
    buildValveRoof,
    buildValveWalls,
    buildValveWindow,
} from './valve-details.js';

const limestone = 0xfc_f5_e7;
const edge = 0xd6_c6_b2;
const steel = 0x5b_57_54;
const terracotta = 0xc1_6a_45;
const iron = 0x44_3b_38;

const buildWindowGrid = (builder, x, y, z, w, h) => {
    const {box, metal, glass} = builder;
    box(metal, 0x68_41_36, x, y, z, w, h, 0.173);

    for (let i = -1; i <= 1; i++) {
        for (const s of [-1, 1]) {
            const u = x + (i * w) / 3,
                v = y + s * h * 0.25;

            box(glass, 0x45_49_47, u, v, z + 0.098, w / 3 - 0.17, h * 0.5 - 0.214, 0.087);
            box(metal, iron, u, v - h * 0.25 + 0.087, z + 0.169, w / 3 - 0.051, 0.091, 0.267);
        }
    }
};

export const buildWaterCylinder = (builder, {radius, height}) => {
    const {drum, matte, metal, pose, box} = builder;
    const r = radius * Math.cos(Math.PI / 24);
    const panel = 2 * radius * Math.sin(Math.PI / 24);

    drum(
        matte,
        terracotta,
        0,
        height * 0.5,
        0,
        radius - 0.019,
        height,
        radius - 0.019,
        24,
        Math.PI / 24,
    );

    drum(matte, 0x84_47_32, 0, -0.224, 0, radius + 0.036, 1.473, radius + 0.036, 24);
    drum(metal, iron, 0, height - 0.071, 0, radius + 0.083, 0.193, radius + 0.083, 24);

    for (let i = 0; i < 24; i++) {
        const a = ((i - 6) * Math.PI) / 12;

        pose(-r * Math.sin(a), 0, r * Math.cos(a), a, () => {
            buildValveBrickwork(builder, panel, 0.454, height - 0.128, terracotta);

            if (i === 0 || i === 12) {
                box(matte, terracotta, 0, 4.049, -0.229, 4.575, 5.786, 0.567);
                buildWindowGrid(builder, 0, 5.417, 0.141, 4.381, 3.126);

                if (!i) {
                    buildValveDoor(builder, 0, 0.148, 1.572, 2.449, 0x6a_6f_6f);
                }
            }
        });
    }
};

export const buildUpperValve = (builder, b) => {
    const {box, matte} = builder;
    const {w, l, height} = b;
    box(matte, 0xc5_82_7a, 0, 5.148, 0, w, 10.291, l);
    box(matte, 0x8c_4c_40, 0, -0.192, 0, w + 0.295, 1.958, l + 0.295);
    box(matte, limestone, 0, 10.211, 0, w + 0.756, 0.179, l + 0.756);
    box(matte, limestone, 0, 10.668, 0, w + 0.684, 0.744, l + 0.684);
    box(matte, edge, 0, 11.008, 0, w + 0.838, 0.147, l + 0.838);
    box(matte, limestone, 0, 11.174, 0, w + 1.031, 0.207, l + 1.031);
    buildValveRoof(builder, b, steel, 1.213);

    buildValveWalls(builder, b, (i, width) => {
        const gate = i === 3;
        const span = width * 0.381;

        buildAshlar(builder, {
            w: span,
            h: 4.03,
            base: 0.8,
            rows: 8,
            cols: 5,
            z: 0.006,
            shade: 0xeb_c2_b9,
            thickness: 0.018,
        });

        box(matte, limestone, 0, 8.483, 0.153, span + 0.777, 0.381, 0.309);

        for (const s of [-1, 1]) {
            box(matte, limestone, s * (span * 0.5 + 0.207), 4.635, 0.125, 0.432, 7.648, 0.281);
            buildValveWindow(builder, s * 0.945, 6.287, 1.262, 2.633, true);

            for (const x of [width * 0.5 - 0.32, width * 0.5 - 1.312]) {
                box(matte, limestone, s * x, 5.314, 0.137, 0.806, 8.966, 0.315);

                buildAshlar(builder, {
                    x: s * x,
                    z: 0.293,
                    w: 0.804,
                    base: 0.822,
                    h: 8.888,
                    rows: 9,
                    cols: 1,
                    shade: 0xa2_7d_69,
                });

                buildScrollCapital(builder, s * x, 9.948, 0.155, 0.936);
            }
        }

        if (gate) {
            buildValveDoor(builder, 0, 0.145, 2.114, 2.918);
        }

        if (i === 3) {
            buildRoofLadder(builder, width * 0.346, height, 1.411, 0.807);
        }
    });
};

const buildOctagonalLight = (builder, y) => {
    const {glass, matte, metal, pose, drum} = builder;

    pose(
        0,
        y,
        0.048,
        0,
        () => {
            drum(matte, limestone, 0, 0, 0, 0.892, 0.241, 0.892, 8, Math.PI / 8);
            drum(metal, steel, 0, 0.138, 0, 0.694, 0.084, 0.694, 8, Math.PI / 8);
            drum(glass, 0x3f_45_4a, 0, 0.189, 0, 0.593, 0.039, 0.593, 8, Math.PI / 8);
        },
        1,
        Math.PI * 0.5,
    );
};

const buildTowerPortal = (builder, y, door) => {
    const {box, matte, metal} = builder;
    box(matte, edge, 0, y + 2.214, 0.019, 3.491, 4.429, 0.278);
    box(matte, limestone, 0, y + 2.223, 0.131, 3.142, 4.352, 0.176);

    if (door) {
        builder.pose(0, y, 0.158, 0, () =>
            buildValveDoor(builder, 0, 0.141, 2.118, 3.873, 0x8d_4a_3e),
        );
    } else {
        for (let i = 0; i < 6; i++) {
            box(metal, 0xe9_e5_db, 0, y + 0.434 + 0.647 * i, 0.222, 2.137, 0.615, 0.076);
        }
    }

    for (const s of [-1, 1]) {
        box(matte, edge, s * 1.398, y + 2.07, 0.229, 0.264, 4.13, 0.221);
    }

    box(matte, edge, 0, y + 4.372, 0.198, 3.323, 0.475, 0.462);
    box(metal, 0x89_76_66, 0, y + 4.686, 0.189, 3.942, 0.178, 0.779);
};

export const buildChelyuskinskayaTower = (builder, b) => {
    const {height, radius: r} = b;
    const {drum, matte, metal, box, pose, level} = builder;
    const base = height - 18.752;
    const tint = b.id === 15_139 ? 0xd3_99_8b : 0xaf_5e_59;

    const ring = (y, h, radius, color, top = radius) =>
        drum(matte, color, 0, base + y, 0, radius, h, top, 32, Math.PI / 32);

    ring(5.814, 13.153, r - 0.046, tint);
    ring(-1.41, 2.826, r + 0.295, 0x82_76_6b);
    ring(-0.072, 0.219, r + 0.437, 0xb6_ae_a1);
    ring(12.333, 1.088, r + 0.096, tint);
    ring(12.929, 0.211, r + 0.42, edge);
    ring(13.295, 0.53, r + 0.442, limestone, r + 0.728);
    ring(13.68, 0.288, r + 0.849, limestone);
    ring(13.848, 0.123, r + 0.938, steel);
    ring(15.615, 3.562, r * 0.763, 0x58_48_44);
    ring(14.035, 0.446, r * 0.831, limestone);
    ring(17.291, 0.306, r * 0.834, limestone);
    ring(17.552, 0.239, r * 0.849, edge);
    ring(17.884, 0.479, r * 0.894, steel, 2.024);
    ring(18.31, 0.397, 2.052, steel, 1.509);
    ring(18.623, 0.274, 1.513, iron, 0.547);

    for (let i = 0; i < 8; i++) {
        const a = i * Math.PI * 0.25;

        pose(-r * Math.sin(a), 0, r * Math.cos(a), a, () => {
            buildOctagonalLight(builder, base + 8.415);
            buildTowerPortal(builder, base, i === 0 || i === 4);

            if (i === 0 || i === 4) {
                const steps = Math.ceil(base / 0.172);

                for (let j = 0; j < steps; j++) {
                    const h = base * (1 - j / steps);

                    box(
                        builder.concrete,
                        0xae_a7_9a,
                        0,
                        h * 0.5 - 0.225,
                        j === 0 ? 0.655 : 1.215 + 0.342 * j,
                        3.082,
                        h + 0.45,
                        j === 0 ? 1.481 : 0.351,
                    );
                }
            }
        });

        const angle = a + Math.PI * 0.125;

        pose(-r * Math.sin(angle), 0, r * Math.cos(angle), angle, () => {
            box(matte, iron, 0, base + 0.569, 0.118, 2.349, 1.143, 0.493);

            for (const s of [-1, 1]) {
                const x = s * 0.511;
                box(matte, limestone, x, base + 6.368, 0.116, 0.882, 10.536, 0.392);
                buildScrollCapital(builder, x, base + 11.748, 0.151, 0.958);
            }

            if (i === 1) {
                buildRoofLadder(builder, 0, base + 13.919, 2.153, 1.121);
            }
        });
    }

    for (let i = 0; i < 16; i++) {
        const a = i * Math.PI * 0.125;
        const rad = r * 0.766;

        pose(-rad * Math.sin(a), 0, rad * Math.cos(a), a, () => {
            buildValveWindow(builder, 0, base + 15.722, 2.031, 2.81);
            box(matte, limestone, 1.16, base + 15.716, -0.013, 0.301, 3.146, 0.398);
            level(214);

            for (const y of [14.811, 15.542, 16.314]) {
                box(metal, steel, 0, base + y, 0.201, 1.993, 0.047, 0.061);
            }

            level();
        });
    }
};

export const buildChelyuskinskayaService = (builder, b) => {
    const {w, l, height} = b;
    const {box, matte} = builder;
    box(matte, terracotta, 0, 5.52, 0, w, 12.67, l);
    buildValveRoof(builder, b, iron, 0.182);

    buildValveWalls(builder, b, (i, width) => {
        buildValveBrickwork(builder, width, -0.311, height - 0.074, terracotta);

        if (i === 0 || i === 1) {
            buildWindowGrid(builder, width * 0.149, height - 2.217, 0.092, 4.39, 3.791);
        }

        if (i === 3) {
            buildWindowGrid(builder, -0.715, 6.961, 0.104, 4.518, 3.289);
            buildValveDoor(builder, -0.715, 0.178, 2.18, 2.675, 0x9a_51_42);
        }

        if (i === 0) {
            buildRoofLadder(builder, -0.116 * width, height, 1.583);
        }
    });
};
