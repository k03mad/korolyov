import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildClassicBay} from '../../../../city/architecture/classical-bays.js';
import {fanlight} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildGuletskayaWing,
    getGuletskayaWallHeight,
    buildGuletskayaBrickFacade,
    buildGuletskayaBayWindow,
    GULETSKAYA_FLOOR_HEIGHT,
    GULETSKAYA_SILL_HEIGHT,
} from '../../buildings/facades/guletskaya-facades.js';

const {PI} = Math,
    sides = [-1, 1];

const chalk = 0xf5_eb_d6;
const stone = 0xe6_d7_b6;
const iron = 0x5a_55_50;
const buff = 0xd4_b6_8f;

const plaque = (builder, x, z) => {
    const sign = builder.graphic('Королёвский дом · 1953', 320, 536, (ctx, w, h) => {
        ctx.fillStyle = '#192737';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#e7e9e9';
        ctx.fillStyle = '#e7e9e9';
        ctx.lineWidth = 7;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.beginPath();
        ctx.moveTo(14, 9);
        ctx.lineTo(47, 73);
        ctx.lineTo(55, 502);
        ctx.lineTo(11, 515);
        ctx.fill();
        ctx.fillStyle = '#203242';
        ctx.fillRect(12, 82, 36, 7);
        ctx.fillRect(9, 390, 49, 9);
        ctx.fillRect(10, 418, 47, 5);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#f9f6e8';
        ctx.font = '900 21px Arial';
        ctx.fillText('«КОРОЛЁВСКИЙ ДОМ»', 294, 59, 241);
        ctx.font = 'bold 17px Arial';

        const lines = [
            '1953 ГОД',
            'Архитектор',
            'Л. П. Гулецкая',
            '',
            'Дом учёных,',
            'конструкторов,',
            'инженеров и рабочих',
            'ОКБ-1',
        ];

        lines.forEach((s, i) => ctx.fillText(s, 291, 96 + i * 24, 223));

        for (const [graphicX, y, r] of [
            [74, 542, 201],
            [71, 522, 218],
            [284, 587, 197],
        ]) {
            ctx.beginPath();
            ctx.arc(graphicX, y, r, PI * 1.061, PI * 1.926);
            ctx.stroke();
        }

        for (const [graphicX, y, r] of [
            [90, 344, 6],
            [181, 390, 5],
            [109, 449, 9],
        ]) {
            ctx.beginPath();

            for (let j = 0; j < 8; j++) {
                const a = j * PI * 0.25;
                const reach = j % 2 ? r * 0.438 : r * 1.94;
                ctx.lineTo(graphicX + Math.sin(a) * reach, y + Math.cos(a) * reach);
            }

            ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(241, 405, 17, 0, 2 * PI);
        ctx.fill();
    });

    builder.box(builder.metal, 0x2a_30_36, x, 2.117, z, 0.941, 1.574, 0.11);
    builder.panel(sign, 0xff_ff_ff, x, 2.117, z + 0.061, 0.913, 1.526);
};

const florid = (builder, x, y, w, z = 0.192) => {
    const {box, plaster} = builder;
    box(plaster, stone, x, y, z, w, 0.642, 0.126);
    builder.level(164);

    builder.pose(
        x,
        y,
        z + 0.089,
        0,
        () => {
            builder.drum(plaster, chalk, 0, 0, 0, 0.219, 0.082, 0.201, 12);
            builder.drum(plaster, stone, 0, 0.046, 0, 0.143, 0.092, 0.146, 10);
            builder.orb(plaster, chalk, 0, 0.106, 0, 0.059, 0.079, 0.061, 8);

            for (const s of sides) {
                const f = Array.from({length: 15}, (_, j) => {
                    const u = (0.09 + (j / 14) * 0.362) * w;
                    return [s * u, 0.061, Math.sin(j * 0.373) * 0.178];
                });

                builder.line(plaster, chalk, f, 0.063, 0.071, 6);
            }
        },
        1,
        PI * 0.5,
    );

    builder.level();
};

const archDoor = (builder, x) => {
    const {box, metal, matte} = builder;

    builder.pose(x, 0, 0.064, 0, () => {
        box(metal, 0x46_2e_27, 0, 1.433, 0.118, 1.839, 2.847, 0.258);
        box(metal, 0x4e_2f_29, 0, 1.569, 0.263, 1.644, 2.414, 0.052);

        for (const s of sides) {
            box(metal, 0x5c_30_29, s * 0.397, 1.63, 0.304, 0.766, 2.217, 0.074);
            box(metal, iron, s * 0.119, 1.615, 0.376, 0.054, 0.342, 0.102);
            box(builder.plaster, chalk, s * 1.092, 1.649, 0.154, 0.456, 2.611, 0.478);
            box(builder.plaster, stone, s * 1.279, 1.652, 0.121, 0.156, 2.636, 0.312);
        }

        fanlight(builder, 0, 0.245, 1.788, 2.804, 1.057, {
            n: 3,
            id: 7,
            base: 0.149,
            edge: stone,
            rail: 0.293,
            tint: 0x9c_a5_a3,
        });

        for (const [r, t, z] of [
            [1.062, 0.357, 0.199],
            [1.271, 0.124, 0.224],
            [1.379, 0.092, 0.165],
        ]) {
            const rim = Array.from({length: 19}, (_, j) => [
                Math.cos((PI * j) / 18) * r,
                2.891 + Math.sin((PI * j) / 18) * r,
                z,
            ]);

            builder.line(builder.plaster, chalk, rim, t, t + 0.116);
        }

        box(matte, chalk, 0, 4.145, 0.354, 0.287, 0.337, 0.203);
        box(builder.concrete, 0xa1_95_84, 0, 0.077, 0.624, 2.311, 0.439, 1.364);
        box(builder.concrete, 0x9f_90_7c, 0, 0.036, 1.43, 2.481, 0.218, 0.323);
    });
};

const dormer = (builder, x, h) => {
    builder.pose(x, h, -0.153, 0, () => {
        const rim = [[], []];

        for (let i = 0; i < 20; i++) {
            const a = (i / 19) * PI;

            for (const j of [0, 1]) {
                rim[j].push([
                    (1.384 + 0.524 * j) * Math.cos(a),
                    (0.849 + 0.451 * j) * Math.sin(a),
                    0.183,
                ]);
            }
        }

        builder.skin(builder.plaster, chalk, rim);
        builder.line(builder.metal, 0x73_6c_64, rim[1], 0.136, 0.857);
        builder.line(builder.plaster, stone, rim[0], 0.098, 0.193);

        fanlight(builder, 0, 0.103, 2.69, 0.021, 0.847, {
            n: 5,
            id: 7,
            base: 0.113,
            edge: iron,
            rail: 0.41,
            tint: 0x78_77_6f,
        });

        for (const s of sides) {
            builder.box(builder.matte, stone, s * 1.997, 0.188, 0, 0.828, 0.344, 0.563);
            builder.box(builder.matte, 0x60_5b_56, s * 1.997, 0.413, 0, 0.883, 0.121, 0.593);
        }
    });
};

// the central recessed facade has arched ground-floor windows and two pairs of fluted pilasters
const grandFront = (builder, w) => {
    const {box, metal} = builder;
    const n = 10;
    const step = w / n;
    const at = i => (i + 0.5 - n * 0.5) * step;
    const h = getGuletskayaWallHeight(5);

    buildGuletskayaBrickFacade(builder, w, n, 5, {
        tone: buff,
        seed: 0.149,
        washed: false,
        plain: true,
        arcade: true,
        entries: [2, 7],
        sash: 1.393,
        opening: 1.86,
    });

    const base = GULETSKAYA_SILL_HEIGHT + GULETSKAYA_FLOOR_HEIGHT * 3;

    for (const [y, d] of [
        [base - 0.134, 0.144],
        [base + 0.032, 0.282],
        [h - 0.296, 0.239],
        [h - 0.429, 0.158],
    ]) {
        box(builder.plaster, stone, 0, y, 0.19, w + 0.099, 0.097, d);
    }

    for (const i of [2, 7]) {
        archDoor(builder, at(i));
    }

    for (const i of [1, 3, 6, 8]) {
        const x = at(i);

        builder.pose(x, 0, 0.032, 0, () => {
            buildElevation(builder, {
                w: 2.271,
                n: 1,
                z: 0.127,
                base,
                h: GULETSKAYA_FLOOR_HEIGHT,
                rows: 2,
                tile: wallFinish.render,
                kind: wallStyle.classical,
                color: 0xf5_e4_bd,
                width: 1.499,
                height: 1.944,
                seed: 0.233 + i * 0.134,
            });

            for (const s of sides) {
                const u = 1.179 * s;

                box(
                    builder.plaster,
                    chalk,
                    u,
                    base + GULETSKAYA_FLOOR_HEIGHT,
                    0.232,
                    0.536,
                    6.508,
                    0.389,
                );

                for (const y of [base + 0.304, h - 0.583]) {
                    box(builder.plaster, stone, u, y, 0.254, 0.603, 0.234, 0.423);
                }

                builder.level(167);

                for (let j = -2; j < 3; j++) {
                    box(
                        builder.plaster,
                        0xe6_d7_bb,
                        u + j * 0.093,
                        base + GULETSKAYA_FLOOR_HEIGHT,
                        0.429,
                        0.026,
                        5.709,
                        0.035,
                    );
                }

                builder.level();
            }

            fanlight(builder, 0, 0.218, 1.587, base + 0.287, 2.367, {
                n: 2,
                id: 7,
                base: 1.528,
                edge: chalk,
                rail: 0.69,
                tint: 0xb8_ba_be,
            });

            florid(builder, 0, base + 2.931, 1.866, 0.271);

            for (let j = 0; j < 2; j++) {
                const floor = base + j * GULETSKAYA_FLOOR_HEIGHT;
                box(metal, iron, 0, floor + 0.239, 0.391, 1.886, 0.059, 0.041);
                box(metal, 0x54_47_35, 0, floor + 0.791, 0.424, 1.894, 0.052, 0.041);
                const closed = (i === 3 && j === 0) || (i === 8 && j === 1);

                if (closed) {
                    box(
                        builder.matte,
                        i === 3 ? 0x79_73_74 : 0xa4_91_7b,
                        0,
                        floor + 0.482,
                        0.398,
                        1.881,
                        0.687,
                        0.084,
                    );

                    box(builder.glass, 0x93_ac_b2, 0, floor + 1.609, 0.387, 1.821, 1.547, 0.039);

                    for (const k of [-0.863, 0.027, 0.842]) {
                        box(metal, stone, k, floor + 1.613, 0.414, 0.047, 1.648, 0.053);
                    }
                } else {
                    for (let k = -5; k <= 5; k++) {
                        box(metal, iron, k * 0.164, floor + 0.518, 0.408, 0.032, 0.563, 0.036);
                    }
                }
            }
        });

        buildClassicBay(
            builder,
            x,
            GULETSKAYA_SILL_HEIGHT + 2 * GULETSKAYA_FLOOR_HEIGHT,
            GULETSKAYA_FLOOR_HEIGHT,
            2.168,
            i === 8 ? 1 : 0,
            0.281 + i * 0.081,
            stone,
            true,
        );
    }

    for (const x of [at(2), at(7)]) {
        dormer(builder, x, h + 0.569);
    }

    for (const i of [-1, 1]) {
        buildRainPipe(builder, i * w * 0.5 * 0.989, h + 0.564, 0.261);
    }
};

export const buildRocketDesignersHouse = (builder, building) => {
    const k = building.id === 2418;
    const w = k ? 53.022 : 53.001;
    const mid = k ? 1.371 : 0;
    const dx = k ? 14.23 : 16.818;
    const low = k ? 4 : 5;
    const h = getGuletskayaWallHeight(5);
    const rear = k ? -6.607 : -12.791;
    const west = k ? -12.983 : rear;
    const east = k ? -12.631 : rear;
    const top = k ? 7.429 : 7.391;
    const ledge = k ? 1.768 : 1.792;
    const outer = k ? 10.811 : 10.793;
    const side = k ? 3.477 : 3.331;
    const far = k ? 12.943 : 12.775;

    const bounds = [
        [-w, west, -40.291, outer, low],
        [-40.291, west, mid - dx, ledge, 5],
        [mid - dx, rear, mid + dx, top, 5],
        [mid + dx, east, 39.727, side, 5],
        [39.727, east, w, far, low],
    ];

    for (const [i, t] of bounds.entries()) {
        buildGuletskayaWing(builder, ...t, {
            flues: i % 2 ? 3 : 1,
            hip: 3.968,
            lift: i % 2 ? 1.816 : 1.641,
        });
    }

    // close the two shoulders facing the service road, below the stepped eaves
    const left = mid - dx,
        right = mid + dx;

    builder.box(
        builder.matte,
        buff,
        (-16.893 + left) * 0.5,
        8.205,
        (ledge + top) * 0.5,
        left + 16.889,
        17.093,
        top - ledge,
    );

    builder.box(
        builder.matte,
        buff,
        (17.149 + right) * 0.5,
        8.205,
        (side + top) * 0.5,
        17.144 - right,
        17.093,
        top - side,
    );

    for (const [x, z, u, v] of [
        [-16.893, ledge, left, top],
        [right, side, 17.149, top],
    ]) {
        builder.box(
            builder.metal,
            0x78_74_68,
            (x + u) * 0.5,
            h + 0.547,
            (z + v) * 0.5,
            u - x + 0.492,
            0.122,
            v - z + 0.053,
            0,
            0.053,
        );
    }

    const face = (x, z, a, faceWidth, n, rows, options, extra) =>
        builder.pose(x, 0, z, a, () => {
            buildGuletskayaBrickFacade(builder, faceWidth, n, rows, options);

            if (extra) {
                extra();
            }
        });

    const paint = k ? 0xe3_c7_a1 : 0xd9_bf_93;
    const westWidth = mid - dx + w;
    const eastWidth = w - mid - dx;

    for (const s of sides) {
        const l = s < 0;
        const width = l ? westWidth : eastWidth;
        const dz = l ? west : east;
        const depth = l ? outer : far;
        const lip = l ? ledge : side;
        const change = l ? -40.291 : 39.727;
        const big = l ? -16.893 : 17.149;
        const narrow = Math.abs(big - change);
        const outerW = w - Math.abs(change);

        face(s * w, (depth + dz) * 0.5, -s * PI * 0.5, depth - dz, 7, low, {
            tone: paint,
            seed: l ? 0.537 : 0.964,
            entries: [3],
            age: true,
            sash: 1.347,
        });

        face(
            (change + s * w) * 0.5,
            depth,
            0,
            outerW,
            4,
            low,
            {tone: paint, seed: l ? 0.714 : 0.251, age: true, plain: true},
            () => buildGuletskayaBayWindow(builder, 0, low),
        );

        face(change, (lip + depth) * 0.5, s * PI * 0.5, depth - lip, 3, low, {
            tone: paint,
            sash: 1.277,
            age: true,
        });

        face((change + big) * 0.5, lip, 0, narrow, 7, 5, {
            tone: paint,
            seed: l ? 0.918 : 0.223,
            balconies: [0, 2, 4, 6],
            entries: [3],
            age: s < 0,
        });

        face(big, (lip + top) * 0.5, -s * PI * 0.5, top - lip, l ? 2 : 1, 5, {
            tone: paint,
            seed: 0.617,
            sash: 0,
            opening: 0,
            plain: true,
        });

        const part = width - outerW;

        face(
            s * (w - outerW * 0.5),
            dz,
            PI,
            outerW,
            4,
            low,
            {tone: paint, washed: false, balconies: [1], seed: l ? 0.779 : 0.396},
            () => {
                if (k && !l) {
                    plaque(builder, -3.324, 0.243);
                }
            },
        );

        face(mid + s * dx + s * part * 0.5, dz, PI, part, 8, 5, {
            tone: paint,
            seed: l ? 0.812 : 0.241,
            balconies: [0, 3, 6],
            age: true,
            washed: false,
        });

        if (k) {
            face(mid + s * dx, (rear + dz) * 0.5, s * PI * 0.5, rear - dz, 2, 5, {
                tone: paint,
                plain: true,
                sash: 1.098,
            });

            builder.box(
                builder.plaster,
                paint,
                change,
                h - 1.446,
                (lip + dz) * 0.5,
                0.26,
                3.664,
                lip - dz + 0.124,
            );
        }
    }

    const span = 34.042;

    face(0.126, top, 0, span, 11, 5, {
        tone: paint,
        balconies: [0, 3, 5, 7, 10],
        entries: [2, 8],
        seed: k ? 0.233 : 0.761,
    });

    if (k) {
        builder.pose(mid, 0, rear, PI, () => grandFront(builder, dx * 2));
    } else {
        face(mid, rear, PI, dx * 2, 11, 5, {
            tone: paint,
            panels: true,
            balconies: [1, 4, 6, 9],
            entries: [2, 8],
            seed: 0.471,
            washed: false,
        });
    }

    builder.pose(-w + 3.281, 0, west, PI, () =>
        addAddressPlate(builder, k ? 'Карла Маркса' : 'Фрунзе', k ? '25' : '24', 0, 3.993, 0.311),
    );
};
