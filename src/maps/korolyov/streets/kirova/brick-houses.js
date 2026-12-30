import {
    buildBalconies,
    addAddressPlate,
    addNotices,
    buildTowerRoof,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {archedCap} from '../../../../city/architecture/post-office-entrance.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    birdGlass,
    buildEntryLights,
    rectangle,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChizhikSign} from '../../../../city/shops/chizhik.js';

const brown = 0x5c_42_36,
    cream = 0xe6_e1_d3,
    slate = 0x64_58_51,
    zinc = 0x98_99_97;

const rust = 0xad_53_35,
    white = 0xea_e7_de;

const crops = [
    [3, 3, 1533, 451],
    [17, 460, 497, 1021],
    [524, 468, 1007, 993],
    [1034, 480, 1523, 990],
];

// the wall painting, one mosaic and the window displays share the same sheet
const bookArt = builder => {
    const sheet = builder.graphic('kirova-books', 1536, 1024, (ctx, w, h) =>
        ctx.drawImage(builder.w.libraryArt, 0, 0, w, h),
    );

    sheet.emissiveIntensity = 0.018;

    return (i, x, y, z, w, h, uv = [0, 0, 1, 1]) => {
        const [u, v, r, t] = crops[i];

        const tx = k => (u + (r - u) * uv[k]) / 1536,
            ty = k => 1 - (v + (t - v) * uv[k]) / 1024;

        builder.skin(sheet, 0xff_ff_ff, [
            [
                [x - w * 0.5, y - h * 0.5, z, tx(0), ty(3)],
                [x + w * 0.5, y - h * 0.5, z, tx(2), ty(3)],
            ],
            [
                [x - w * 0.5, y + h * 0.5, z, tx(0), ty(1)],
                [x + w * 0.5, y + h * 0.5, z, tx(2), ty(1)],
            ],
        ]);
    };
};

const books = (builder, art, x, w, n, display = false) => {
    const {box, metal} = builder;
    const dx = w / n;

    buildShopBay(builder, x, 0.084, w, 0.287, 3.319, {
        n,
        id: 10,
        depth: 3.243,
        transom: 2.368,
        sill: 0.124,
        frame: white,
    });

    box(metal, white, x, 1.249, 0.14, w, 0.074, 0.096);
    builder.level(135);

    for (let i = 0; i < n; i++) {
        const u = x + dx * (i + 0.5 - n * 0.5);

        if (i === n - 1 && !display) {
            continue;
        }

        if (!display && i % 3 === 0) {
            art(2, u, 1.626, 0.109, dx - 0.182, 2.095, [
                (0.112 * i) % 1,
                0,
                Math.min(((0.112 * i) % 1) + 0.492, 1),
                1,
            ]);

            continue;
        }

        const j = i % 4,
            k = display ? 2 : i % 3;

        const scale = display ? 0.657 : 0.478;
        box(builder.matte, 0x68_47_35, u, 0.546, 0.116, dx - 0.193, 0.121, 0.108);

        art(3, u, 0.613 + scale * 0.5, 0.126, Math.min(0.494, dx - 0.192), scale, [
            j * 0.25 + 0.011,
            k / 3 + 0.017,
            j * 0.25 + 0.242,
            (k + 1) / 3 - 0.013,
        ]);
    }

    builder.level();
};

const colouredLetters = (builder, x, w) => {
    const words = ['ДЕТСКАЯ', 'БИБЛИОТЕКА'];

    const pane = builder.graphic('кирова · детская библиотека', 1000, 206, (ctx, width, h) => {
        const colors = [
            '#a63231',
            '#b14526',
            '#ca831e',
            '#319262',
            '#0f6c95',
            '#2d426f',
            '#813472',
        ];

        ctx.fillStyle = '#f0ede4';
        ctx.fillRect(0, 0, width, h);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 83px Georgia';

        for (let i = 0; i < 2; i++) {
            const line = words[i];

            for (let j = 0; j < line.length; j++) {
                ctx.fillStyle = colors[(j + 3 * i) % 7];
                ctx.fillText(line[j], (j + 0.5 + (i ? 0 : 2)) * 100, 55 + i * 103, 87);
            }
        }
    });

    builder.panel(pane, 0xff_ff_ff, x, 1.962, 0.121, w, 1.648);
    builder.box(builder.metal, white, x, 1.961, 0.166, w, 0.052, 0.09);
};

