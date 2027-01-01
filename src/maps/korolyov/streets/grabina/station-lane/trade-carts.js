import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';

import {iceCreamStand, mobileShop, laneBarrier, platformStores} from './frame-plan.js';

const {PI} = Math;
const silver = 0xbc_bf_be;
const white = 0xee_ee_ea;
const grey = 0x5d_5d_5b;
const red = 0x98_30_27;
const iron = 0x4a_40_39;

const scoop = (ctx, x, y, scale, color, ice) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    if (ice) {
        ctx.fillStyle = '#ffcb74';
        ctx.fillRect(-6, 13, 12, 64);
        ctx.beginPath();
        ctx.roundRect(-28, -48, 56, 95, 24);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.fillStyle = '#ffffff91';
        ctx.fillRect(-22, -29, 4, 43);
    } else {
        ctx.fillStyle = '#e6933a';
        ctx.beginPath();
        ctx.moveTo(-33, 0);
        ctx.lineTo(1, 78);
        ctx.lineTo(31, 0);
        ctx.fill();

        for (const [u, v, r] of [
            [-13, -15, 24],
            [14, -14, 19],
            [3, -34, 19],
            [-6, -45, 10],
        ]) {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(u, v, r, 0, PI * 2);
            ctx.fill();
        }

        ctx.strokeStyle = '#8c451e';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-23, -24);
        ctx.quadraticCurveTo(10, 12, 22, -31);
        ctx.stroke();
    }

    ctx.restore();
};

const paintStand = (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, w, h);
    sky.addColorStop(0, '#2eaede');
    sky.addColorStop(0.64, '#b3e4eb');
    sky.addColorStop(1, '#398cbd');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    for (const [i, color] of ['#ee4242', '#f8c150', '#fcdd39', '#52b552', '#4164cb'].entries()) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 24;
        ctx.beginPath();
        ctx.arc(562, 526, 606 - 23 * i, PI, 1.5 * PI);
        ctx.stroke();
    }

    scoop(ctx, 126, 356, 2.079, '#e43529', true);
    scoop(ctx, 119, 262, 2.131, '#77c422', true);
    scoop(ctx, 269, 382, 2.419, '#fff6dd', false);
};

const paintMenu = (ctx, w, h) => {
    ctx.fillStyle = '#267db3';
    ctx.fillRect(0, 0, w, h);
    const colors = ['#ffe2ae', '#ef4d23', '#f9f8d3', '#cb9779', '#f4accc', '#95bc32'];

    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 5; j++) {
            const x = 42 + i * 86,
                y = j * 89 + 37;

            scoop(ctx, x, y, 0.445, colors[(i + 2 * j) % 6], (i + j) % 3 === 1);
            ctx.fillStyle = '#f6d565';
            ctx.fillRect(x - 23, y + 35, 46, 8);
        }
    }

    ctx.fillStyle = '#345665';
    ctx.fillRect(284, 0, 234, 446);

    for (let j = 0; j < 4; j++) {
        for (let i = 0; i < 8; i++) {
            const x = 296 + i * 28;
            const y = 29 + j * 106;
            ctx.fillStyle = ['#d3d9bb', '#6b968b', '#d4b264', '#9cb8c0'][(j + i) % 4];
            ctx.fillRect(x + 6, y - 9, 9, 16);
            ctx.beginPath();
            ctx.roundRect(x, y, 21, 65, 6);
            ctx.fill();
            ctx.fillStyle = ['#4788b9', '#d4804c', '#c7483e'][j % 3];
            ctx.fillRect(x, y + 21, 21, 24);
            ctx.fillStyle = '#fffcde94';
            ctx.fillRect(x + 4, y + 2, 3, 44);
        }

        ctx.fillStyle = '#cbced2';
        ctx.fillRect(284, 98 + j * 106, 234, 10);
    }

    const glare = ctx.createLinearGradient(10, 33, 212, 433);
    glare.addColorStop(0, '#1c476a48');
    glare.addColorStop(0.35, '#c7e4f13e');
    glare.addColorStop(0.43, '#c7e4f144');
    glare.addColorStop(0.46, '#4697ac19');
    glare.addColorStop(1, '#203d66a6');
    ctx.fillStyle = glare;
    ctx.fillRect(0, 0, w, 445);
    ctx.fillStyle = '#fffbec';
    ctx.fillRect(0, 445, w, 9);

    for (let i = 0; i < 6; i++) {
        scoop(ctx, 42 + i * 86, 516, 0.81, colors[i], i % 2 === 1);
    }
};

