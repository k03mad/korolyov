import {streetPart} from '../../../../city/furniture/fixture-parts.js';
import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

const {PI} = Math,
    graphite = 0x30_35_3b,
    grey = 0x93_93_8c,
    steel = 0x57_59_58;

const icons = ctx => {
    const ring = (x, y, r, width = 0) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 2 * PI);

        if (width) {
            ctx.lineWidth = width;
            ctx.stroke();
        } else {
            ctx.fill();
        }
    };

    const line = (width, ...pts) => {
        ctx.lineWidth = width;
        ctx.beginPath();

        for (let i = 0; i < pts.length; i += 2) {
            ctx.lineTo(pts[i], pts[i + 1]);
        }

        ctx.stroke();
    };

    const rider = () => {
        line(11, 53, 36, 49, 61, 31, 76, 23, 97);
        line(10, 48, 62, 69, 85, 80, 97);
        line(8, 51, 35, 34, 42, 19, 59);
        line(7, 53, 39, 68, 55, 80, 50);
        ring(56, 18, 8);
    };

    const bike = () => {
        ring(19, 63, 14, 4);
        ring(81, 63, 14, 4);
        line(4, 19, 63, 36, 39, 49, 63, 19, 63);
        line(4, 49, 63, 69, 36, 81, 63);
        line(4, 34, 38, 69, 36, 65, 29, 71, 26);
        line(4, 42, 49, 33, 30, 30, 30);
        line(4, 28, 30, 38, 30);
        line(3, 43, 69, 56, 57);
    };

    const arrow = () => {
        line(17, 50, 91, 50, 26);
        ctx.beginPath();
        ctx.moveTo(50, 5);
        ctx.lineTo(85, 44);
        ctx.lineTo(15, 44);
        ctx.fill();
    };

    const symbol = (index, x, y, size, draw) => {
        ctx.save();
        ctx.translate((index % 4) * 320 + x * 3.2, Math.floor(index / 4) * 320 + y * 3.2);
        ctx.scale(size * 0.032, size * 0.032);
        ctx.transform(1, 0, 0, 1, -50, -50);
        ctx.strokeStyle = '#fff';
        ctx.fillStyle = '#fff';
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        draw();
        ctx.restore();
    };

    for (const k of [0, 1]) {
        symbol(k, 50, 50, 100, () => {
            ring(50, 50, 48);
            ctx.fillStyle = '#135caa';
            ring(50, 50, 45.6);
            line(2.4, 50, 5, 50, 95);
        });

        symbol(k, k ? 72 : 28, 49, 39, bike);
        symbol(k, k ? 28 : 72, 48, 39, rider);
    }

    symbol(2, 50, 50, 100, bike);
    symbol(3, 50, 50, 93, rider);
    symbol(4, 50, 50, 100, arrow);

    for (const row of [0, 1]) {
        for (let i = 0; i < 3; i++) {
            const flip = (i + row) % 2;

            symbol(5, 16 + i * 33, 26 + 48 * row, 32, () => {
                if (flip) {
                    ctx.translate(100, 100);
                    ctx.rotate(PI);
                }

                rider();
            });
        }
    }
};

const atlas = builder => {
    const m = builder.graphic('Знаки велодорожки', 1280, 640, icons, true);
    m.map.anisotropy = 6;
    return m;
};

const uv = (k, i, j) => [
    ((k % 4) + 0.007 + 0.986 * i) * 0.25,
    (1 - Math.floor(k / 4) + 0.007 + 0.986 * j) * 0.5,
];

const guide = (builder, building) => {
    const {right: s, normal} = building;
    const y = 3.051;
    builder.drum(builder.metal, grey, 0, 1.596, 0, 0.043, 3.376, 0.043, 8);
    builder.level(171);

    const sign = (i, j) => [
        (i - 0.5) * 0.736,
        (j - 0.5) * 0.736,
        0.087,
        ...uv(normal ? 0 : 1, i, j),
    ];

    builder.pose(0, y, 0, s === 1 ? 0 : PI, () => {
        builder.pose(
            0,
            0,
            0.061,
            0,
            () => builder.drum(builder.metal, grey, 0, 0, 0, 0.351, 0.041, 0.351, 26),
            1,
            PI * 0.5,
        );

        for (const dy of [-0.186, 0.163]) {
            builder.box(builder.metal, steel, 0, dy, 0.021, 0.347, 0.032, 0.031);
            builder.box(builder.metal, grey, 0, dy, 0, 0.094, 0.049, 0.097);
        }

        builder.skin(atlas(builder), 0xf9_fc_ff, [
            [sign(0, 0), sign(1, 0)],
            [sign(0, 1), sign(1, 1)],
        ]);
    });

    builder.level();
};

