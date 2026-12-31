import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {
    buildWindowGuard,
    buildPanelBayWindow,
    buildPanelHousePorch,
    buildPavlova8Plaque,
} from '../../../../city/architecture/panel-house-details.js';

import {buildPavlovaPostOffice, buildPostOfficeEnd} from './post-office.js';

const {PI} = Math;
const h = 2.794;
const base = 0.753;
const storeys = 5;
const cornice = base + storeys * h;
const top = cornice + 0.587;
const colors = [0xff_f9_ef, 0xf5_ed_df, 0xff_f9_f4, 0xf1_eb_e2, 0xf4_e8_cf];
const liners = [0xaa_68_4c, 0x96_60_49, 0xb6_4d_46, 0x99_41_32, 0x9f_44_3f];

// read each individual stack from the second floor to the eaves
const screens = [
    ['1516', '3002', '6213', '1161', '5020', '4511', '4100', '2315'],
    ['0261', '1304', '3103', '6225', '1006', '2005', '2311', '1536'],
    ['0062', '0121', '3402', '3206', '2613', '1124', '3110', '5135'],
    ['6150', '0536', '6134', '0320', '3123', '1504', '1063', '5211'],
    ['4314', '6331', '5562', '2012', '6115', '6343', '0653', '3411'],
];

const footing = (builder, w, n) => {
    const tone = liners[n / 2 - 1];
    builder.box(builder.plaster, tone, 0, (base - 0.932) * 0.5, -0.103, w, base + 0.934, 0.212);
    builder.box(builder.concrete, 0x7d_57_46, 0, base - 0.034, 0.013, w, 0.067, 0.071);
    const count = Math.floor(w / 8);
    builder.level(147);

    for (let i = 0; i < count; i++) {
        const u = w * ((i + 0.23) / count - 0.5);
        builder.box(builder.matte, 0x42_37_36, u, base - 0.234, 0.026, 0.354, 0.361, 0.051);

        for (let j = 0; j < 4; j++) {
            builder.box(
                builder.metal,
                0x67_5a_55,
                u,
                base - 0.127 - j * 0.071,
                0.058,
                0.354,
                0.026,
                0.023,
            );
        }
    }

    builder.level();
};

const cable = (builder, w) => {
    const cord = [];

    for (let i = 0; i <= 36; i++) {
        const u = w * (i / 36 - 0.5);
        cord.push([u, 1.278 + 0.017 * Math.cos(u * 1.6) + 0.041 * Math.sin(u), 0.062]);
    }

    builder.level(83);
    builder.line(builder.matte, 0x51_4b_45, cord, 0.012);

    for (let x = -w * 0.5 + 0.618; x < w * 0.5; x += 2.16) {
        builder.box(builder.metal, 0x41_3b_36, x, 1.28, 0.074, 0.034, 0.149, 0.023);
    }

    builder.level();
};

