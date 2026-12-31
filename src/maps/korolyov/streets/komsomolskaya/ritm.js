import {
    addAddressPlate,
    buildCondenser,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';

import {officeDoor, officeRear, officeSide} from './garden-plan.js';

const limestone = 0xcf_be_a4;
const zinc = 0xb3_b6_b0;
const white = 0xe7_e6_db;
const blue = 0x46_55_64;
const charcoal = 0x3e_3a_34;
const signs = [-1, 1];

const buildOfficeDoor = (builder, x, y, paint) => {
    const {box, metal, matte} = builder;
    buildStoop(builder, x, 0.012, 2.743, y, 4, 0.159, 1.157);
    box(matte, paint, x, y + 1.317, 0.107, 1.959, 2.794, 0.303);
    box(metal, charcoal, x, y + 1.206, 0.259, 1.722, 2.481, 0.078);

    for (const s of signs) {
        box(metal, paint, x + s * 0.407, y + 1.181, 0.312, 0.783, 2.314, 0.053);
        box(metal, white, x + s * 0.413, y + 1.723, 0.344, 0.623, 0.911, 0.027);
        box(metal, blue, x + s * 0.408, y + 1.723, 0.369, 0.56, 0.831, 0.027);
        box(metal, zinc, x + s * 0.118, y + 1.056, 0.413, 0.041, 0.379, 0.096);

        builder.rod(
            metal,
            blue,
            [x + s * 1.173, y + 1.673, 0.094],
            [x + s * 1.173, y + 2.598, 1.383],
            0.058,
        );
    }

    box(matte, 0xb7_b9_af, x, y + 2.662, 0.888, 2.941, 0.181, 1.879);
    box(metal, zinc, x, y + 2.76, 0.892, 3.126, 0.068, 1.993);
    box(builder.lamp, builder.light(0xff_ef_d7), x, y + 2.551, 0.645, 0.642, 0.081, 0.151);
};

const buildFront = (builder, w, cap, n, entrance, side) => {
    const {box, metal, matte} = builder;
    const h = (cap - 1.026) * 0.5;
    const step = w / n;
    const width = n === 4 ? 2.379 : 2.182;
    const glass = 2.103;

    const face = {
        w: w + 0.036,
        n,
        base: 1.026,
        rows: 2,
        h,
        tile: wallFinish.silicate,
        kind: wallStyle.transom,
        width,
        height: glass,
        color: limestone,
        seed: n * 1.782 + side,
    };

    buildElevation(builder, face);
    box(matte, 0xaa_a9_9e, 0, -0.091, 0.021, w + 0.135, 2.223, 0.118);
    box(metal, white, 0, 1.021, 0.096, w + 0.17, 0.128, 0.145);

    for (const y of [cap - 0.44, cap - 0.274, cap - 0.096]) {
        box(matte, 0xb5_a0_89, 0, y, 0.057, w + 0.206, 0.118, 0.165);
    }

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5) * step - w * 0.5;
        const door = entrance && Math.abs(x - entrance.x) < step * 0.573;

        if (door) {
            buildElevation(builder, {
                ...face,
                w: step + 0.004,
                x,
                rows: 1,
                width: 0,
                n: 1,
                z: 0.032,
            });
        }

        builder.level(252);

        for (let j = door ? 1 : 0; j < 2; j++) {
            const mid = face.base + (j + 0.5) * h;
            box(metal, white, x, mid - glass * 0.5, 0.087, width + 0.187, 0.083, 0.176);
            box(metal, white, x, mid + glass * 0.276, 0.041, width, 0.062, 0.047);

            for (const s of signs) {
                box(metal, white, x + s * width * 0.256, mid, 0.037, 0.052, glass, 0.064);
            }

            if (j === 0) {
                builder.level(128);

                for (const s of signs) {
                    box(
                        metal,
                        zinc,
                        x + s * (width * 0.5 + 0.023),
                        mid,
                        0.125,
                        0.038,
                        glass + 0.086,
                        0.043,
                    );

                    box(
                        metal,
                        zinc,
                        x,
                        mid + s * (glass * 0.5 + 0.018),
                        0.125,
                        width + 0.098,
                        0.038,
                        0.043,
                    );
                }

                for (let k = -6; k <= 6; k++) {
                    box(metal, white, x + (k * width) / 14, mid, 0.112, 0.019, glass, 0.03);
                }

                box(metal, zinc, x, mid - 0.537, 0.125, width, 0.025, 0.026);
                builder.level(252);
            }
        }

        builder.level();
    }

    if (entrance) {
        buildOfficeDoor(builder, entrance.x, entrance.y, entrance.paint);
    }
};