const buildIceCreamStand = builder => {
    const {box, metal, matte, graphic, panel, pose} = builder;
    const {w, l, h} = iceCreamStand;

    const header = graphic('grabina-slavitsa', 704, 176, (ctx, width, height) => {
        ctx.fillStyle = '#eeeae5';
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = '#1975af';
        ctx.fillRect(0, 0, width, 99);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fff5dc';
        ctx.font = 'italic 93px Georgia';
        ctx.fillText('славица', 352, 73);
        ctx.fillStyle = '#1f3a79';
        ctx.font = 'bold 54px Georgia';
        ctx.fillText('МОРОЖЕНОЕ', 352, 159);
    });

    const ad = graphic('grabina-ice', 400, 602, paintStand);
    const menu = graphic('grabina-menu', 516, 599, paintMenu);
    const z = l / 2;
    const strip = w - 0.608;
    box(matte, grey, 0, h / 2 - 0.067, 0, w - 0.047, h + 0.067, l - 0.061);
    box(metal, silver, 0, h - 0.267, 0, w, 0.534, l);

    for (const s of [-1, 1]) {
        for (const v of [-1, 1]) {
            for (let i = 0; i < 5; i++) {
                box(
                    metal,
                    silver,
                    s * (w / 2 - 0.161),
                    0.273 + 0.548 * i,
                    v * (z - 0.148),
                    0.326,
                    0.535,
                    0.308,
                );
            }
        }

        box(metal, white, s * (w / 2 - 0.094), 1.103, 0, 0.123, 2.179, l - 0.433);
    }

    panel(header, 0xff_ff_ff, 0, h - 0.29, z + 0.018, strip, 0.567);
    panel(header, 0xff_ff_ff, -w / 2 - 0.011, h - 0.29, 0, l - 0.412, 0.56, PI / 2);
    panel(ad, 0xff_ff_ff, -w / 2 - 0.01, 1.097, 0, l - 0.374, 2.119, PI / 2);
    builder.level(168);
    panel(menu, 0xff_ff_ff, 0, 1.096, z + 0.012, strip, 2.164);

    for (const x of [-strip / 2, -0.202, 0.202, strip / 2]) {
        box(metal, white, x, 1.351, z + 0.028, 0.048, 1.631, 0.048);
    }

    for (const y of [0.519, 2.151]) {
        box(metal, silver, 0, y, z + 0.028, strip + 0.017, 0.063, 0.051);
    }

    box(matte, 0x22_31_38, 0, 1.282, z + 0.037, 0.373, 0.399, 0.019);

    for (const y of [1.052, 1.495]) {
        box(metal, white, 0, y, z + 0.045, 0.432, 0.042, 0.058);
    }

    box(metal, silver, 0, 1.044, z + 0.092, 0.452, 0.025, 0.167);
    pose(0, 0, -z, PI, () => buildShutter(builder, 0, 0.007, 0.836, 0.084, 1.922, silver));
    builder.level();
};

const paintVan = (ctx, w, h) => {
    ctx.fillStyle = '#ede8e0';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#6b4634';
    ctx.fillRect(0, 0, w, 84);

    for (let x = 0; x < w; x += 14) {
        ctx.fillStyle = '#956445';
        ctx.fillRect(x, 0, 2, 84);
    }

    ctx.fillStyle = '#fff6e2';
    ctx.font = 'italic 900 52px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('МОБИЛЬНАЯ ЛАВКА', w / 2, 61, w - 39);
    ctx.fillStyle = '#9f3f21';
    ctx.font = 'bold 31px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('ЗДЕСЬ ВСЁ', 33, 171);
    ctx.fillText('САМОЕ ВКУСНОЕ', 33, 207, w / 2 - 42);
    ctx.fillText('И СВЕЖЕЕ', 33, 243);
    ctx.fillStyle = '#d16433';
    ctx.beginPath();
    ctx.arc(208, 491, 177, PI, 2 * PI);
    ctx.fill();
    ctx.fillStyle = '#e89636';
    ctx.fillRect(0, h - 82, w, 66);

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            ctx.save();
            ctx.translate(499 + 97 * i, 163 + 96 * j);
            ctx.rotate(i * 0.52 + j * 0.727);
            ctx.shadowColor = '#43291355';
            ctx.shadowBlur = 6;
            ctx.shadowOffsetY = 3;
            const variety = (i + 2 * j) % 3;

            if (variety === 0) {
                ctx.fillStyle = '#873625';
                ctx.beginPath();
                ctx.arc(0, 0, 34, 0, 2 * PI);
                ctx.fill();
                ctx.fillStyle = '#edd2b5';

                for (let k = 0; k < 37; k++) {
                    ctx.beginPath();

                    ctx.arc(
                        Math.sin(k * 1.345) * 26,
                        Math.cos(k * 3.431) * 18,
                        1.5 + ((0.62 * k) % 2),
                        0,
                        2 * PI,
                    );

                    ctx.fill();
                }
            } else if (variety === 1) {
                ctx.strokeStyle = '#b05a31';
                ctx.lineCap = 'round';
                ctx.lineWidth = 22;
                ctx.beginPath();
                ctx.arc(0, 0, 26, 0.158, 1.82 * PI);
                ctx.stroke();
                ctx.strokeStyle = '#f8b67e';
                ctx.lineWidth = 3;
                ctx.stroke();
            } else {
                for (let k = 0; k < 4; k++) {
                    ctx.fillStyle = ['#8c3928', '#af6658', '#774229', '#a9452c'][(i + j + k) % 4];
                    ctx.beginPath();
                    ctx.roundRect(-29, -32 + 16 * k, 61, 14, 7);
                    ctx.fill();
                    ctx.fillStyle = '#efb295';
                    ctx.fillRect(-21, -29 + 16 * k, 42, 2);
                }
            }

            ctx.restore();
        }
    }
};

