import {streetPart} from '../furniture/fixture-parts.js';

// roadside signs share a texture, including the galvanised backs
const ink = '#1c2028';
const blue = '#0e459c';
const white = '#eff5fa';
const red = '#bf2421';
const gold = '#ffd124';
const atlasRows = 9;

const paintChildren = (ctx, tone) => {
    ctx.fillStyle = tone;
    ctx.strokeStyle = tone;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const stroke = (width, ...points) => {
        ctx.beginPath();
        ctx.lineWidth = width;

        for (const [x, y] of points) {
            ctx.lineTo(x, y);
        }

        ctx.stroke();
    };

    for (const [dx, dy, k] of [
        [23, -15, 1],
        [-32, 27, 0.704],
    ]) {
        ctx.save();
        ctx.translate(dx, dy);
        ctx.scale(k, k);
        ctx.beginPath();
        ctx.arc(-22, 0, 13, 0, 2 * Math.PI);
        ctx.fill();
        stroke(19, [-11, 14], [7, 42]);
        stroke(10, [-10, 16], [-26, 37], [-44, 34]);
        stroke(11, [-5, 18], [15, 11], [24, 27]);
        stroke(13, [7, 43], [11, 61], [39, 60]);
        stroke(13, [8, 40], [-17, 52], [-31, 78]);
        ctx.restore();
    }
};

export const buildSchoolMark = builder => {
    const image = builder.graphic(
        'school-warning-mark',
        256,
        256,
        ctx => {
            const tone = '#dddcd5';
            ctx.translate(128, 128);
            ctx.lineJoin = 'round';
            ctx.lineWidth = 12;
            ctx.strokeStyle = tone;
            ctx.beginPath();
            ctx.moveTo(-115, 99);
            ctx.lineTo(0, -114);
            ctx.lineTo(115, 99);
            ctx.closePath();
            ctx.stroke();
            paintChildren(ctx, tone);
        },
        true,
    );

    builder.panel(image, 0xbc_bb_b4, 0, 0.052, 0, 1.874, 2.426, 0, -Math.PI * 0.5);
};