const southPortal = (builder, art) => {
    const {box, matte, metal} = builder;
    const x = 4.026;
    books(builder, art, -6.074, 6.239, 6, true);

    buildShopBay(builder, -1.779, 0.084, 2.572, 0.189, 3.426, {
        n: 2,
        id: 10,
        door: 0,
        leaves: 2,
        frame: white,
        transom: 2.497,
        sill: 0.073,
    });

    box(matte, 0x6d_a2_b6, x, 1.661, 0.092, 9.145, 3.577, 0.196);
    art(0, x, 1.556, 0.208, 9.136, 3.213);
    buildShopBay(builder, x, 0.197, 9.151, 3.219, 0.574, {n: 8, id: 10, frame: white, sill: 0.013});

    for (const u of [2.229, 2.981]) {
        box(matte, 0x61_99_b0, u, 3.174, 0.207, 0.324, 1.314, 0.358);
    }

    box(matte, 0xdd_d4_c6, -1.765, 0.084, 0.962, 3.125, 0.232, 1.945);
    box(metal, 0xb0_3c_2c, -1.122, 1.738, 0.276, 0.436, 0.647, 0.063);
    box(matte, cream, -1.122, 1.731, 0.327, 0.396, 0.377, 0.053);
    builder.panel(builder.letters('№ 12'), 0x8e_39_32, -1.118, 1.768, 0.36, 0.33, 0.173);
    box(builder.granite, 0xb4_9b_7c, 4.817, 0.167, 0.984, 0.917, 0.511, 0.968);
    box(matte, 0x7d_8f_6e, 4.816, 0.209, 1.445, 0.75, 0.286, 0.043);
    box(metal, 0xc3_b8_75, 4.806, 0.409, 0.979, 0.964, 0.122, 0.977);
    box(matte, 0x57_43_2e, 4.803, 0.462, 0.966, 0.891, 0.021, 0.879);
    buildEntryLights(builder, -1.728, 3.605, 0.514, 2.3, 2);
    builder.level(174);

    for (let i = 0; i < 7; i++) {
        const u = 4.827 + 0.272 * Math.sin(2.85 * i),
            z = 0.927 + 0.283 * Math.cos(1.619 * i);

        builder.orb(matte, 0x4e_79_3c, u, 0.58, z, 0.201, 0.166, 0.185, 6);
        builder.orb(matte, i % 2 ? 0xea_b5_42 : 0xf5_8e_6c, u, 0.764, z, 0.091, 0.077, 0.081, 6);
    }

    builder.level();
    addAddressPlate(builder, 'Кирова', '5', -6.92, 4.227, 0.385);
};

