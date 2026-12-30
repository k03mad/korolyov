import {rect, angle} from '../../../core/planar.js';
import {createSiteFrame} from '../landmarks/site-frames.js';
import {buildBolshevoViaduct} from '../railway/bolshevo/viaduct.js';

const north = 'ЯРОСЛАВЛЬ',
    south = 'МОСКВА';

const boards = [
    [8, 78, north, 'МЫТИЩИ', 'Олимпийский пр-т'],
    [22, 354, north, 'КОРОЛЁВ', 'Пионерская ул.'],
    [38, 227, north],
    [299, 37, north, 'СЪЕЗД', 'дублёр'],
    [1335, 248, north, 'ТЕКСТИЛЬЩИК'],
    [1326, 266, north, 'ул. МИЧУРИНА'],
    [1427, 237, north, 'ТАРАСОВКА'],
    [1760, 6, 'РАЗВОРОТ', '300 м'],
    [1424, 107, south, 'ВИНОГРАДОВО'],
    [1330, 129, south, 'ВОДОПРОВОДНАЯ ул.'],
    [1325, 302, south, 'МЫТИЩИ'],
    [277, 115, south],
    [43, 177, south, 'КОРОЛЁВ', 'Пионерская ул.'],
    [42, 60, south, 'МЫТИЩИ', 'Олимпийский пр-т'],
    [23, 706, 'РАЗВОРОТ', '300 м'],
    [217, 437, 'КОРОЛЁВ'],
    [220, 576, south, north],
];

export const prepareInterchangeApproaches = cityData => {
    const {plan, land, add, touchRoad, occupied, trains} = cityData;
    const pillars = [];
    const arches = [];
    const bends = [];
    const warnings = [];

    // test the lower deck against roads, railway envelopes and platforms
    const foot = (u, v, width, length, a, lift = 0) => {
        const t = rect(u, v, width + 0.51, length + 0.39, a);
        t.layer = lift;

        if (touchRoad(t) || occupied(t) || (lift < 1.6 && trains.railAt(u, v, 3.966))) {
            return;
        }

        const base = rect(u, v, width, length, a);
        base.layer = lift;
        base.site = true;
        return base;
    };

    for (const road of plan.roads) {
        if (road.turnback) {
            let last = -8;

            for (let d = 3; d < road.length - 2; d += 0.769) {
                const turn = angle(road.at(d + 2.787).a - road.at(d - 2.787).a);

                if (Math.abs(turn) < 0.191 || d - last < 5.7) {
                    continue;
                }

                const side = turn < 0 ? 1 : -1;
                const p = road.at(d, (road.half + 1.536) * side);
                const b = foot(p.x, p.z, 0.103, 0.105, p.a);

                if (!b) {
                    continue;
                }

                add(b, 1.94, 'rail');
                bends.push({f: createSiteFrame(p.x, p.z, p.a + side * 1.126), side});
                last = d;
            }

            const entry = road.crosses[0].node.edges.find(e => e.road !== road)?.road;

            if (entry) {
                for (const [distance, speed] of entry.rim
                    ? [
                          [165, 60],
                          [64, 30],
                      ]
                    : [[Math.min(89, entry.length - 4), 20]]) {
                    let innerRoad = entry;
                    let d = innerRoad.length - distance;

                    if (d < 0) {
                        innerRoad = entry.crosses[0].node.edges.find(
                            e => e.road !== entry && e.road.rim,
                        )?.road;

                        if (!innerRoad) {
                            continue;
                        }

                        d += innerRoad.length;
                    }

                    for (const side of innerRoad.rim ? [-1, 1] : [1]) {
                        const p = innerRoad.at(d, side * (innerRoad.half + 1.167));
                        const y = innerRoad.lift(d);
                        const b = foot(p.x, p.z, 0.11, 0.11, p.a, y);

                        if (!b) {
                            continue;
                        }

                        add(b, 3.98, 'rail');
                        warnings.push({f: createSiteFrame(p.x, p.z, p.a), y, speed});
                    }
                }
            }
        }

        if (road.bolshevo || !road.slopes || !road.rows.some(p => p.lift > 4.6)) {
            continue;
        }

        for (let d = 9.7; d < road.length - 3; d += 3.5) {
            const h = road.lift(d);

            if (h < 4.68) {
                continue;
            }

            const centre = road.at(d),
                f = createSiteFrame(centre.x, centre.z, centre.a);

            const width = road.width + 2 * Math.max(0.51, road.walk);
            const legs = [];

            for (const u of width > 12 ? [-0.278 * width, 0.278 * width] : [0]) {
                const [x, z] = f.at(u, 0);
                const b = foot(x, z, 1.715, 2.073, f.a);

                if (!b || cityData.foot(x, z, 0.123)) {
                    continue;
                }

                const base = land(x, z);

                if (Math.abs(base - land(f.x, f.z)) > 1.527) {
                    continue;
                }

                b.below = true;
                legs.push({b, u});
            }

            if (legs.length === 0) {
                continue;
            }

            for (const {b} of legs) {
                add(b, h - 0.92, 'wall');
            }

            pillars.push({f, h, width, legs});
            d += 24.66;
        }
    }

    for (const [id, dest, ...lines] of boards) {
        const road = plan.roads[id];

        for (const delta of [0, -5, 4, 8, -11, -16, 13, 16, -20]) {
            const d = dest + delta;

            if (d < 3 || d > road.length - 3) {
                continue;
            }

            const p = road.at(d);
            const f = createSiteFrame(p.x, p.z, p.a);
            const y = road.lift(d);
            const width = road.half + Math.max(1.151, road.walk + 0.288);
            const pylons = [];

            for (const s of [-1, 1]) {
                const u = s * width;
                const b = foot(...f.at(u, 0), 0.518, 1.322, f.a, y);

                if (b) {
                    pylons.push({b, u});
                }
            }

            if (pylons.length === 0 || (pylons.length === 1 && Math.abs(delta) < 11)) {
                continue;
            }

            for (const {b} of pylons) {
                add(b, 8.52, 'rail');
            }

            arches.push({f, r: road, d, y, width, pylons, lines});
            break;
        }
    }

    cityData.approaches = {pillars, arches, bends, warnings};
};