const plates = ctx => {
    const tile = id => {
        ctx.setTransform(1, 0, 0, 1, (id % 5) * 256 + 128, Math.floor(id * 0.2) * 256 + 128);
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.textAlign = 'center';
    };

    const round = (x, y, r, col) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    };

    const slab = (w, h, r, color) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(-w * 0.5, -h * 0.5, w, h, r);
        ctx.fill();
    };

    const line = (color, t, ...points) => {
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = t;
        ctx.beginPath();

        for (const [x, y] of points) {
            ctx.lineTo(x, y);
        }

        if (t) {
            ctx.stroke();
        } else {
            ctx.fill();
        }
    };

    const disc = (id, base = gold) => {
        tile(id);
        round(0, 0, 122, white);
        round(0, 0, 119, red);
        round(0, 0, 96, base);
    };

    // 3.24, 3.15 and a left merge
    disc(0);
    ctx.font = '700 146px Arial';
    ctx.fillStyle = ink;
    ctx.fillText('40', 0, 50, 157);
    disc(1);
    ctx.fillStyle = ink;
    ctx.fillRect(-18, -68, 77, 43);
    line(ink, 0, [-24, -58], [-46, -58], [-63, -32], [-63, -19], [-24, -19]);
    line(gold, 0, [-50, -52], [-56, -35], [-34, -35], [-34, -52]);
    line(ink, 5, [-59, -20], [57, -20]);

    for (const x of [-45, 19, 44]) {
        round(x, -17, 9, ink);
    }

    ctx.font = 'bold 54px Arial';
    ctx.fillText('16,5', 0, 40, 107);
    ctx.font = 'bold 35px Arial';
    ctx.fillText('м', 0, 68);

    for (const i of [-1, 1]) {
        line(ink, 0, [i * 81, 21], [i * 59, 12], [i * 59, 30]);
    }

    tile(2);
    slab(243, 243, 16, white);
    slab(232, 232, 13, blue);
    line(white, 23, [-59, 94], [-59, -55]);
    line(white, 0, [-93, -31], [-59, -98], [-25, -31]);
    line(white, 21, [57, 95], [57, 8], [50, -11], [13, -49]);
    line(white, 0, [-5, -79], [65, -65], [8, -13]);

    for (const y of [42, 80]) {
        line(white, 6, [0, y], [0, y + 19]);
    }

    const triangle = (id, base = gold, inverted = false) => {
        tile(id);

        if (inverted) {
            ctx.scale(1, -1);
        }

        for (const [s, k, col] of [
            [1, 15, white],
            [0.98, 12, red],
            [0.74, 9, base],
        ]) {
            const xy = [
                [0, -113 * s],
                [-113 * s, 91 * s],
                [113 * s, 91 * s],
                [0, -113 * s],
            ];

            line(col, 0, ...xy);
            line(col, k, ...xy);
        }
    };

    triangle(3);
    line(ink, 12, [-25, 46], [-25, 19], [-10, -12], [-10, -39]);
    line(ink, 12, [25, 46], [25, 19], [10, -12], [10, -39]);
    triangle(4);
    round(8, -30, 11, ink);
    line(ink, 17, [0, -17], [-17, 18]);
    line(ink, 11, [-17, 13], [-31, 27], [-40, 51]);
    line(ink, 11, [-15, 15], [-7, 25], [-3, 51]);
    line(ink, 9, [-7, -9], [16, 8], [21, 23]);
    line(ink, 9, [1, -15], [-22, -11], [-28, -1]);
    line(ink, 4, [-42, -6], [43, 36]);
    line(ink, 0, [13, 53], [42, 29], [55, 38], [69, 53]);
    triangle(5);
    line(ink, 23, [0, -40], [0, 45]);

    for (const [y, color] of [
        [-33, '#f3290e'],
        [2, gold],
        [37, '#008244'],
    ]) {
        round(0, y, 8.5, color);
    }

    disc(6, red);
    ctx.fillStyle = white;
    ctx.fillRect(-82, -21, 164, 42);
    tile(7);
    round(0, 0, 122, ink);
    round(0, 0, 116, gold);
    ctx.save();
    ctx.clip();

    for (let i = -28; i <= 28; i += 14) {
        line(ink, 7, [-124, 124 + i], [124, -124 + i]);
    }

    ctx.restore();
    tile(8);
    round(0, 0, 122, white);
    round(0, 0, 116, blue);
    line(white, 25, [-53, -53], [47, 50]);
    line(white, 0, [64, 68], [-29, 45], [40, -26]);
    tile(9);
    slab(239, 92, 12, ink);
    slab(231, 85, 9, white);
    ctx.font = 'bold 66px Arial';
    ctx.fillStyle = ink;
    ctx.fillText('100 м', 0, 22);
    tile(10);
    slab(237, 118, 12, white);
    slab(233, 114, 10, ink);
    slab(225, 106, 7, white);
    ctx.fillStyle = ink;
    ctx.font = 'bold 77px Arial';
    ctx.fillText('СТОП', 0, 26, 203);

    for (const [id, n] of [
        [11, 1],
        [12, -1],
    ]) {
        tile(id);
        slab(242, 242, 5, white);
        slab(236, 236, 4, red);

        for (const d of [-63, 58]) {
            line(
                white,
                0,
                [d - 48 * n, -113],
                [d + 8 * n, -113],
                [d + 57 * n, 0],
                [d + 8 * n, 113],
                [d - 48 * n, 113],
                [d + 4 * n, 0],
            );
        }
    }

    const grey = ctx.createLinearGradient(-70, 0, 102, 152);
    grey.addColorStop(0, '#727882');
    grey.addColorStop(1, '#a1a5a9');
    tile(13);
    round(0, 0, 122, grey);
    tile(14);

    const edge = [
        [0, -113],
        [-113, 91],
        [113, 91],
        [0, -113],
    ];

    line(grey, 0, ...edge);
    line(grey, 15, ...edge);
    tile(15);
    slab(243, 243, 16, grey);
    triangle(16, white);

    line(
        ink,
        0,
        [-69, 49],
        [-42, 45],
        [-19, 31],
        [0, 29],
        [19, 31],
        [42, 45],
        [69, 49],
        [69, 54],
        [-69, 54],
    );

    disc(17, white);
    ctx.fillStyle = ink;
    ctx.font = '700 146px Arial';
    ctx.fillText('30', 0, 50, 157);
    tile(18);
    slab(243, 107, 9, white);
    slab(239, 103, 7, ink);
    slab(231, 95, 5, white);
    ctx.font = 'bold 62px Arial';
    ctx.fillStyle = ink;
    ctx.fillText('30 м', 0, 22, 126);

    for (const x of [-89, 89]) {
        line(ink, 7, [x, 32], [x, -8]);
        line(ink, 0, [x, -37], [x - 11, -6], [x + 11, -6]);
    }

    tile(19);
    slab(243, 243, 18, white);
    slab(231, 231, 13, blue);
    ctx.fillStyle = white;
    ctx.font = 'bold 231px Arial';
    ctx.fillText('Р', 0, 78);

    const access = col => {
        round(-28, -73, 17, col);
        line(col, 15, [-26, -47], [-23, 13], [27, 13], [52, 64], [68, 58]);
        line(col, 12, [-20, -18], [15, -18]);
        ctx.strokeStyle = col;
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.arc(-20, 32, 49, 0.31, Math.PI * 1.35);
        ctx.stroke();
    };

    tile(20);
    slab(240, 124, 11, white);
    slab(236, 120, 9, ink);
    slab(228, 112, 6, white);
    ctx.scale(0.59, 0.59);
    access(ink);
    disc(21, blue);

    for (const s of [-1, 1]) {
        line(red, 23, [-65, -65 * s], [65, 65 * s]);
    }

    tile(22);
    slab(240, 124, 11, white);
    slab(236, 120, 9, ink);
    slab(228, 112, 6, white);
    // the tow truck sits under the crossed disc on the entrance lane
    line(ink, 0, [42, 12], [42, -31], [71, -31], [88, -6], [88, 12]);
    line(white, 0, [57, -23], [67, -23], [78, -7], [57, -7]);
    line(ink, 9, [31, 12], [31, -41], [-20, -41], [-20, -17]);
    line(ink, 8, [-34, 11], [89, 11]);

    line(
        ink,
        0,
        [-95, 12],
        [-82, 10],
        [-78, -2],
        [-61, -8],
        [-48, -2],
        [-33, -7],
        [-28, 8],
        [-90, 28],
    );

    for (const x of [-80, -37, 19, 68]) {
        let y;

        if (x === -80) {
            y = 28;
        } else {
            y = x === -37 ? 14 : 23;
        }

        round(x, y, 13, white);
        round(x, y, 10, ink);
    }

    for (const id of [23, 41]) {
        tile(id);

        if (id === 23) {
            slab(243, 243, 9, '#def625');
        } else {
            ctx.scale(1.193, 1.193);
        }

        slab(198, 198, 13, white);
        slab(189, 189, 8, blue);
        line(white, 0, [0, -85], [85, 76], [-85, 76]);

        for (let i = -2; i <= 2; i++) {
            line(ink, 0, [i * 26 - 9, 69], [i * 26 + 9, 69], [i * 21 + 7, 53], [i * 21 - 7, 53]);
        }

        round(-5, -28, 11, ink);
        line(ink, 15, [0, -14], [4, 14]);
        line(ink, 9, [1, -11], [-12, 7], [-25, 12]);
        line(ink, 10, [1, -10], [17, -5], [26, 10]);
        line(ink, 11, [2, 11], [-11, 25], [-23, 44]);
        line(ink, 10, [4, 13], [25, 32], [29, 44]);
    }

    tile(24);
    slab(236, 236, 14, white);
    slab(219, 219, 8, blue);
    access(white);
    // priority, the start of a one-way street and the school warning
    tile(25);
    ctx.save();
    ctx.rotate(Math.PI * 0.25);

    for (const [w, col] of [
        [169, ink],
        [165, white],
        [128, ink],
        [123, '#ffb900'],
    ]) {
        slab(w, w, 10, col);
    }

    ctx.restore();

    for (const id of [26, 40]) {
        tile(id);
        slab(236, 236, 10, white);
        slab(229, 229, 7, blue);
        line(white, 0, [-25, 98], [-25, -8], [-65, -8], [0, -99], [65, -8], [25, -8], [25, 98]);

        if (id === 40) {
            line(red, 18, [-99, 99], [99, -99]);
        }
    }

    tile(27);
    slab(249, 249, 12, '#dcf226');
    triangle(27, white);

    paintChildren(ctx, ink);

    disc(28, white);
    ctx.font = '700 146px Arial';
    ctx.fillStyle = ink;
    ctx.fillText('50', 0, 50, 157);
    tile(29);
    ctx.save();
    ctx.rotate(Math.PI * 0.25);
    slab(168, 168, 7, grey);
    ctx.restore();

    disc(30, blue);
    line(red, 23, [-65, -65], [65, 65]);
    tile(31);
    slab(108, 242, 11, white);
    slab(104, 238, 9, ink);
    slab(94, 228, 7, white);
    line(ink, 0, [-10, -88], [10, -88], [10, 37], [34, 37], [0, 95], [-34, 37], [-10, 37]);
    tile(32);
    slab(108, 242, 11, grey);

    for (const [id, speed] of [
        [33, '40'],
        [35, '20'],
    ]) {
        disc(id, white);
        ctx.font = '700 146px Arial';
        ctx.fillStyle = ink;
        ctx.fillText(speed, 0, 50, 157);
    }

    for (const [id, distance] of [
        [34, 50],
        [42, 200],
    ]) {
        tile(id);
        slab(248, 129, 12, white);
        slab(240, 121, 10, ink);
        slab(233, 114, 9, white);

        for (const x of [-92, 92]) {
            line(
                ink,
                0,
                [x - 7, 29],
                [x - 7, -3],
                [x - 16, -3],
                [x, -34],
                [x + 16, -3],
                [x + 7, -3],
                [x + 7, 29],
            );
        }

        ctx.font = '600 52px Arial';
        ctx.fillStyle = ink;
        ctx.fillText(`${distance} м`, 0, 17, 127);
    }

    disc(44, white);
    ctx.fillStyle = ink;
    ctx.fillRect(-21, -37, 92, 57);
    line(ink, 0, [-27, -26], [-57, -26], [-76, -1], [-76, 24], [-27, 24]);
    line(white, 0, [-54, -20], [-66, -4], [-37, -4], [-37, -20]);
    line(ink, 6, [-61, 21], [70, 21]);

    for (const x of [-51, 16, 53]) {
        round(x, 27, 15, white);
        round(x, 27, 12, ink);
        round(x, 27, 4, white);
    }

    triangle(43, white);
    line(ink, 21, [19, 51], [14, 9], [-27, -31]);

    // круговое движение под знаком «Уступите дорогу»
    triangle(36, white, true);
    tile(37);
    ctx.scale(1, -1);
    line(grey, 0, ...edge);
    line(grey, 15, ...edge);
    tile(38);
    round(0, 0, 122, white);
    round(0, 0, 116, blue);

    for (let i = 0; i < 3; i++) {
        ctx.rotate((Math.PI * 2) / 3);
        ctx.strokeStyle = white;
        ctx.lineWidth = 19;
        ctx.beginPath();
        ctx.arc(0, 0, 71, -0.438, -1.521, true);
        ctx.stroke();
        line(white, 0, [-38, -63], [11, -98], [8, -70], [26, -47]);
    }

    tile(39);
    slab(240, 124, 11, white);
    slab(236, 120, 9, ink);
    slab(228, 112, 6, white);
    line(ink, 0, [-79, -11], [29, -11], [29, -32], [88, 0], [29, 32], [29, 11], [-79, 11]);
};