const buildTrailer = builder => {
    const {box, metal, drum, matte, pose, panel, graphic} = builder;
    const {w, l, h} = mobileShop;
    const ad = graphic('grabina-trailer', 768, 512, paintVan);
    const z = l / 2;
    const base = 0.426;
    const y = (base + h) * 0.5;
    box(metal, white, 0, y, 0, w, h - base, l);
    box(metal, grey, 0, 0.417, 0, w + 0.039, 0.112, l - 0.168);

    for (const v of [-1, 1]) {
        box(metal, silver, (v * w) / 2, y, 0, 0.062, h - base + 0.029, l + 0.047);
        box(metal, silver, 0, h, v * z, w + 0.082, 0.062, 0.084);
        box(metal, silver, 0, 0.719, v * z, w, 0.031, 0.063);
    }

    panel(ad, 0xff_ff_ff, 0, y, z + 0.018, w - 0.07, h - base - 0.049);
    panel(ad, 0xff_ff_ff, -w / 2 - 0.041, y, 0, l - 0.072, h - base - 0.04, PI * 0.5);
    builder.level(176);

    for (const s of [-1, 1]) {
        for (const x of [-0.367, 0.374]) {
            pose(
                x,
                0.271,
                s * (z - 0.115),
                0,
                () => {
                    drum(matte, 0x29_2b_2e, 0, 0, 0, 0.295, 0.234, 0.295, 16);
                    drum(metal, silver, 0, 0.137 * s, 0, 0.194, 0.064, 0.194, 16);
                    drum(metal, grey, 0, 0.175 * s, 0, 0.074, 0.044, 0.074, 10);

                    for (let i = 0; i < 6; i++) {
                        const t = (i * PI) / 3;

                        drum(
                            matte,
                            grey,
                            0.128 * Math.cos(t),
                            0.17 * s,
                            0.128 * Math.sin(t),
                            0.024,
                            0.018,
                            0.024,
                            7,
                        );
                    }
                },
                1,
                PI / 2,
            );
        }

        box(metal, white, 0, 0.607, s * z, 1.524, 0.077, 0.147);
        box(metal, red, -w / 2 - 0.062, 0.553, 0.711 * s, 0.09, 0.127, 0.213);
        box(metal, grey, 1.887, 0.217, 0.714 * s, 0.054, 0.504, 0.057);
        box(metal, silver, 1.887, 0.035, 0.714 * s, 0.177, 0.049, 0.173);
    }

    builder.level();
};

const buildBarrier = builder => {
    const {box, metal} = builder;
    const {w} = laneBarrier;
    box(metal, 0x93_55_49, 0, 0.458, 0, 0.397, 1.077, 0.396);
    box(metal, silver, 0, 1.013, 0, 0.411, 0.073, 0.413);
    box(metal, white, w * 0.5, 0.847, 0, w, 0.131, 0.08);
    box(metal, iron, 0.364, 0.854, 0, 0.628, 0.163, 0.102);

    for (let i = 0; i < 6; i++) {
        box(metal, red, 0.965 + i * 0.526, 0.849, 0, 0.312, 0.082, 0.087);
    }
};

const buildPlatformStore = (builder, {w, l, h}) => {
    const {box, metal} = builder;
    box(metal, iron, 0, h / 2 - 0.134, 0, w, h + 0.183, l);
    box(metal, 0x38_35_33, 0, h, 0, w + 0.138, 0.119, l + 0.152);
    builder.level(158);
    buildShutter(builder, 0, l / 2 + 0.037, w - 0.281, 0.056, h - 0.352, 0x5d_49_40, true);
    builder.level(158);

    for (const s of [-1, 1]) {
        for (let i = 0; i < 8; i++) {
            const x = s * (w / 2 + 0.017);
            box(metal, 0x55_46_3d, x, h / 2, -l / 2 + (l * i) / 7, 0.047, h, 0.058);
        }
    }

    builder.level();
};

export const registerFrameLane = (site, frame, station) => {
    const place = ({x, z, a}, render) => site(frame(...station.at(x, z), a), render, 332, 5);
    place(iceCreamStand, buildIceCreamStand);
    place(mobileShop, buildTrailer);
    place(laneBarrier, buildBarrier);

    for (const shed of platformStores) {
        place(shed, p => buildPlatformStore(p, shed));
    }
};