// each stair serves a pair of apartments on the courtyard side
const front = (builder, building, common, n) => {
    const {w} = building,
        d = building.l * 0.5,
        dx = w / 4,
        step = dx / 7;

    const gap = dx * 0.152;

    const green = n === 8,
        home = n === 6;

    const sash = common.color;
    const roof = top - 0.068;
    footing(builder, w, n);
    buildElevation(builder, {...common, w, width: 0, h: top - cornice, base: cornice, rows: 1});

    for (let i = 0; i < 4; i++) {
        const u = (i - 1.5) * dx;
        const v = builder.ground(u, d + 1.991);
        let floorOffset;

        if (green) {
            floorOffset = 0.282;
        } else {
            floorOffset = n === 2 ? 0.238 : 0.184;
        }

        const floor = v + floorOffset;

        for (let j = -3; j <= 3; j++) {
            const side = Math.sign(j);
            const x = u + step * j;

            const stair = j === 0,
                wide = Math.abs(j) === 2;

            const empty = (i === 0 && j === -3) || (i === 3 && j === 3);
            const shift = wide ? side * 0.132 : 0;
            let width;

            if (empty || stair) {
                width = 0;
            } else {
                width = wide ? 1.833 : 1.123;
            }

            const seed = building.seed + i * 0.618047 + j * 0.13072;
            const stock = {...common, x: x + shift, w: step, width, seed};

            if (wide) {
                stock.w += 0.208;
            } else if (Math.abs(j) === 3) {
                stock.w -= 0.236;
                stock.x += 0.118 * side;
            } else if (!stair) {
                stock.w += 0.028;
                stock.x += 0.014 * side;
            }

            buildElevation(builder, {
                ...stock,
                rows: 1,
                color: green ? 0xff_f0_c1 : sash,
                tile: green ? wallFinish.whitewash : common.tile,
                kind: n === 10 || (n === 4 && j % 2) ? wallStyle.transom : wallStyle.flat,
            });

            if (stair) {
                buildElevation(builder, {
                    ...stock,
                    base: base + h,
                    rows: storeys - 1,
                    width: 1.245,
                    kind: wallStyle.stairwell,
                    height: 2.081,
                });

                builder.pose(x, 0, 0, 0, () => buildPanelHousePorch(builder, n, i, floor, v));

                if (home && i === 0) {
                    builder.box(
                        builder.plaster,
                        0xff_ff_ff,
                        x + 0.816,
                        floor + 1.118,
                        0.128,
                        0.296,
                        2.227,
                        0.061,
                    );

                    builder.box(
                        builder.metal,
                        0xce_ae_55,
                        x + 0.762,
                        floor + 0.913,
                        0.173,
                        0.084,
                        0.157,
                        0.019,
                    );
                }

                if (!i && green) {
                    builder.box(
                        builder.metal,
                        0x44_39_38,
                        x,
                        roof - 0.31,
                        0.072,
                        0.317,
                        0.312,
                        0.182,
                    );
                }

                continue;
            }

            buildElevation(builder, {...stock, base: base + h, rows: storeys - 1});

            if (empty) {
                continue;
            }

            let bars;

            if (green) {
                bars = 3;
            } else if (home) {
                bars = i === 0 || j % 2 === 0 ? 1 : 0;
            } else {
                bars = n === 2 && j < 0 ? 2 : 0;
            }

            buildWindowGuard(builder, stock.x, base + 0.791, width, common.height, bars);

            if ((home && i === 0 && j === -2) || (n === 2 && j === 1) || (n === 10 && j === 3)) {
                buildWindowGuard(builder, x + shift, base + h + 0.791, width, common.height, 4);
            }

            if (wide && !((i === 0 && j < 0) || (i === 3 && j > 0))) {
                const series = screens[n / 2 - 1][i * 2 + (j > 0 ? 1 : 0)];

                for (let l = 0; l < 4; l++) {
                    const variant = Number(series[l]);

                    builder.pose(x + shift, base + (l + 1) * h - 0.081, 0, 0, () => {
                        buildPanelBayWindow(
                            builder,
                            h,
                            variant,
                            Math.abs(Math.sin(seed * 17 + l * 91)),
                            side,
                            l === 3,
                        );
                    });
                }
            }
        }

        if (i && i < 3) {
            const x = u - dx * 0.5 + 0.217;
            builder.level(166);
            builder.box(builder.metal, 0x68_60_5c, x, 4.257, 0.117, 0.077, 7.355, 0.075);

            for (const y of [2.774, 5.46, 7.59]) {
                builder.box(builder.metal, 0x62_46_40, x, y, 0.098, 0.15, 0.091, 0.221);
            }

            builder.level();
        }

        if (home && i === 0) {
            buildCondenser(builder, u + gap * 1.34, base + 2 * h + 0.712, 0.139, 1, 0.617);
            buildCondenser(builder, u + gap * 1.25, base + 3 * h + 0.732, 0.116, 1, 0.676);
        } else if (n !== 10 || i !== 2) {
            const sign = i === 2 ? -1 : 1;

            buildCondenser(
                builder,
                u + sign * gap * 1.287,
                base + (2 + (i % 3)) * h + 0.522,
                0.107,
                sign,
                0.698,
            );
        }
    }

    if (home) {
        cable(builder, w);
    }

    if (green) {
        buildRainPipe(builder, -w * 0.5 + 0.337, top);
    }
};

const rear = (builder, building, common, n) => {
    const {w} = building;
    const count = 24;

    if (n === 2) {
        buildPavlovaPostOffice(builder, w, building.l * 0.5);
    } else {
        footing(builder, w, n);
    }

    buildElevation(builder, {...common, w, base: cornice, rows: 1, h: top - cornice, width: 0});

    for (let i = 0; i < count; i++) {
        const x = ((i + 0.5 - count * 0.5) * w) / count;
        const slot = i % 6;
        const large = slot === 1 || slot === 4;
        let width;

        if (large) {
            width = 1.892;
        } else {
            width = slot === 0 || slot === 5 ? 1.181 : 1.328;
        }

        const seed = building.seed + i * 0.87237;
        const window = {...common, x, w: w / count, width, seed};

        if (n === 2) {
            buildElevation(builder, {...window, rows: storeys - 1, base: base + h});

            if (i === 6 || i === 7) {
                buildWindowGuard(builder, x, base + h + 0.791, width, common.height, 2);
            }
        } else if (n === 8) {
            buildElevation(builder, {
                ...window,
                rows: 1,
                color: 0xff_f0_c1,
                tile: wallFinish.whitewash,
            });

            buildElevation(builder, {...window, rows: storeys - 1, base: base + h});
        } else {
            buildElevation(builder, window);
        }

        if (i % 7 === 0) {
            buildCondenser(
                builder,
                x - 0.874,
                base + h * (1 + ((i + 1) % 4)) + 0.821,
                0.044,
                1,
                0.663,
            );
        }

        if (i % 6 === 1 || i % 6 === 4) {
            const index = Math.floor(i / 6) * 2 + (slot === 4 ? 1 : 0);

            for (let l = n === 2 ? 1 : 0; l < 4; l++) {
                const variant = Number(screens[(n / 2) % 5][7 - index][(l + 1) % 4]);

                builder.pose(x, base + (l + 1) * h - 0.081, 0, 0, () =>
                    buildPanelBayWindow(
                        builder,
                        h,
                        variant,
                        Math.abs(Math.sin(seed * 12.18 + l)),
                        i % 2 ? 1 : -1,
                        l === 3,
                    ),
                );
            }
        } else if (i % 5 === 3 && n !== 2) {
            buildWindowGuard(builder, x, base + 0.791, width, common.height, (i % 3) + 1);
        }
    }

    for (const s of [-1, 1]) {
        buildRainPipe(builder, s * (w * 0.5 - 0.488), top, 0.155);
    }
};