const buildGate = (builder, r, v) => {
    const {box, matte, metal} = builder;
    const height = builder.ground(r + 3.112, v + 1.548);

    for (const [x, z] of [
        [r + 1.169, v + 1.548],
        [r + 4.694, v + 1.548],
        [-r - 4.942, v + 1.507],
        [-r - 1.323, v + 1.507],
    ]) {
        const y = builder.ground(x, z);
        box(matte, 0xcc_ce_c3, x, y + 0.842, z, 0.342, 2.042, 0.333);
        box(metal, zinc, x, y + 1.895, z, 0.413, 0.067, 0.41);
    }

    const sign = builder.graphic('ritm-gate', 186, 178, (ctx, w, h) => {
        ctx.fillStyle = '#ab3027';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fff9f3';
        ctx.textAlign = 'center';
        ctx.font = 'bold 28px Arial';
        ctx.fillText('МАШИНЫ', w * 0.5, 42);
        ctx.fillText('НЕ СТАВИТЬ', w * 0.5, 77, 164);
        ctx.fillRect(12, 101, 161, 67);
        ctx.fillStyle = '#333331';
        ctx.fillRect(46, 125, 94, 18);
        ctx.fillRect(65, 114, 49, 14);

        for (const x of [65, 124]) {
            ctx.beginPath();
            ctx.arc(x, 146, 11, 0, 2 * Math.PI);
            ctx.fill();
        }
    });

    const post = r + 1.169;
    box(metal, zinc, post, height + 2.084, v + 1.554, 0.065, 0.771, 0.062);
    builder.panel(sign, 0xff_ff_ff, post, height + 2.277, v + 1.707, 0.613, 0.607);
};

export const buildRitm = (builder, b) => {
    const {box, metal, matte, pose} = builder;
    const r = b.w * 0.5;
    const v = b.l * 0.5;
    const top = b.height;
    box(matte, limestone, 0, top * 0.5, 0, b.w - 0.084, top, b.l - 0.085);

    buildHippedRoof(builder, b.w, b.l, top, {
        hip: 2.749,
        lift: 1.497,
        tint: 0xb3_bc_c1,
        flues: 0,
        guards: false,
    });

    for (const s of signs) {
        pose(0, 0, s * v, s === 1 ? 0 : Math.PI, () => {
            const rear =
                s === -1
                    ? {
                          x: -officeRear,
                          y: builder.ground(officeRear, -v - 2.147) + 0.636,
                          paint: 0x60_66_6a,
                      }
                    : null;

            buildFront(builder, b.w, top, 15, rear, s);

            for (const x of [-r + 0.287, 0, r - 0.298]) {
                buildRainPipe(builder, x, top + 0.061, 0.218);
            }

            if (s === 1) {
                addAddressPlate(builder, b.street, b.number, -r + 2.118, 4.231, 0.147);
                buildCondenser(builder, 12.293, 4.939, 0.05);
                buildCondenser(builder, 24.073, 5.917, 0.052);
                box(metal, charcoal, r - 2.343, 3.854, 0.136, 4.771, 0.042, 0.053);
            }
        });

        const z = s === 1 ? officeSide : officeDoor;
        const y = builder.ground(s * (r + 2.158), z) + 0.636;

        pose(s * r, 0, 0, -s * Math.PI * 0.5, () => {
            buildFront(builder, b.l, top, 4, {x: -s * z, y, paint: s === 1 ? blue : 0x84_93_57}, s);

            if (s === 1) {
                buildCondenser(builder, -6.873, 3.465, 0.07);
                box(metal, charcoal, -5.631, 3.854, 0.139, 6.664, 0.042, 0.054);
            }
        });

        for (let i = 0; i < 5; i++) {
            const x = -25.627 + i * 12.448 + s * 1.118;
            const vent = top + 1.584;
            box(matte, zinc, x, vent, s * 2.319, 0.629, 1.06, 0.793);
            box(metal, 0x69_6b_66, x, vent + 0.456, s * 2.319, 0.806, 0.133, 0.924);
        }
    }

    buildGate(builder, r, v);
};
