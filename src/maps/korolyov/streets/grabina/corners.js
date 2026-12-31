import {
    addAddressPlate,
    buildCondenser,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation} from '../../../../city/architecture/apartments/walls.js';
import {buildArchedAwning} from '../../../../city/architecture/shopfronts/fittings.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';
import {
    GULETSKAYA_FLOOR_HEIGHT as floor,
    GULETSKAYA_SILL_HEIGHT as base,
} from '../../buildings/facades/guletskaya-facades.js';
import {
    buildBrickBase,
    buildCourtBalcony,
    buildDiamondGrille,
    stairHouseWindows as sash,
} from '../komitetskaya/brick-stair-house.js';

import {buildCornerRoof, buildRoundDormer} from './corner-roof.js';
import {grabinaCorners, residentialSign} from './corners-plan.js';
import {buildOptician, buildDubovoyPlaque} from './optician.js';
import {buildGrabinaBay, buildFlowerShelf} from './oriels.js';
import {buildWindowReveal} from './stair-fronts.js';

const cream = 0xf1_ea_da;
const brick = 0xc6_b4_91;
const buff = 0xb7_a6_87;
const grey = 0xb9_af_99;
const iron = 0x58_4f_4c;

const buildResidentialSign = builder => {
    const {metal, box} = builder;
    builder.level(235);
    builder.drum(metal, 0xa2_a3_a8, 0, 1.506, 0, 0.048, 3.126, 0.043, 8);
    box(metal, 0xbb_bd_ba, 0, 2.788, 0.065, 0.775, 1.063, 0.066);

    const image = builder.graphic('komsomolskaya-residential', 320, 448, (ctx, w, h) => {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#105dac';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#fff';
        ctx.fillRect(196, 7, 118, 211);

        const circle = (x, y, r) => {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, 2 * Math.PI);
            ctx.fill();
        };

        circle(86, 232, 18);
        circle(211, 297, 11);
        circle(154, 413, 12);
        circle(45, 180, 12);
        circle(143, 180, 12);
        ctx.fillRect(26, 113, 137, 62);

        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 12;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(31, 122);
        ctx.lineTo(51, 64);
        ctx.lineTo(139, 64);
        ctx.lineTo(155, 122);
        ctx.stroke();

        const lines = [
            [80, 262, 76, 335],
            [76, 326, 43, 411],
            [76, 326, 116, 410],
            [83, 268, 131, 309],
            [82, 264, 40, 306],
            [215, 322, 230, 365],
            [231, 361, 197, 404],
            [231, 361, 273, 405],
            [218, 331, 178, 341],
            [219, 331, 252, 304],
        ];

        for (const [k, [x, y, u, v]] of lines.entries()) {
            ctx.lineWidth = k < 3 ? 24 : 13;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(u, v);
            ctx.stroke();
        }

        ctx.fillStyle = '#105dac';

        for (const y of [26, 76, 126]) {
            for (const x of [214, 264]) {
                ctx.fillRect(x, y, 29, 33);
            }
        }

        ctx.fillRect(240, 175, 29, 48);
        circle(53, 141, 12);
        circle(135, 141, 12);
    });

    builder.panel(image, 0xff_ff_ff, 0, 2.788, 0.107, 0.756, 1.041);
    builder.level();
};

const drawWindows = (builder, x, color, seed, rows = 4, w = 2.131) => {
    buildElevation(builder, {
        ...sash,
        x,
        z: 0.038,
        w,
        color,
        seed,
        rows,
        base: base + (4 - rows) * floor,
    });
};