export const buildKirovaChildrensLibrary = (builder, building) => {
    const art = bookArt(builder);
    const {box, metal, matte} = builder;

    buildArcadeShell(
        builder,
        rectangle(building.w, building.l),
        building.height,
        0x92_75_5e,
        (i, w) => {
            buildElevation(builder, {
                w,
                base: -0.233,
                h: 0.683,
                width: 0,
                tile: wallFinish.tile,
                color: 0x79_44_35,
                z: 0.059,
            });

            buildElevation(builder, {
                w,
                base: 3.639,
                h: 1.168,
                width: 0,
                tile: wallFinish.pebble,
                color: 0x85_74_5f,
                z: 0.203,
            });

            box(metal, 0x58_4d_46, 0, 4.749, 0.18, w + 0.319, 0.092, 0.271);
            box(matte, 0xab_9b_82, 0, 3.657, 0.178, w + 0.494, 0.168, 0.423);

            if (i === 1) {
                southPortal(builder, art, w);
            }

            if (i === 2) {
                books(builder, art, -6.215, 8.666, 10);
                colouredLetters(builder, -6.215, 8.554);
                books(builder, art, 4.387, 12.148, 12, true);
            }

            if (i !== 0) {
                return;
            }

            books(builder, art, -9.173, 2.718, 3, true);
            box(matte, 0x61_44_36, -6.824, 2.006, 0.149, 2.041, 3.389, 0.321);
            art(1, -6.827, 1.984, 0.317, 2.006, 3.376);
            books(builder, art, 0.782, 13.164, 13);
            box(builder.brick, 0xa8_7a_4d, 7.618, 1.956, 0.081, 0.529, 3.499, 0.414);

            buildShopBay(builder, 9.112, 0.083, 2.423, 0.187, 3.483, {
                n: 2,
                id: 10,
                door: 0,
                leaves: 2,
                frame: white,
                sill: 0.056,
            });

            for (const x of [-7.827, -4.04, 2.173, 7.538]) {
                box(metal, brown, x, 4.27, 0.263, 0.172, 0.536, 0.219);
                box(matte, 0xb3_91_68, x, 4.251, 0.412, 0.106, 0.407, 0.115);
            }

            buildEntryLights(builder, 9.054, 3.53, 0.558, 2.38, 2);
        },
        0x5b_48_3d,
    );

    box(metal, 0x5d_55_52, 3.634, 5.237, 2.711, 3.418, 0.866, 2.613);
    box(metal, 0x8c_86_7e, 3.634, 5.703, 2.712, 3.692, 0.109, 2.893);
};

const noise = (x, y) => 0.5 + 0.5 * Math.cos(x * 13.94 + y * 141.339 + x * y * 0.27);

const weatheredBlue = (builder, w) => {
    const band = builder.graphic('кирова · выгоревшая мозаика', 1248, 84, (ctx, width, h) => {
        const colors = [
            '#386682',
            '#5e919d',
            '#316081',
            '#7f9f9e',
            '#798d91',
            '#96a1a1',
            '#9c907a',
        ];

        ctx.fillStyle = '#576769';
        ctx.fillRect(0, 0, width, h);

        for (let y = 0; y < 84; y += 5) {
            for (let x = 0; x < width; x += 5) {
                const k =
                    0.23 * Math.cos(x * 0.054) +
                    0.26 * Math.sin(0.124 * y + x * 0.011) +
                    0.34 * Math.sin(y * 0.063) +
                    0.51 * noise(x, y);

                ctx.fillStyle =
                    colors[Math.max(0, Math.min(6, Math.floor(4.5 * k + 2.036 * noise(y, x))))];

                ctx.fillRect(x, y, 4.627, 4.629);
            }
        }

        const seep = ctx.createLinearGradient(0, 0, 0, h);
        seep.addColorStop(0, 'rgba(28,33,36,.67)');
        seep.addColorStop(0.5, 'rgba(66,72,81,.13)');
        seep.addColorStop(1, 'rgba(224,193,142,.31)');
        ctx.fillStyle = seep;
        ctx.fillRect(0, 0, width, h);
    });

    band.emissiveIntensity = 0.018;
    builder.panel(band, 0xff_ff_ff, 0, 4.389, 0.207, w, 1.014);
};