const foundation = (builder, {h, width, legs}) => {
    const {box, matte} = builder;
    const top = h - 1.397;
    const concrete = 0x9e_9c_94;
    // a shallow cap follows the slight crossfall under the deck
    const avg = (builder.ground(width * 0.37, 0) + builder.ground(-width * 0.37, 0)) * 0.5;

    const roll = Math.atan2(
        builder.ground(width * 0.37, 0) - builder.ground(-width * 0.37, 0),
        width * 0.74,
    );

    box(matte, 0x78_77_77, 0, top + 0.063 + avg, 0, width - 1.06, 0.696, 2.025, 0, 0, roll);

    for (const {u} of legs) {
        const y = builder.ground(u, 0);
        const length = top + 0.16 + avg + u * roll - y;
        box(matte, concrete, u, y + length * 0.5 - 0.132, 0, 1.688, length + 0.264, 1.938);
        box(matte, 0x73_70_6c, u, y + 0.331, 0, 1.898, 1.017, 2.124);
        box(matte, 0x43_43_46, u, y + 0.832, 0, 1.917, 0.159, 2.172);

        for (const s of [-1, 1]) {
            box(
                matte,
                0x8e_8d_86,
                u + s * 0.983,
                y + length - 0.854,
                0,
                0.588,
                1.428,
                1.934,
                0,
                0,
                -s * 0.691,
            );
        }
    }

    builder.level(136);

    for (let u = -width * 0.5 + 1.762; u < width * 0.5 - 0.32; u += 2.603) {
        box(matte, 0x38_37_35, u, top + 0.432 + avg + u * roll, 0, 1.341, 0.197, 1.688);
    }

    for (const {u} of legs) {
        const y = builder.ground(u, 0);
        const length = top + 0.16 + avg + u * roll - y;

        for (const s of [-1, 1]) {
            box(
                matte,
                0x66_66_66,
                u - 0.21,
                y + 0.5 * length,
                1.03 * s,
                0.049,
                length - 0.118,
                0.142,
            );

            for (let d = -0.52; d < 0.743; d += 0.6) {
                box(
                    matte,
                    0x8e_8c_86,
                    u + d,
                    y + 0.5 * length,
                    s * 0.977,
                    0.059,
                    length - 0.14,
                    0.035,
                );
            }

            box(
                matte,
                0x56_57_5a,
                u + s * 0.866,
                y + length * 0.488,
                0,
                0.057,
                length - 0.27,
                1.31,
            );
        }
    }
};