const buildFront = (builder, b, plan, side, w) => {
    const pale = b.id === 2535;
    const sign = pale ? -1 : 1;
    const bays = side ? plan.returns : plan.bays;

    const returns = pale ? [0x64_63_64, 0x83_4d_46, 0x85_93_9a] : [0, 0xc0_c4_c1, 0x89_60_44];
    const front = pale ? [0x9e_a9_ab, 0, 0, 0x75_74_71] : [0, 0x96_85_74, 0, 0];
    const closures = side ? returns : front;
    const shade = pale ? buff : brick;

    const column = (x, flowers) => {
        drawWindows(builder, x, shade, 1.35 + x * 0.167);
        buildWindowReveal(builder, x);

        if (Math.cos(x) > 0.34) {
            buildDiamondGrille(builder, x, base + 1.599);
        }

        for (let i = 1; i <= 3; i++) {
            const y = base + floor * i + 0.653;

            if (flowers) {
                buildFlowerShelf(builder, x, y, pale, i === 2 && x < 0 && Math.sin(x) > 0.239);
            } else {
                builder.box(builder.metal, 0xb7_aa_97, x, y, 0.151, 1.696, 0.06, 0.256);
            }

            if (pale) {
                builder.box(builder.plaster, cream, x, y + 1.936, 0.093, 1.979, 0.111, 0.129);
            }
        }
    };

    for (const [k, x] of bays.entries()) {
        const next = bays[k + 1];

        buildGrabinaBay(builder, x, {
            brick: shade,
            pale,
            enclosure: closures[k],
            seed: k * 0.667 + 0.248,
        });

        if (next !== undefined) {
            const cols = side ? 3 : 4;
            const start = x + 3.752;
            const end = next - 3.752;

            for (let i = 0; i < cols; i++) {
                column(start + ((end - start) * i) / (cols - 1), i > 0 && i < cols - 1);
            }
        }
    }

    if (side) {
        const normal = bays[pale ? 0 : 2];
        column(normal + sign * 3.661, false);
        buildCondenser(builder, 1.131 * sign + 4.561, base + floor * 2 + 1.406, 0.165);
        buildRainPipe(builder, -sign * (w * 0.5 - 0.093), b.height, 0.194);
        buildRainPipe(builder, sign * 2.502, b.height, 0.216);
        buildRoundDormer(builder, bays[pale ? 2 : 0], b.height);

        if (pale) {
            addAddressPlate(builder, 'улица Грабина', b.number, 17.861, 3.126, 0.193);
            const [x, z] = residentialSign;
            const y = builder.ground(-b.w * 0.5 - z, x);
            builder.pose(x, y, z, -Math.PI * 0.5, () => buildResidentialSign(builder));
        }

        return;
    }

    column(sign * 35.429, false);

    for (const u of [-25.591, -28.656, -31.782]) {
        column(sign * u, u !== -25.591);
    }

    for (const x of [-37.314, -19.187, -1.392, 16.414]) {
        buildRainPipe(builder, sign * x, b.height, 0.221);
    }

    buildCondenser(builder, sign * 24.405, base + floor * 3 + 0.973, 0.214);
    buildRoundDormer(builder, sign * 31.577, b.height);

    if (!pale) {
        addAddressPlate(builder, 'улица Грабина', b.number, -35.856, 3.126, 0.188);
        buildDubovoyPlaque(builder, -33.936);
    }
};

const buildDoor = (builder, x, y, index, pale) => {
    const {box, metal, plaster} = builder;
    const color = pale ? cream : 0xa3_9b_89;
    const red = pale ? 0x71_33_29 : 0x79_2a_20;

    builder.pose(x, y, 0.046, 0, () => {
        box(builder.concrete, 0x87_76_6a, 0, 0.001, 0.226, 2.185, 0.132, 0.604);
        box(plaster, color, 0, 1.373, 0.127, 2.389, 2.799, 0.231);
        box(builder.matte, iron, 0, 1.205, 0.228, 1.886, 2.463, 0.124);
        box(metal, red, 0, 1.207, 0.311, 1.783, 2.379, 0.116);
        box(metal, iron, -0.296, 1.172, 0.377, 0.026, 2.301, 0.03);
        box(metal, 0x9b_8c_83, -0.186, 1.146, 0.421, 0.074, 0.321, 0.089);
        box(metal, 0x8c_7b_74, -0.528, 1.289, 0.384, 0.185, 0.372, 0.054);

        for (const s of [-1, 1]) {
            box(plaster, color, s * 1.117, 1.246, 0.259, 0.235, 2.47, 0.124);
        }

        for (let i = 0; i < 3; i++) {
            box(
                plaster,
                color,
                0,
                2.617 + i * 0.124,
                0.166 + i * 0.053,
                2.416 + i * 0.152,
                0.127,
                0.286 + i * 0.117,
            );
        }

        if (pale && index === 3) {
            buildArchedAwning(builder, 0, 2.247, 2.615, 1.592, 0.532, 0x73_3d_36);
        } else {
            box(metal, 0x85_84_7d, 0, 2.499, 0.806, 2.538, 0.086, 1.184, 0, 0.204);
            box(metal, iron, 0, 2.387, 1.384, 2.579, 0.099, 0.057);
        }

        box(builder.lamp, 0xff_e8_bf, 0, 2.407, 0.449, 0.172, 0.145, 0.121);
        builder.level(94);

        const name = builder.graphic(`grabina-stair-${index}`, 384, 84, (ctx, w, h) => {
            ctx.fillStyle = '#21334b';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'center';
            ctx.font = 'bold 43px Arial';
            ctx.fillText(`ПОДЪЕЗД № ${index}`, 192, 57);
        });

        builder.panel(name, 0xff_ff_ff, 0, 2.87, 0.566, 0.813, 0.174);
        builder.level();
    });
};

