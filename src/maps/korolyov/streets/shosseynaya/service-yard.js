import {buildCarWash} from './car-wash.js';
import {registerCornerHouses} from './corner-houses.js';
import {buildParcelShop} from './parcel-shop.js';
import {brickPiers, safetyRail, townBoard} from './service-yard-plan.js';
import {buildToolShop} from './tool-shop.js';
import {buildYardGates} from './yard-gates.js';

const red = 0xb9_2c_37;
const steel = 0x98_a1_a1;
const dark = 0x40_42_41;

const sign = (builder, leaving) => {
    const face = builder.graphic(
        leaving ? 'korolyov-exit' : 'korolyov-entry',
        642,
        304,
        (ctx, w, h) => {
            ctx.fillStyle = '#eeeeeb';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#313237';
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.roundRect(11, 10, w - 22, h - 20, 21);
            ctx.stroke();
            ctx.textAlign = 'center';
            ctx.fillStyle = '#22252b';
            ctx.font = '68px Arial';
            ctx.fillText('Н А У К О Г Р А Д', w / 2, 115, 571);
            ctx.fillText('К О Р О Л Е В', w / 2, 241, 507);

            if (leaving) {
                ctx.beginPath();
                ctx.strokeStyle = '#b7292b';
                ctx.lineWidth = 22;
                ctx.moveTo(50, h - 5);
                ctx.lineTo(w - 50, 5);
                ctx.stroke();
            }
        },
    );

    builder.panel(face, 0xff_ff_ff, 0, 2.52, 0.092, 2.664, 1.256);
};

const townLimit = builder => {
    const [x, z] = townBoard;

    builder.pose(x, builder.ground(x, z), z, -Math.PI / 2 - 0.058, () => {
        for (const s of [-1, 1]) {
            builder.box(builder.metal, steel, s * 0.824, 1.417, 0, 0.096, 3.588, 0.09);
            builder.pose(0, 0, 0, s > 0 ? 0 : Math.PI, () => sign(builder, s > 0));
        }

        builder.box(builder.metal, dark, 0, 2.517, 0, 2.681, 1.276, 0.137);
    });
};

const checkeredPylons = builder => {
    const {box, metal} = builder;

    const checks = builder.graphic('service-pennant', 104, 608, (ctx, w, h) => {
        ctx.fillStyle = '#bc2631';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fff9ef';
        ctx.fillRect(0, 0, w, 135);

        for (let i = 0; i < 8; i++) {
            for (let j = 0; j < 36; j++) {
                if ((i + j) % 2 === 0) {
                    ctx.fillRect(i * 13, 135 + j * 13, 13, 13);
                }
            }
        }

        ctx.fillStyle = '#b62b37';
        ctx.beginPath();
        ctx.arc(52, 64, 39, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(24, 56, 56, 22);
        ctx.fillRect(34, 45, 36, 22);
    });

    for (let i = 0; i < 6; i++) {
        const x = -2.726 + 3.517 * i;
        const z = 13.447 - 0.012 * x;

        builder.pose(x, builder.ground(x, z), z, -0.318, () => {
            box(metal, red, 0, 0.92, 0, 0.093, 2.055, 0.092);
            box(metal, red, 0, 2.302, 0, 0.354, 2.569, 0.166);

            for (const a of [0, Math.PI]) {
                builder.pose(0, 0, 0, a, () =>
                    builder.panel(checks, 0xff_ff_ff, 0, 2.302, 0.092, 0.326, 2.536),
                );
            }
        });
    }
};

const guardRail = builder => {
    const [[x, z], [u, v]] = safetyRail;
    const {metal, box} = builder;
    const begin = builder.ground(x, z);
    const end = builder.ground(u, v);
    const w = Math.hypot(u - x, v - z);

    builder.pose(
        (x + u) / 2,
        (begin + end) / 2,
        (z + v) / 2,
        Math.atan2(v - z, u - x),
        () => {
            box(metal, steel, 0, 0.637, 0, w, 0.199, 0.094);

            for (const s of [-1, 1]) {
                box(metal, 0xb7_be_bd, 0, 0.639 + s * 0.112, 0.048, w, 0.074, 0.107);
            }

            for (let i = 0; i <= 7; i++) {
                box(metal, 0x71_7b_7d, w * (i / 7 - 0.5), 0.173, -0.062, 0.116, 1.179, 0.11);
            }
        },
        1,
        0,
        Math.atan2(end - begin, w),
    );
};

const wave = t => 2.163 + Math.abs(Math.sin(t * 2 * Math.PI)) * 0.229;

const timberFence = builder => {
    const {metal, matte, skin, box} = builder;

    for (let j = 1; j < brickPiers.length; j++) {
        const [x, z] = brickPiers[j - 1];
        const [u, v] = brickPiers[j];
        const length = Math.hypot(u - x, v - z);
        const count = Math.ceil(length / 4.44);
        const w = length / count;

        for (let i = 0; i < count; i++) {
            const cx = x + ((u - x) * (i + 0.5)) / count;
            const cz = z + ((v - z) * (i + 0.5)) / count;

            builder.pose(cx, builder.ground(cx, cz), cz, Math.atan2(v - z, u - x), () => {
                skin(
                    matte,
                    0x70_43_35,
                    [-0.268, 1].map(y =>
                        Array.from({length: 17}, (_, k) => {
                            const t = k / 16;
                            return [w * (t - 0.5), y < 0 ? y : wave(t), 0];
                        }),
                    ),
                    true,
                );

                for (const s of [-1, 1]) {
                    box(matte, 0xd7_96_51, (w / 2) * s, 1.021, 0, 0.352, 2.493, 0.358);
                    box(metal, 0x92_55_41, (w / 2) * s, 2.291, 0, 0.424, 0.092, 0.426);
                }

                builder.level(118);

                for (let k = 0; k < 24; k++) {
                    const t = k / 24;
                    const h = wave(t);
                    box(matte, 0x5d_3d_35, w * (t - 0.5), h / 2, 0, 0.022, h, 0.069);
                }

                builder.level();
            });
        }
    }
};

export const registerServiceYard = block => {
    block(
        7411,
        builder => {
            buildCarWash(builder);
            buildToolShop(builder);
            guardRail(builder);
            checkeredPylons(builder);
            townLimit(builder);
            timberFence(builder);
            buildYardGates(builder);
        },
        0,
        926,
    );

    block(7283, buildParcelShop, -Math.PI / 2, 867);
    registerCornerHouses(block);
};
