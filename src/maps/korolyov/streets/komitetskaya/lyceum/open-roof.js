import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {random} from '../../../../../core/planar.js';

const iron = 0x5c_45_39;
const stone = 0xb3_af_ab;
const beam = 0xa7_93_7f;
const brick = 0x91_51_41;
const base = 0x57_57_58;
const {PI} = Math;
const tint = k => `rgb(${k},${k + 1},${k + 4})`;
const point = (x, h, left) => [x, h, 0.011, (x - left) * 0.25, h * 0.125];

// серый сколотый камень, ряды продолжаются под проёмами и над ними
const limestone = builder =>
    builder.graphic('komitetskaya-stone', 512, 512, ctx => {
        const pick = random(835_116);

        ctx.fillStyle = '#696767';
        ctx.fillRect(0, 0, 512, 512);

        for (let i = 0; i < 32; i++) {
            for (let x = -Math.floor(pick() * 49); x < 512;) {
                const w = Math.floor(24 + pick() * 47);
                const y = i * 16;
                const tone = Math.floor(167 + pick() * 46);
                ctx.fillStyle = tint(tone);
                ctx.fillRect(x, y, w - 1, 15);
                ctx.fillStyle = tint(tone + 21);
                ctx.fillRect(x, y, w - 1, 2);

                for (let j = 0; j < 21; j++) {
                    const v = x + pick() * (w - 5);
                    const h = y + pick() * 14;

                    ctx.fillStyle = tint(Math.floor(tone + pick() * 87 - 56));
                    ctx.beginPath();
                    ctx.moveTo(v, h);
                    ctx.lineTo(v + pick() * 10, h - 1);
                    ctx.lineTo(v + pick() * 4, h + pick() * 7);
                    ctx.fill();
                }

                x += w;
            }
        }
    });

const buildGrille = (builder, x, w) => {
    const {box, metal, rod, level} = builder;
    const r = w * 0.5;

    for (const s of [-1, 1]) {
        box(metal, iron, x + s * r, 2.218, -0.093, 0.055, 2.193, 0.067);
        box(metal, iron, x, 2.218 + s * 1.092, -0.093, w, 0.042, 0.049);
    }

    level(134);

    for (const s of [-1, 1]) {
        rod(metal, iron, [x - s * r, 1.145, -0.101], [x + s * r, 3.291, -0.101], 0.024);
    }

    level(76);
    const strands = Math.round(w / 0.166);

    for (let i = 1; i < strands; i++) {
        box(metal, iron, x - r + (i * w) / strands, 2.218, -0.092, 0.012, 2.168, 0.012);
    }

    for (let i = 1; i < 14; i++) {
        box(metal, iron, x, 1.128 + i * 0.156, -0.076, w, 0.012, 0.012);
    }

    level();
};

const createStonework = builder => {
    const {box, matte, skin} = builder;
    const tile = limestone(builder);

    return (a, b, y, top) => {
        if (b - a < 0.014) {
            return;
        }

        box(matte, stone, (a + b) * 0.5, (y + top) * 0.5, -0.177, b - a, top - y, 0.354);

        for (let i = Math.floor(a / 4); i < Math.ceil(b / 4); i++) {
            const start = i * 4;

            const left = Math.max(a, start),
                right = Math.min(b, start + 4);

            skin(tile, 0xf5_f4_f2, [
                [point(left, y, start), point(right, y, start)],
                [point(left, top, start), point(right, top, start)],
            ]);
        }
    };
};

const buildFace = (builder, w, openings, raised = false) => {
    const {box, matte} = builder;
    const piece = createStonework(builder);
    const u = w * 0.5;
    box(matte, base, 0, 0.074, -0.197, w, 0.908, 0.427);

    buildElevation(builder, {
        w,
        base: -0.118,
        h: 0.681,
        z: 0.031,
        width: 0,
        tile: wallFinish.silicate,
        color: base,
    });

    piece(-u, u, 0.519, 1.128);
    let at = -u;

    for (const [x, width] of openings) {
        piece(at, x - width * 0.5, 1.126, 3.311);
        at = x + width * 0.5;
        buildGrille(builder, x, width);
    }

    piece(at, u, 1.126, 3.311);
    piece(-u, u, 3.309, 4.282);
    box(matte, brick, 0, 4.48, -0.193, w, 0.411, 0.328);

    buildElevation(builder, {
        w,
        base: 4.279,
        h: 0.409,
        z: -0.015,
        width: 0,
        tile: wallFinish.brick,
        color: brick,
    });

    if (raised) {
        piece(-u, u, 4.274, 5.028);
        piece(-u, u, 6.879, 7.287);

        for (const [x, b] of [
            [-u, -4.73],
            [-3.096, -1.876],
            [0.337, 1.741],
            [3.933, u],
        ]) {
            piece(x, b, 5.024, 6.883);
        }

        box(builder.metal, base, 0, 7.313, -0.341, w + 0.21, 0.097, 0.893);
    }
};