// offset along the outward normal so the mounting tube stays behind the sign
const metalGrey = 0x9e_a4_a6;

const signAtlas = builder => builder.graphic('road signs', 1280, 256 * atlasRows, plates, true);

const posts = builder => {
    const {box, metal, skin} = builder;
    const signs = signAtlas(builder);

    const mount = (u, h, v, a, id, width = 0.865, depth = 0.104, reverse = false) => {
        const c = Math.cos(a),
            s = Math.sin(a);

        let back;

        if (id === 36) {
            back = 37;
        } else if (id === 38) {
            back = 13;
        } else if (id === 25) {
            back = 29;
        } else if (id === 31) {
            back = 32;
        } else if (id === 28 || id === 30 || id === 33 || id === 35 || id === 44) {
            back = 13;
        } else if ((id >= 3 && id <= 5) || id === 16 || id === 43) {
            back = 14;
        } else {
            back = id === 2 || (id > 8 && id !== 17 && id !== 21) ? 15 : 13;
        }

        for (const front of [true, false]) {
            const k = front ? id : back;

            let frac;

            if (!front && id === 9) {
                frac = 0.383;
            } else if (!front && id === 10) {
                frac = 0.488;
            } else if (!front && id === 18) {
                frac = 0.437;
            } else {
                frac =
                    !front && (id === 20 || id === 22 || id === 34 || id === 42 || id === 39)
                        ? 0.52
                        : 1;
            }

            const left = ((k % 5) + 0.008) * 0.2;
            const bottom = 1 - (Math.floor(k / 5) + 0.992) / atlasRows;
            const offset = depth - (front ? 0 : 0.026);

            const point = (i, j) => {
                const x = (i - 0.5) * width;

                return [
                    u + c * x - s * offset,
                    h + (j - 0.5) * width * frac,
                    v + s * x + c * offset,
                    left + 0.1968 * (reverse ? 1 - i : i),
                    bottom + (0.984 * j) / atlasRows,
                ];
            };

            skin(
                signs,
                0xff_ff_ff,
                [
                    [point(0, 0), point(1, 0)],
                    [point(0, 1), point(1, 1)],
                ],
                !front,
            );
        }

        const gap =
            id === 9 || id === 10 || id === 18 || id === 20 || id === 22 || id === 39
                ? 0.103
                : 0.158;

        for (const d of [-gap, gap]) {
            box(
                metal,
                metalGrey,
                u - s * 0.054,
                h + d,
                v + c * 0.054,
                width * 0.425,
                0.028,
                0.034,
                a,
            );
        }
    };

    return mount;
};