const plaque = (builder, title, sub, kind) => {
    const highway = kind === 0,
        uturn = kind === 2;

    const name = [title, sub, kind].join('-');

    return builder.graphic(name, 768, 204, (ctx, w, h) => {
        const white = '#fbfaf5';
        const blue = '#134896';
        ctx.fillStyle = highway ? '#08734a' : blue;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = white;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(7, 7, w - 14, h - 14, 17);
        ctx.stroke();

        const txt = (label, x, y, sz, width) => {
            ctx.font = `bold ${sz}px Arial`;
            ctx.textBaseline = 'middle';
            ctx.textAlign = 'center';
            ctx.fillStyle = white;
            ctx.fillText(label, x, y + sz * 0.074, width);
        };

        const arrow = (x, y, a, s = 1) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(a);
            ctx.scale(s, s);
            ctx.fillStyle = white;
            ctx.beginPath();
            ctx.moveTo(-9, 57);
            ctx.lineTo(-9, -16);
            ctx.lineTo(-35, -16);
            ctx.lineTo(0, -62);
            ctx.lineTo(35, -16);
            ctx.lineTo(9, -16);
            ctx.lineTo(9, 57);
            ctx.fill();
            ctx.restore();
        };

        if (uturn) {
            ctx.lineWidth = 15;
            ctx.beginPath();
            ctx.arc(107, 83, 42, Math.PI, 0);
            ctx.lineTo(149, 163);
            ctx.stroke();
            arrow(65, 121, Math.PI, 0.78);
            txt(title, 463, 67, 84, 539);
            txt(sub, 463, 149, 58, 526);
        } else if (highway) {
            ctx.fillStyle = blue;
            ctx.beginPath();
            ctx.roundRect(28, 66, 119, 72, 8);
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.stroke();
            txt('М-8', 87, 102, 55, 107);
            txt(title, 421, 101, 87, 499);
            arrow(708, 102, 0);
        } else {
            txt(title, 344, sub ? 66 : 101, 87, 610);

            if (sub) {
                txt(sub, 345, 145, 51, 604);
            }

            arrow(688, 101, kind === 1 ? 0.772 : 0);
        }
    });
};

const gantry = (builder, {width, y, pylons, lines, r}) => {
    const {box, metal, rod} = builder;
    const frame = 0x90_97_9a;
    const dark = 0x42_49_4b;
    const [title, exit, note] = lines;
    const centre = y + 6.926;
    const top = centre + 0.537;

    for (const {u} of pylons) {
        const base = y + builder.ground(u, 0);
        box(builder.matte, 0x90_91_8c, u, base + 0.237, 0, 0.645, 0.734, 1.586);

        for (const s of [-1, 1]) {
            box(metal, frame, u, (top + base) * 0.5, s * 0.499, 0.222, top - base, 0.225);
            box(metal, dark, u, base + 0.657, s * 0.499, 0.345, 0.114, 0.346);
        }

        for (let i = 0; i < 6; i++) {
            rod(
                metal,
                frame,
                [u, base + 0.68 + ((top - base - 0.68) * i) / 6, i % 2 ? -0.49 : 0.49],
                [u, base + 0.68 + ((top - base - 0.68) * (i + 1)) / 6, i % 2 ? 0.49 : -0.49],
                0.094,
            );
        }

        for (const s of [-1, 1]) {
            rod(
                metal,
                dark,
                [u, centre - 2.614, s * 0.499],
                [u - Math.sign(u) * 2.22, top - 1.03, s * 0.499],
                0.159,
            );
        }
    }

    for (const s of [-1, 1]) {
        for (const u of [-1, 1]) {
            box(metal, frame, 0, centre + s * 0.539, u * 0.499, width * 2 + 0.23, 0.155, 0.184);
        }
    }

    const n = Math.ceil(width * 1.71);

    for (let k = 0; k < n; k++) {
        const u = width * ((2 * k) / n - 1),
            v = u + (width * 2) / n;

        rod(
            metal,
            frame,
            [u, centre + (k % 2 ? -0.54 : 0.54), -0.492],
            [v, centre + (k % 2 ? 0.54 : -0.54), -0.492],
            0.083,
        );

        if (k % 2 === 0) {
            box(metal, dark, u, top, 0, 0.108, 0.13, 1.05);
        }
    }

    const sign = (text, line, kind, x, size) => {
        const h = size * 0.265625;
        box(metal, 0x8c_92_91, x, centre, 0.644, size + 0.061, h + 0.042, 0.146);
        builder.panel(plaque(builder, text, line, kind), 0xff_ff_ff, x, centre, 0.721, size, h);
        builder.level(211);

        for (let i = -1; i <= 1; i++) {
            box(metal, frame, x, centre + h * 0.384 * i, 0.537, size - 0.076, 0.073, 0.105);
        }

        for (let i = -1; i <= 1; i += 2) {
            const u = x + i * size * 0.288;
            box(metal, dark, u, centre, 0.432, 0.091, h - 0.018, 0.252);
            box(metal, dark, u, centre + h * 0.514, 0.917, 0.085, 0.097, 0.87);
            box(metal, frame, u, centre + h * 0.505, 1.311, 0.599, 0.119, 0.331);

            box(
                builder.lamp,
                builder.light(0xff_ef_d7),
                u,
                centre + h * 0.474,
                1.331,
                0.486,
                0.057,
                0.224,
            );
        }

        builder.level();
    };

    const size = Math.min(9.729, width * 0.889);
    const highway = title === north || title === south;

    if (title === 'РАЗВОРОТ') {
        sign(title, exit, 2, 0, size);
    } else if (exit) {
        sign(title, '', highway ? 0 : 3, -size * 0.527, size);
        sign(exit, note, 1, size * 0.527, size);
    } else {
        sign(title, '', highway ? 0 : 3, 0, Math.min(10.084, r.width * 0.842));
    }
};