const buildTrusses = ({box, metal, matte, rod, level}, u, v) => {
    const beams = [
        [-v - 0.331, 4.563],
        [-4.578, 6.319],
        [-2.609, 7.461],
        [0, 7.652],
        [2.609, 7.461],
        [4.578, 6.319],
        [v + 0.331, 4.563],
    ];

    for (const [z, y] of beams) {
        const cut = Math.abs(z) > v ? 3.753 : 0.586;
        box(matte, beam, cut * 0.5, y + 0.014, z, u * 2 + 0.327 - cut, 0.139, 0.166);
    }

    const step = (u * 2 - 0.677) / 15;

    for (let i = 0; i < 16; i++) {
        const x = -u + 0.371 + i * step;
        box(matte, beam, x, 4.746, 0, 0.141, 0.182, v * 2 + (i < 3 ? -0.464 : 0.611));

        const inset = i < 3 ? 1 : 0;

        for (let j = 1 + inset; j < beams.length - inset; j++) {
            const [z, y] = beams[j - 1],
                [b, h] = beams[j];

            box(
                matte,
                beam,
                x,
                (h + y) * 0.5,
                (b + z) * 0.5,
                0.133,
                0.154,
                Math.hypot(b - z, h - y) + 0.065,
                0,
                Math.atan2(y - h, b - z),
            );
        }

        level(217);

        for (const s of [-1, 1]) {
            rod(metal, iron, [x, 4.739, s * 5.13], [x, 6.253, s * 4.596], 0.067);
            rod(metal, beam, [x, 4.77, s * 3.801], [x, 7.41, s * 2.613], 0.081);
            rod(metal, beam, [x, 4.763, s * 2.601], [x, 6.3, s * 4.568], 0.092);

            if (i > 2) {
                box(metal, iron, x, 4.425, s * (v + 0.146), 0.078, 0.476, 0.119, 0, -0.37 * s);
            }

            box(metal, iron, x, 7.532, s * 2.624, 0.216, 0.247, 0.143);
        }

        level();
    }

    level(169);

    for (let i = 0; i < 16; i++) {
        const x = -u + 0.371 + i * step;
        const top = [x, 8.086, 0];
        rod(metal, iron, [x, 7.636, 0], top, 0.051);

        for (const s of [-1, 1]) {
            rod(metal, iron, [x, 7.492, s * 2.612], top, 0.046);
        }

        if (i > 0) {
            rod(metal, iron, [x - step, 8.086, 0], top, 0.045);
        }
    }

    level();
};

const buildSideOpening = (builder, s) => {
    const piece = createStonework(builder);
    const part = (x1, x2, y, h) => piece(s === 1 ? x1 : -x2, s === 1 ? x2 : -x1, y, h);
    part(-1.37, 1.396, 4.27, 5.248);
    part(-1.37, -0.79, 5.246, 6.884);
    part(0.546, 1.396, 5.246, 6.884);
    part(-1.37, 1.396, 6.882, 7.287);

    // скругление кладки повторяет дугу первой фермы
    for (let i = 0; i < 12; i++) {
        const right = 1.396 + 1.013 * Math.sqrt(1 - ((i + 0.5) / 12) ** 2);
        part(1.396, right, 4.284 + i * 0.25, 4.534 + i * 0.25);
    }

    builder.box(builder.metal, base, 0, 7.313, -0.341, 2.978, 0.098, 0.813);
};

export const buildOpenRoof = (builder, {w, l}) => {
    const {box, pose, matte, metal, level, rod} = builder;

    const u = w * 0.5,
        v = l * 0.5;

    box(matte, base, 0, -0.078, 0, w, 0.416, l);
    box(matte, 0x68_61_5c, 0, 4.229, -0.773, w, 0.169, l - 1.942);

    pose(0, 0, v, 0, () =>
        buildFace(builder, w, [
            [-8.248, 1.357],
            [-5.117, 2.393],
            [-2.015, 2.415],
            [1.048, 2.423],
            [5.344, 2.247],
            [7.923, 2.182],
        ]),
    );

    pose(-u, 0, 0, PI * 0.5, () =>
        buildFace(
            builder,
            l,
            [
                [-3.47, 1.322],
                [0.395, 1.905],
            ],
            true,
        ),
    );

    pose(u, 0, 0, -PI * 0.5, () =>
        buildFace(builder, l, [
            [-2.54, 1.728],
            [2.61, 1.52],
        ]),
    );

    pose(0, 0, -v, PI, () =>
        buildFace(builder, w, [
            [-6.373, 1.714],
            [-0.765, 2.113],
            [4.46, 2.281],
        ]),
    );

    buildTrusses(builder, u, v);
    level(222);

    // выступающий торец над малым окном
    for (const s of [-1, 1]) {
        pose(-u + 1.371, 0, s * v, s < 0 ? PI : 0, () => buildSideOpening(builder, s));
    }

    // ступени и стойки видны сквозь решётки, дверей и остекления нет
    for (let i = 0; i < 19; i++) {
        box(matte, 0x85_7e_72, 6.527, 0.247 + i * 0.211, 4.451 - i * 0.265, 1.193, 0.122, 0.277);
    }

    for (const x of [-6.512, -1.771, 3.841, 7.411]) {
        box(metal, iron, x, 2.181, -2.196, 0.139, 4.291, 0.159);
        box(matte, 0x71_6b_67, x, 2.185, 3.621, 0.231, 4.247, 0.263);
        rod(metal, iron, [x, 0.331, -2.196], [x, 4.193, 3.609], 0.062);
    }

    level();
};