// дополнительные таблички под знаком и нижняя кромка для столкновений со стойкой
const yardSigns = {
    school20: [
        [27, 3.955, 0.996],
        [35, 3.026, 0.815],
        [34, 2.402, 0.742],
    ],
    noStopping40: [
        [33, 3.585, 0.811],
        [21, 2.72, 0.818],
    ],
    school40: [
        [27, 3.664, 0.996],
        [33, 2.733, 0.814],
    ],
    schoolZone200: [
        [27, 4.717, 1.02],
        [42, 3.966, 0.918],
        [16, 3.234, 0.976],
        [33, 2.447, 0.827],
    ],
    leftBend: [
        [43, 3.587, 1.019],
        [21, 2.736, 0.818],
    ],
    priority40: [
        [25, 3.664, 1.033],
        [33, 2.733, 0.814],
    ],
    prioritySchool50: [
        [25, 4.118, 1.036],
        [27, 3.126, 0.942],
        [34, 2.407, 0.871],
    ],
    children: [[27, 2.929, 0.996]],
    priority: [[25, 2.875, 1.046]],
    yield: [[36, 3.488, 1.025]],
    truckRestriction: [
        [44, 4.114, 0.793],
        [30, 3.319, 0.793],
    ],
    wheelchair: [[20, 1.869, 0.812]],
    roundabout: [
        [36, 3.515, 1.048],
        [38, 2.553, 0.833],
    ],
    oneWay: [[26, 2.763, 0.866]],
    oneWayEnd: [[40, 2.763, 0.866]],
    noEntry: [[6, 2.875, 0.764]],
    noParking: [[30, 2.875, 0.771]],
    noParkingTow: [
        [30, 2.875, 0.771],
        [22, 2.238, 0.733],
    ],
    towRight: [
        [21, 3.313, 0.771],
        [39, 2.675, 0.733],
        [22, 2.23, 0.733],
    ],
    parkingEnd: [
        [30, 3.584, 0.779],
        [31, 2.813, 0.763],
        [22, 2.228, 0.733],
    ],
};