const bend = (builder, {side}) => {
    const {box, metal, lamp} = builder;
    box(metal, 0x8f_94_94, 0, 0.818, 0, 0.093, 1.976, 0.098);
    box(metal, 0x67_69_6b, 0, 1.609, 0, 1.984, 0.618, 0.132);
    box(lamp, builder.light(0xe3_1f_19, 0.96), 0, 1.609, 0.074, 1.96, 0.586, 0.032);

    for (let i = -1; i <= 1; i++) {
        for (const d of [-1, 1]) {
            box(
                lamp,
                builder.light(0xf6_f5_eb, 0.951),
                i * 0.627,
                1.609 + d * 0.137,
                0.099,
                0.178,
                0.349,
                0.025,
                0,
                0,
                -side * d * 0.691,
            );
        }
    }
};

const warning = (builder, {y, speed}) => {
    const plate = builder.graphic(`hairpin${speed}`, 160, 358, ctx => {
        ctx.fillStyle = '#ffcb27';
        ctx.fillRect(0, 0, 160, 358);
        ctx.lineJoin = 'round';
        ctx.fillStyle = '#fefefe';
        ctx.strokeStyle = '#d21c12';
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.arc(80, 270, 66, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(79, 20);
        ctx.lineTo(147, 154);
        ctx.lineTo(13, 154);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#14191a';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(93, 141);
        ctx.lineTo(93, 112);
        ctx.quadraticCurveTo(93, 87, 65, 87);
        ctx.lineTo(61, 87);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(65, 73);
        ctx.lineTo(65, 101);
        ctx.lineTo(48, 87);
        ctx.closePath();
        ctx.fillStyle = '#14191a';
        ctx.fill();
        ctx.font = 'bold 78px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(String(speed), 80, 297, 106);
    });

    builder.box(builder.metal, 0x9b_9e_9b, 0, y + 1.656, 0, 0.098, 3.913, 0.093);
    builder.box(builder.metal, 0x85_87_85, 0, y + 2.931, 0.083, 1.105, 2.464, 0.101);
    builder.panel(plate, 0xff_ff_ff, 0, y + 2.931, 0.139, 1.095, 2.45);
};

export const registerHighwayOverpasses = (site, data) => {
    buildBolshevoViaduct(site, data);
    const {pillars, arches, bends, warnings} = data.approaches;

    for (const b of pillars) {
        site(b.f, p => foundation(p, b), 541);
    }

    for (const b of arches) {
        site(b.f, p => gantry(p, b), 619);
    }

    for (const b of warnings) {
        site(b.f, p => warning(p, b), 358);
    }

    for (const b of bends) {
        site(b.f, p => bend(p, b), 299);
    }
};