export const buildKirova3AGrocery = (builder, building) => {
    const {box, metal, matte} = builder;

    buildArcadeShell(
        builder,
        rectangle(building.w, building.l),
        building.height,
        0xbb_92_68,
        (i, w) => {
            buildElevation(builder, {
                w,
                base: 0.167,
                h: 4.662,
                width: 0,
                tile: wallFinish.silicate,
                z: 0.055,
                color: 0xe9_c6_9e,
            });

            if (i === 3) {
                return;
            }

            buildElevation(builder, {
                w,
                base: 3.158,
                h: 0.776,
                width: 0,
                tile: wallFinish.chip,
                z: 0.174,
                color: 0xc2_aa_8d,
            });

            weatheredBlue(builder, w);
            box(metal, slate, 0, 4.912, 0.149, w + 0.406, 0.097, 0.397);

            if (i === 1) {
                buildShutter(builder, 4.017, 0.115, 2.24, 0.219, 2.673, slate, true);
                buildShutter(builder, -3.527, 0.108, 1.33, 0.136, 2.215, brown);

                for (const x of [-4.736, -1.932, 3.716]) {
                    buildAirConditioner(builder, x, 3.734, 0.166);
                }
            } else {
                const k = i === 0;
                const ink = k ? white : 0xff_cc_18;

                birdGlass(builder, k ? -1.509 : -1.038, 0.106, k ? 16.787 : 11.973, 0.286, 2.925, {
                    n: k ? 15 : 11,
                    frame: ink,
                    door: k ? 14 : 2,
                    sill: 0.208,
                });

                for (const u of [-5.713, 5.613]) {
                    buildAirConditioner(builder, u, 4.132, 0.247);
                }

                for (const x of [-8.31, -0.004, 8.299]) {
                    box(matte, cream, x, 3.743, 0.211, 0.256, 0.454, 0.428);
                }

                buildShutter(builder, k ? 9.181 : 7.118, 0.126, 1.145, 0.219, 2.437, brown);

                if (!k) {
                    box(matte, 0xf2_bc_13, -0.017, 3.956, 0.277, 13.556, 1.166, 0.218);
                }

                buildChizhikSign(
                    builder,
                    k ? 5.393 : -0.073,
                    3.826,
                    k ? 0.521 : 0.416,
                    5.839,
                    0.783,
                );

                const x = k ? 6.69 : -4.353;
                buildStoop(builder, x, 0.163, 2.037, 0.272, 1, 0.141, 0.472);
                buildEntryLights(builder, x, 3.194, 0.47, 2.516, 2);

                if (k) {
                    addAddressPlate(builder, 'Кирова', '3А', 8.944, 3.353, 0.658);
                }
            }
        },
        slate,
    );
};

const brickEntrance = (builder, w, h) => {
    const {box, matte, metal} = builder;
    const x = h.id === 1733 ? 0.817 : -1.048;
    box(matte, 0xee_e5_da, x, 1.504, 0.138, 3.841, 2.613, 0.123);
    buildShutter(builder, x, 0.253, 1.186, 0.163, 2.192, 0x42_2a_28);

    if (h.id === 2215) {
        archedCap(builder, x, 0.154, 2.825, 2.471, 1.322, 0x56_37_2b, 0.44);
    } else {
        box(metal, brown, x, 2.647, 0.668, 2.786, 0.117, 1.316, 0, 0.117);
    }

    box(metal, 0x62_45_33, x - 1.024, 1.546, 0.273, 0.717, 0.891, 0.093);
    builder.panel(addNotices(builder, h.id), 0xf0_f0_ea, x - 1.024, 1.545, 0.342, 0.622, 0.806);

    if (h.id !== 2215) {
        for (const u of [-1.262, 1.262]) {
            builder.rod(metal, brown, [x + u, 2.131, 0.214], [x + u, 2.579, 1.081], 0.057);
        }
    }

    buildEntryLights(builder, x, 2.52, 0.849, 1.697, 1);
    addAddressPlate(builder, 'Кирова', h.number, -w * 0.5 + 1.714, 3.111, 0.416);
    buildStoop(builder, x, 0.16, 2.011, 0.168, 1, 0.128, 0.371);
};