// shoulders with the same small group of plates share one set of posts
export const buildRoadSignGroup = (builder, table, range = 218, extraPlates = null) => {
    const mount = posts(builder);
    builder.level(range);

    for (const [x, z, a, type] of table) {
        const y = builder.ground(x, z);

        const crossing = type === 'cross' || type === 'parkingCross',
            parking = type === 'access' || type === 'park';

        const platesAtPost = yardSigns[type];
        const extra = extraPlates?.[type];
        const h = platesAtPost?.[0][1] ?? (crossing ? 2.729 : 2.875);
        let half;

        if (platesAtPost) {
            half = platesAtPost[0][2] * 0.5;
        } else if (crossing) {
            half = 0.48;
        } else {
            half = parking ? 0.36 : 0.386;
        }

        let low = h - (type === 'access' || type === 'tow' ? 0.838 : half);

        if (platesAtPost) {
            const [id, centre, width] = platesAtPost.at(-1);
            low = centre - width * (id === 20 || id === 22 || id === 34 || id === 42 ? 0.26 : 0.5);
        }

        if (extra) {
            for (const {centre, width, height} of extra) {
                low = Math.min(low, centre - height * 0.5);
                half = Math.max(half, width * 0.5);
            }
        }

        streetPart(
            builder,
            x,
            z,
            'sign',
            () => {
                builder.drum(
                    builder.metal,
                    metalGrey,
                    x,
                    y + h * 0.5,
                    z,
                    0.042,
                    h + 0.23,
                    0.037,
                    8,
                );

                if (platesAtPost) {
                    for (const [id, centre, width] of platesAtPost) {
                        mount(x, y + centre, z, a, id, width);
                    }

                    if (extra) {
                        builder.pose(x, y, z, a, () => {
                            for (const {material, centre, width, height} of extra) {
                                builder.box(
                                    builder.metal,
                                    metalGrey,
                                    0,
                                    centre,
                                    0.071,
                                    width,
                                    height,
                                    0.059,
                                );

                                builder.panel(
                                    material,
                                    0xff_ff_ff,
                                    0,
                                    centre,
                                    0.108,
                                    width,
                                    height,
                                );
                            }
                        });
                    }
                } else if (crossing) {
                    const id = type === 'parkingCross' ? 41 : 23;
                    mount(x, y + h, z, a, id, 0.961);
                    mount(x, y + h, z, a + Math.PI, id, 0.961, 0.094, true);
                } else {
                    mount(x, y + h, z, a, parking ? 19 : 21, parking ? 0.723 : 0.771);

                    if (type === 'access' || type === 'tow') {
                        mount(x, y + h - 0.637, z, a, parking ? 20 : 22, 0.733);
                    }
                }
            },
            y,
            null,
            {a: builder.a + a, half, low, high: h + half, front: 0.104},
        );
    }

    builder.level();
};