const stencil = (builder, building) => {
    const {r, d, crossing} = building;
    const lane = (r.r + r.split) * 0.5;
    const k = (r.split - lane) * r.side;
    const ink = 0xe1_df_d4;
    const mat = atlas(builder);

    const mark = (kind, u, v, w, l, dir = 1) => {
        const point = (i, j) => {
            const x = u + (i - 0.5) * w * dir;
            const t = d + v + (j - 0.5) * l * dir;
            const a = r.at(t, x);
            const y = builder.data.land(a.x, a.z) - builder.y + (r.surface ?? -0.054) + 0.016;
            return [a.x - builder.x, y, a.z - builder.z, ...uv(kind, i, j)];
        };

        builder.skin(mat, ink, [
            [point(0, 0), point(1, 0)],
            [point(0, 1), point(1, 1)],
        ]);
    };

    const stripe = (u, v, w, l) => {
        const a = r.at(d + v, u);

        builder.box(
            builder.matte,
            ink,
            a.x - builder.x,
            builder.data.land(a.x, a.z) - builder.y + (r.surface ?? -0.054) + 0.012,
            a.z - builder.z,
            w,
            0.004,
            l,
            a.a,
        );
    };

    const pitch = lane * 0.5;

    for (const dir of [-1, 1]) {
        const x = k + dir * pitch;
        mark(2, x, -1.082 * dir - (crossing ? 2.219 * dir : 0), pitch * 1.656, 1.778, dir);
        mark(4, x, crossing ? -2.29 * dir : 1.021 * dir, pitch * 1.114, 1.139, dir);
    }

    mark(3, r.side * lane, crossing ? -2.823 : 0, 0.913, 1.427, r.side);

    if (!crossing) {
        return;
    }

    for (let i = 0; i < 3; i++) {
        mark(5, (i - 1) * r.r * 0.578, 0, r.r * 0.571, 1.571);
    }

    for (const side of [-1, 1]) {
        for (let j = 0; j < 14; j++) {
            const width = r.r / 7;
            stripe((j - 6.5) * width, side * 0.908, width * 0.612, 0.16);
        }
    }
};

const wayfinding = (ctx, w, h) => {
    ctx.fillStyle = '#eff0dc';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0d4250';
    ctx.fillRect(0, 0, w, 193);
    ctx.fillStyle = '#efc977';
    ctx.font = '700 18px Arial';
    ctx.fillText('КОРОЛЁВ', 31, 46);
    ctx.fillStyle = '#fff';
    ctx.font = '700 47px Arial';
    ctx.fillText('ПО ЗЕЛЁНОЙ', 29, 108);
    ctx.fillText('АЛЛЕЕ', 29, 157);
    ctx.strokeStyle = '#218075';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(75, 773);
    ctx.lineTo(75, 534);
    ctx.lineTo(52, 496);
    ctx.lineTo(52, 414);
    ctx.lineTo(75, 370);
    ctx.lineTo(75, 229);
    ctx.stroke();

    const labels = [
        ['Улица Тихонравова', 'Комитетский лес'],
        ['Болшевское шоссе', 'Деревянный настил'],
        ['Железная дорога', 'Подлипки-Дачные'],
        ['Улица Циолковского', 'К проспекту Королёва'],
        ['Пионерская улица', 'К Лосиному Острову'],
    ];

    for (const [i, [name, tag]] of labels.entries()) {
        const k = 251 + i * 121,
            x = i === 2 ? 52 : 75;

        ctx.fillStyle = '#ffd05a';
        ctx.strokeStyle = '#0e5148';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(x, k, 13, 0, 2 * PI);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0d4250';
        ctx.font = '700 24px Arial';
        ctx.fillText(name, 113, k + 4, 302);
        ctx.fillStyle = '#46a197';
        ctx.font = '20px Arial';
        ctx.fillText(tag, 113, k + 35, 299);
    }

    ctx.fillStyle = '#218075';
    ctx.fillRect(0, 794, w, 62);
    ctx.fillStyle = '#fff';
    ctx.font = '700 16px Arial';
    ctx.fillText('ВЕЛОПЕШЕХОДНЫЙ МАРШРУТ', 31, 831);
};