// башни отличаются цветом кирпича и формой козырька над входом
export const buildKirovaBrickTower = (builder, building) => {
    const {box, metal, matte} = builder;
    const first = building.id === 1733 || building.id === 1728;
    const base = 0.529;
    const h = (building.height - base - 0.695) / 9;
    const color = first ? 0xd4_84_54 : 0xe1_b1_83;
    const coat = first ? rust : 0xd1_9e_64;

    buildArcadeShell(
        builder,
        rectangle(building.w, building.l),
        building.height,
        coat,
        (i, w) => {
            const porch = i === 2;
            const wall = i === 0 ? 8 : 9;
            const start = i === 0 ? base + h : base;

            const count = i % 2 ? 6 : 5,
                seed = building.seed + i * 0.756;

            const options = {
                w,
                n: count,
                rows: wall,
                h,
                base: start,
                z: 0.078,
                seed,
                color,
                width: 1.633,
                height: 1.691,
                tile: first ? wallFinish.brick : wallFinish.silicate,
                kind: wallStyle.flat,
            };

            buildElevation(builder, options);

            buildElevation(builder, {
                w,
                z: 0.072,
                base: base + 9 * h,
                h: 0.616,
                width: 0,
                color: coat,
                tile: options.tile,
            });

            if (porch) {
                brickEntrance(builder, w, building);
            }

            if (i) {
                box(matte, 0x58_53_52, 0, 0.094, 0.062, w, 0.771, 0.079);
                builder.level(156);

                for (let j = 0; j < count; j++) {
                    const x = w * ((j + 0.5) / count - 0.5);

                    if (porch && Math.abs(x) < 2) {
                        continue;
                    }

                    for (let l = -4; l <= 4; l++) {
                        box(
                            metal,
                            zinc,
                            x + l * 0.173,
                            base + h * 0.515,
                            0.113,
                            0.025,
                            1.61,
                            0.043,
                        );
                    }

                    for (const y of [1.223, 2.446]) {
                        box(metal, zinc, x, y, 0.12, 1.693, 0.033, 0.036);
                    }
                }

                builder.level();
            } else {
                box(matte, color, 0, 4.031, 0.066, w, 1.826, 0.138);
            }

            let xs;

            if (porch) {
                xs = [-0.36, 0.346];
            } else if (i === 0) {
                xs = [-0.269, 0.278];
            } else {
                xs = i === 3 ? [0.298, -0.188] : [-0.296, 0.211];
            }

            for (const [j, t] of xs.entries()) {
                const x = w * t;
                const depth = i === 2 && building.id === 1731 ? 0.623 : 1.029;

                buildBalconies(builder, {
                    x,
                    z: 0.131,
                    w: i % 2 ? 3.546 : 3.983,
                    base: base + h,
                    h,
                    rows: 8,
                    depth,
                    seed: seed + 0.017,
                    n: 2,
                    color: 0xd8_d2_c8,
                    kind: wallStyle.balcony,
                    tile: wallFinish.slab,
                });

                for (let k = 0; k < 8; k++) {
                    if ((k + j + i + building.id) % 4 !== 2) {
                        continue;
                    }

                    box(
                        matte,
                        (j + k) % 2 ? 0xa7_8a_69 : 0xa6_a7_a5,
                        x,
                        base + (k + 1) * h + 0.492,
                        depth + 0.158,
                        i % 2 ? 3.55 : 3.992,
                        0.839,
                        0.085,
                    );

                    box(
                        metal,
                        0x5a_4f_45,
                        x,
                        base + (k + 1) * h + 0.973,
                        depth + 0.171,
                        i % 2 ? 3.612 : 4.057,
                        0.057,
                        0.102,
                    );
                }
            }

            if (i !== 0) {
                for (const k of [1, 4, 7]) {
                    buildAirConditioner(builder, Math.cos(k + i) * 1.12, h * k + 0.713, 0.112);
                }
            }
        },
        slate,
    );

    buildTowerRoof(builder, building.w, building.l, building.height + 0.081, building.seed);
};