// парковочные таблички на ограждении, без отдельной стойки
export const buildFenceParkingPlates = (builder, positions) => {
    const mount = posts(builder);

    for (const [x, z, a, height = 1.814, accessible = true] of positions) {
        const y = builder.ground(x, z) + height;
        mount(x, y, z, a, 19, 0.581, 0.217);

        if (accessible) {
            mount(x, y - 0.434, z, a, 20, 0.566, 0.217);
        }
    }
};

// blue disc and vertical red chevrons at the point of the fork
export const buildForkMarker = builder => {
    const {box, metal, panel, drum} = builder;

    const sign = builder.graphic(
        'traffic-island',
        256,
        768,
        ctx => {
            ctx.fillStyle = '#f8f6e8';
            ctx.beginPath();
            ctx.arc(128, 128, 124, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#1754af';
            ctx.beginPath();
            ctx.arc(128, 128, 116, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#f8f6e8';

            for (const s of [-1, 1]) {
                ctx.save();
                ctx.translate(128, 128);
                ctx.scale(s, 1);
                ctx.beginPath();

                for (const [x, y] of [
                    [-13, -67],
                    [13, -67],
                    [13, -8],
                    [53, 32],
                    [77, 8],
                    [74, 71],
                    [9, 72],
                    [33, 51],
                    [-13, 4],
                ]) {
                    ctx.lineTo(x, y);
                }

                ctx.fill();
                ctx.restore();
            }

            ctx.fillRect(61, 273, 134, 485);
            ctx.fillStyle = '#d21d20';
            ctx.fillRect(67, 279, 122, 473);
            ctx.fillStyle = '#f8f6e8';

            for (let i = 0; i < 4; i++) {
                ctx.beginPath();

                for (const [x, y] of [
                    [67, 61],
                    [128, 0],
                    [189, 61],
                    [189, 112],
                    [128, 51],
                    [67, 112],
                ]) {
                    ctx.lineTo(x, y + 280 + i * 118);
                }

                ctx.fill();
            }
        },
        true,
    );

    drum(metal, metalGrey, 0, 1.161, 0, 0.039, 2.62, 0.038, 7);
    box(metal, metalGrey, 0, 1.278, 0.057, 0.434, 1.558, 0.039);
    builder.rod(metal, metalGrey, [0, 2.557, 0.043], [0, 2.557, 0.069], 0.801, 0.801, 24);
    panel(sign, 0xff_ff_ff, 0, 1.721, 0.084, 0.832, 2.496);
};

export const paintAccessibleParkingSymbols = (builder, places) => {
    const mat = signAtlas(builder);
    builder.level(152);

    for (const [x, z, a] of places) {
        const c = Math.cos(a),
            s = Math.sin(a);

        const point = (i, j) => {
            const u = x + c * (i - 0.5) * 1.51 + s * (j * 1.638 - 2.139);
            const v = z + s * (i - 0.5) * 1.51 - c * (j * 1.638 - 2.139);

            return [
                u,
                builder.ground(u, v) + 0.026,
                v,
                0.8016 + 0.1968 * i,
                1 - (4.992 - 0.984 * j) / atlasRows,
            ];
        };

        const innerInk = 0xd9_d8_d1;

        builder.skin(mat, innerInk, [
            [point(0, 0), point(1, 0)],
            [point(0, 1), point(1, 1)],
        ]);
    }

    builder.level();
};

// the arrows face traffic coming off the square into the two northbound streets
export const buildSquareSignposts = builder => {
    const mount = posts(builder);
    builder.level(283);

    for (const {q, stack, direction} of builder.data.squarePosts) {
        const [x, z] = builder.f.local(q.x, q.z);
        const y = builder.ground(x, z);
        const a = q.a - builder.a + direction;
        const top = stack[0][1] + stack[0][2] * 0.5;

        const bottom = stack.at(-1),
            low = bottom[1] - bottom[2] * (bottom[0] === 22 ? 0.256 : 0.5);

        streetPart(
            builder,
            x,
            z,
            'sign',
            () => {
                builder.drum(
                    builder.metal,
                    metalGrey,
                    x,
                    y + top * 0.5 - 0.171,
                    z,
                    0.051,
                    top - 0.073,
                    0.042,
                    8,
                );

                for (const [k, h, size] of stack) {
                    mount(x, y + h, z, a, k, size);
                }
            },
            y,
            null,
            {
                a: q.a + direction,
                half: Math.max(...stack.map(v => v[2])) * 0.5,
                low,
                high: top,
                front: 0.104,
            },
        );
    }

    builder.level();
};

export const buildApproachSign = builder => {
    const spot = builder.data.avenueLimit;

    if (!spot) {
        return;
    }

    const {x, z, a} = spot;
    const y = builder.ground(x, z);
    const mount = posts(builder);
    builder.level(224);

    streetPart(
        builder,
        x,
        z,
        'sign',
        () => {
            builder.drum(builder.metal, metalGrey, x, y + 1.903, z, 0.053, 4.031, 0.044, 9);
            mount(x, y + 3.548, z, a, 16, 1.076);
            mount(x, y + 2.693, z, a, 17, 0.835);
            mount(x, y + 2.084, z, a, 18, 0.868);
        },
        y,
        null,
        {a: builder.a + a, half: 0.538, low: 1.946, high: 4.083, front: 0.104},
    );

    builder.level();
};

export const buildTrafficRestrictionSigns = builder => {
    const {drum, rod, box, metal, matte, level, data: cityData} = builder;
    const mount = posts(builder);
    level(384);

    for (const {u, v, y, style, a} of cityData.bypass.signs) {
        const tall = style === 'limits';
        const closed = style === 'closed';
        let h;

        if (tall) {
            h = 4.573;
        } else if (style === 'divider') {
            h = 2.43;
        } else {
            h = closed ? 3.11 : 3.376;
        }

        let selectedHigh;

        if (tall) {
            selectedHigh = 4.598;
        } else if (closed) {
            selectedHigh = 3.233;
        } else {
            selectedHigh = style === 'divider' ? 2.386 : 3.581;
        }

        let selectedLow;

        if (style === 'divider') {
            selectedLow = 0.723;
        } else {
            selectedLow = closed ? 2.358 : 1.983;
        }

        let selectedHalf;

        if (tall) {
            selectedHalf = 0.462;
        } else {
            selectedHalf = closed ? 0.432 : 0.538;
        }

        streetPart(
            builder,
            u,
            v,
            'sign',
            () => {
                drum(metal, metalGrey, u, y + h * 0.5 - 0.044, v, 0.053, h + 0.091, 0.044, 8);

                if (tall) {
                    mount(u, y + 2.318, v, a, 0);
                    mount(u, y + 3.223, v, a, 1);
                    mount(u, y + 4.139, v, a, 2, 0.924);
                } else if (style === 'works') {
                    mount(u, y + 2.317, v, a, 9, 1.083);
                    mount(u, y + 3.088, v, a, 4, 1.093);
                } else if (style === 'warning') {
                    mount(u, y + 2.224, v, a, 5, 1.044);
                    mount(u, y + 3.187, v, a, 4, 1.07);
                } else if (style === 'narrow') {
                    mount(u, y + 3.002, v, a, 3, 1.146);
                } else if (style === 'end') {
                    mount(u, y + 3.004, v, a, 7);
                } else if (closed) {
                    mount(u, y + 2.79, v, a, 6);
                } else if (style === 'divider') {
                    mount(u, y + 1.949, v, a, 8, 0.868);
                    mount(u, y + 0.985, v, a, 11, 1.037);
                }

                if (!closed && style !== 'divider') {
                    return;
                }

                for (let i = 0; i < 5; i++) {
                    drum(
                        matte,
                        i % 2 ? 0xd4_a3_22 : 0x15_19_21,
                        u,
                        y + 0.988 + i * 0.196,
                        v,
                        0.055,
                        0.195,
                        0.054,
                        8,
                    );
                }

                box(matte, 0x35_35_33, u, y + 0.109, v, 0.478, 0.228, 0.416, a);
            },
            y,
            null,
            {
                a: builder.a + a,
                half: selectedHalf,
                low: selectedLow,
                high: selectedHigh,
                front: 0.104,
            },
        );
    }

    const road = cityData.plan.roads[1041];

    for (const s of [-1, 1]) {
        const d = road.crossing.d - s * 5.934;
        const q = road.at(d, s * 4.744);

        const [u, v] = builder.f.local(q.x, q.z),
            a = q.a - builder.f.a + (s < 0 ? Math.PI : 0);

        const h = builder.ground(u, v) + road.lift(d);

        streetPart(
            builder,
            u,
            v,
            'sign',
            () => {
                rod(metal, metalGrey, [u, h, v], [u, h + 2.536, v], 0.066, 0.066, 8);
                mount(u, h + 2.423, v, a, 10, 0.89);
            },
            h,
            null,
            {a: builder.a + a, half: 0.445, low: 2.237, high: 2.61, front: 0.104},
        );
    }

    level();
};

// переносные стойки у разметки на время ремонта
export const buildWorkZoneSigns = (builder, table) => {
    const {box, metal, matte, drum, panel, letters, pose, level} = builder;
    const mount = posts(builder);
    const enamel = 0xed_ee_ec;
    const black = 0x24_25_25;
    level(247);

    for (const [x, z, a, limit, distance] of table) {
        const y = builder.ground(x, z);

        streetPart(
            builder,
            x,
            z,
            'sign',
            () => {
                drum(metal, 0x68_53_40, x, y + 0.091, z, 0.216, 0.129, 0.176, 12);
                drum(metal, black, x, y + 1.362, z, 0.035, 2.52, 0.035, 9);

                for (let j = 0; j < 6; j++) {
                    drum(matte, 0xe6_b8_27, x, y + 0.29 + 0.29 * j, z, 0.04, 0.145, 0.04, 9);
                }

                mount(x, y + 2.493, z, a, 4, 0.793);

                pose(x, y, z, a, () => {
                    pose(
                        0,
                        1.836,
                        0.085,
                        0,
                        () => {
                            drum(metal, metalGrey, 0, 0, 0, 0.319, 0.057, 0.319, 28);
                            drum(matte, 0xbd_20_22, 0, 0.032, 0, 0.317, 0.012, 0.317, 28);
                            drum(matte, enamel, 0, 0.041, 0, 0.252, 0.01, 0.252, 28);
                        },
                        1,
                        Math.PI * 0.5,
                    );

                    panel(letters(String(limit)), black, 0, 1.836, 0.14, 0.677, 0.283);

                    if (distance) {
                        box(metal, black, 0, 1.32, 0.087, 0.634, 0.283, 0.039);
                        box(matte, enamel, 0, 1.32, 0.109, 0.602, 0.252, 0.014);
                        panel(letters(`${distance} м`), black, 0, 1.32, 0.126, 0.384, 0.165);
                    }
                });
            },
            y,
            null,
            {
                a: builder.a + a,
                half: 0.398,
                low: distance ? 1.18 : 1.518,
                high: 2.857,
                front: 0.131,
            },
        );
    }

    level();
};