const gable = (builder, building, stock, n, side) => {
    const w = building.l;
    const span = w * 0.5;
    const green = n === 8;

    if (n === 2) {
        buildPostOfficeEnd(builder, w, side);
    } else {
        footing(builder, w, n);
    }

    const first = green ? 0xff_f0_c1 : stock.color;

    for (const s of [-1, 1]) {
        const x = s * span * 0.5;

        const common = {
            ...stock,
            x,
            w: span,
            width: 1.193,
            seed: building.seed + s * 0.27316 + side * 0.511,
        };

        if (n !== 2) {
            buildElevation(builder, {
                ...common,
                rows: 1,
                color: first,
                tile: green ? wallFinish.whitewash : stock.tile,
            });
        }

        buildElevation(builder, {...common, rows: 4, base: base + h});

        if (s * side === 1 && n !== 10) {
            buildCondenser(builder, x - 1.234, base + h * 2 + 0.499, 0.088);
        }

        if (!green && n !== 2) {
            buildWindowGuard(
                builder,
                x,
                base + 0.791,
                common.width,
                common.height,
                n === 6 ? 2 : 0,
            );
        }
    }

    buildElevation(builder, {...stock, w, base: cornice, rows: 1, h: top - cornice, width: 0});

    if (green && side > 0) {
        builder.pose(-w * 0.5 + 0.447, 0, 0, 0, () => buildPavlova8Plaque(builder, 3.151));
    }
};

// a strip of loose gravel rounds the painted south corner of number 8
const pebbles = (builder, u, v, x, z) => {
    const n = Math.ceil((x - u) * 0.397);
    const m = Math.ceil((z - v) * 0.397);
    const rows = [];

    for (let j = 0; j <= m; j++) {
        const a = z + ((v - z) * j) / m;
        const row = [];

        for (let i = 0; i <= n; i++) {
            const c = u + ((x - u) * i) / n;
            row.push([c, builder.ground(c, a) - 0.008, a, c * 2.628, a * 2.628]);
        }

        rows.push(row);
    }

    builder.skin(builder.gravel, 0xba_b5_a5, rows);
};

export const buildPavlovaHouse = (builder, building) => {
    const d = building.l,
        {w} = building,
        n = Number(building.number);

    const common = {
        h,
        base,
        rows: 5,
        kind: wallStyle.flat,
        tile: wallFinish.silicate,
        color: colors[n / 2 - 1],
        seed: building.seed,
        height: 1.372,
    };

    if (n === 8) {
        builder.level(246);
        pebbles(builder, -w * 0.5 - 0.433, d * 0.5 - 0.12, w * 0.5 + 2.787, d * 0.5 + 3.496);
        pebbles(builder, w * 0.5 - 0.166, -d * 0.5 - 0.214, w * 0.5 + 2.787, d * 0.5 - 0.121);
        builder.level();
    }

    builder.pose(0, 0, d * 0.5, 0, () => front(builder, building, common, n));
    builder.pose(0, 0, -d * 0.5, PI, () => rear(builder, building, common, n));

    for (const s of [-1, 1]) {
        builder.pose(w * 0.5 * s, 0, 0, -PI * s * 0.5, () =>
            gable(builder, building, common, n, s),
        );
    }

    buildHippedRoof(builder, w, d, top, {
        hip: 3.88,
        lift: 1.103,
        tint: n === 8 ? 0x60_53_4e : 0x66_64_62,
        flues: 5,
        guards: n === 8 || n === 4,
        flue: 0xaf_a0_8b,
    });

    for (const s of [-1, 1]) {
        builder.box(
            builder.matte,
            0x60_58_50,
            0,
            top - 0.187,
            s * (d * 0.5 + 0.233),
            w + 0.884,
            0.186,
            0.586,
        );

        builder.box(
            builder.metal,
            0x8c_82_75,
            s * (w * 0.5 + 0.367),
            top - 0.239,
            0,
            0.303,
            0.107,
            d + 0.871,
        );
    }
};