const lightbox = (builder, building) => {
    const {box, metal, lamp} = builder;

    builder.pose(0, 0, 0, building.side * PI * 0.5, () => {
        box(metal, graphite, 0, 0.133, 0, 0.536, 0.591, 0.301);
        box(metal, 0x14_1d_22, 0, -0.013, 0, 1.117, 0.12, 0.593);
        box(metal, 0x41_44_46, 0, 1.304, 0, 1.228, 2.073, 0.216);
        box(metal, graphite, 0, 1.308, 0, 1.186, 2.016, 0.246);
        box(lamp, builder.light(0xff_ec_c9, 0.85), 0, 2.305, 0.126, 1.107, 0.023, 0.024);
        builder.level(139);
        const sheet = builder.graphic('Пешеходная аллея', 448, 856, wayfinding);

        const paper = builder.graphic('Афиши аллеи', 1280, 944, (ctx, w, h) => {
            const image = builder.w.posters;
            ctx.drawImage(image, 0, 0, w, h);
        });

        builder.panel(sheet, 0xff_ff_ff, 0, 1.311, 0.13, 1.021, 1.934);
        const k = building.poster;

        const point = (i, j) => [
            (0.5 - i) * 1.046,
            0.381 + 1.86 * j,
            -0.129,
            ((k % 4) + i * 0.99 + 0.005) * 0.25,
            (1 - Math.floor(k / 4) + j * 0.99 + 0.005) * 0.5,
        ];

        builder.skin(paper, 0xff_ff_ff, [
            [point(0, 0), point(1, 0)],
            [point(0, 1), point(1, 1)],
        ]);

        builder.level();
    });
};

// laser-cut lock plates beside an inlaid patch of coloured rubber
const stand = (builder, building) => {
    const {box, matte} = builder;
    const square = [0xe7_be_65, 0xd6_6f_54, 0x59_86_77, 0x74_ab_a1, 0x9d_65_59, 0xc8_90_55];

    const ground = (x, z) =>
        builder.data.land(...building.f.at(x, z)) - builder.data.land(building.f.x, building.f.z);

    const corner = (x, z) => [x, ground(x, z) - 0.028, z];

    const tile = (a, b, c, k) =>
        builder.skin(matte, square[k % 6], [
            [a, b],
            [c, c],
        ]);

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            const u = i * 0.863 - 2.37,
                v = j * 0.986 - 1.479;

            const a = corner(u, v),
                b = corner(u + 0.863, v + 0.986);

            tile(a, b, corner(u + 0.863, v), i * 2 + j * 4);
            tile(a, b, corner(u, v + 0.986), i * 3 + j * 2 + 1);
        }
    }

    for (const z of [-0.836, 0, 0.836]) {
        box(matte, steel, 0, -0.013, z, 0.208, 0.044, 0.385);
        box(matte, graphite, 0, 0.298, z, 0.051, 0.618, 0.31);
        box(matte, graphite, 0, 0.866, z, 0.051, 0.067, 0.31);

        for (const s of [-1, 1]) {
            box(matte, graphite, 0, 0.715, z + 0.136 * s, 0.051, 0.256, 0.038);
        }

        for (let i = 0; i < 16; i++) {
            const a = (i * PI) / 8;

            box(
                matte,
                graphite,
                0,
                0.717 + 0.127 * Math.sin(a),
                z + 0.127 * Math.cos(a),
                0.053,
                0.048,
                0.062,
                0,
                -a + PI * 0.5,
            );
        }
    }

    if (!building.parked) {
        return;
    }

    builder.level(138);

    builder.pose(
        0.769,
        -0.059,
        0.208,
        -PI * 0.5,
        () => {
            buildBicycle(builder, matte, building.f.z < -1400 ? 0xc3_4c_31 : 0x32_8e_a9);
        },
        1,
        0,
        -0.147,
    );

    builder.level();
};

export const registerGreenwaySigns = (site, cityData) => {
    const {signs, decals, booths, stands} = cityData.greenway;
    const groups = new Map();

    for (const [list, build] of [
        [signs, guide],
        [decals, stencil],
        [booths, lightbox],
        [stands, stand],
    ]) {
        for (const b of list) {
            const x = Math.round(b.f.x / 82);
            const z = Math.round(b.f.z / 82);
            const k = x * 512 + z;

            if (!groups.has(k)) {
                groups.set(k, {f: createSiteFrame(82 * x, 82 * z), items: []});
            }

            groups.get(k).items.push({b, build});
        }
    }

    for (const {f, items} of groups.values()) {
        site(
            f,
            builder => {
                for (const {b, build} of items) {
                    if (build === stencil) {
                        builder.level(164);
                        stencil(builder, b);
                        builder.level();
                    } else {
                        const x = b.f.x - f.x,
                            z = b.f.z - f.z;

                        const draw = () =>
                            builder.pose(x, builder.ground(x, z), z, b.f.a, () =>
                                build(builder, b),
                            );

                        if (build === guide) {
                            streetPart(builder, x, z, 'sign', draw, builder.ground(x, z), b.body, {
                                a: b.f.a + (b.right === 1 ? 0 : PI),
                                half: 0.352,
                                low: 2.697,
                                high: 3.405,
                                front: 0.086,
                            });
                        } else {
                            draw();
                        }
                    }
                }
            },
            266,
            52,
        );
    }
};