const buildInner = (builder, w, plan, i, ground) => {
    const pale = plan.id === 2535;
    let left = -w * 0.5;
    const doors = plan.doors.filter(([edge]) => i === edge);

    if (doors.length === 0) {
        return;
    }

    const flat = right => {
        const pitch = right - left;
        const n = Math.floor(pitch / 2.881);

        for (let j = 0; j < n; j++) {
            const x = left + (pitch * (j + 0.5)) / n;
            const seed = 1.336 * x + 0.411 * i;
            drawWindows(builder, x, grey, seed);

            if (pale) {
                buildWindowReveal(builder, x);
            }

            if (j % 2 === 0 && pitch > 5.906) {
                for (let row = 1; row <= 3; row++) {
                    const enclosure = Math.cos(seed + row) > 0.691 ? 3 : 1;
                    const type = Math.sin(x * 5 + row * 2.06) > 0.4 ? 0 : enclosure;
                    buildCourtBalcony(builder, x, type, 0.326 * row + 0.229 * j, 0, row);
                }
            }
        }
    };

    for (const door of doors) {
        const x = door[1];
        const index = plan.doors.indexOf(door) + 1;
        flat(x - 1.566);
        left = x + 1.566;
        drawWindows(builder, x, grey, x * 0.175, 3);
        buildDoor(builder, x, ground, index, pale);

        if (w > 12) {
            buildRainPipe(builder, x - 1.372, 14.34, 0.313);
        }
    }

    flat(w * 0.5);
};

const buildCorner = (builder, b, plan) => {
    const pale = b.id === 2535;

    tracedWalls(
        builder,
        b,
        b.height,
        grey,
        (i, w, y) => {
            const street = i === plan.front || i === plan.side || i === plan.end;
            const facade = pale ? buff : brick;
            const color = street ? facade : grey;
            buildBrickBase(builder, w, street, pale && !street);
            buildElevation(builder, {...sash, z: 0.023, w, width: 0, height: 0, color});

            if (i === plan.front || i === plan.side) {
                buildFront(builder, b, plan, i === plan.side, w);
            } else if (i === plan.end) {
                const x = pale ? -4.146 : 3.596;
                drawWindows(builder, x, color, 0.51, pale ? 4 : 3);

                for (let j = 1; j <= 3; j++) {
                    buildFlowerShelf(builder, x, base + floor * j + 0.651, pale, false);
                }

                if (pale) {
                    buildWindowReveal(builder, x);
                } else {
                    buildOptician(builder, y);
                }
            } else {
                buildInner(builder, w, plan, i, y);

                for (const [wall, u] of plan.hatches) {
                    if (wall === i) {
                        builder.box(
                            builder.metal,
                            0x6e_3d_34,
                            u,
                            y + 0.325,
                            0.506,
                            1.342,
                            0.115,
                            1.089,
                            0,
                            0.49,
                        );
                    }
                }
            }
        },
        0x94_7b_65,
    );

    buildCornerRoof(builder, b);
};

export const registerGrabinaCorners = block => {
    for (const plan of grabinaCorners) {
        block(plan.id, (builder, b) => buildCorner(builder, b, plan));
    }
};
