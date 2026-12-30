import * as T from 'three';

import {createCanvasTexture} from '../engine/geometry/primitives.js';
import {createFallenShadow} from '../engine/lighting/fallen-shadows.js';
import {createScooterRentals} from '../traffic/cyclists/rentals.js';
import {buildCrossingLights} from '../traffic/simulation/traffic-lights.js';

import {buildStopSigns, buildBusShelters} from './infrastructure/bus-shelters.js';
import {buildOverheadWires} from './infrastructure/overhead-wires.js';
import {createSectorPools} from './scenery-pools.js';
import {getPosterRect} from './shops/sign-atlas.js';

const {PI} = Math;
const hardware = 0x32_38_45;
const iron = 0x6a_6e_71;
const timber = 0x8e_67_4b;
const steel = 0x88_99_a6;

const signs = (plan, cityData) => {
    const handles = {};
    const numbers = [...new Set(cityData.architecture.map(b => b.number).filter(Boolean))];
    const streets = new Set([...plan.names, ...cityData.streets]);
    const stopCount = new Set(cityData.stops.map(s => s.name)).size;
    const columns = 16;
    const rows = Math.ceil((streets.size + stopCount + 108 + numbers.length / 4) / columns);
    const width = 216;
    const height = 56;

    const map = createCanvasTexture(columns * width, rows * height, ctx => {
        ctx.scale(width / 360, height / 96);
        let n = 0;

        const add = (id, draw, square = false) => {
            const x = (n % columns) * 360;
            const y = Math.trunc(n / columns) * 96;
            const w = square ? 96 : 360;
            ctx.save();
            ctx.translate(x, y);
            ctx.beginPath();
            ctx.rect(0, 0, w, 96);
            ctx.clip();
            ctx.textBaseline = 'middle';
            ctx.textAlign = 'center';
            draw(ctx);
            ctx.restore();

            handles[id] = [
                (x + 1) / (360 * columns),
                1 - (y + 95) / (96 * rows),
                (w - 2) / (360 * columns),
                94 / (96 * rows),
            ];

            n++;
        };

        const board = (id, text, bg = '#114885', ink = '#fff', icon = '') => {
            add(id, addContext => {
                addContext.fillStyle = bg;
                addContext.fillRect(0, 0, 360, 96);
                addContext.lineWidth = 3.5;
                addContext.strokeStyle = ink;
                addContext.strokeRect(5, 5, 350, 86);
                addContext.fillStyle = ink;
                addContext.font = '700 36px Arial';
                addContext.fillText(text, icon ? 198 : 180, 51, icon ? 267 : 321);

                if (icon) {
                    addContext.font = '700 48px Arial';
                    addContext.fillText(icon, 39, 49, 60);
                }
            });
        };

        buildStopSigns(add);

        for (const name of streets) {
            if (name) {
                board(`street:${name}`, name.toUpperCase());
            }
        }

        for (const road of plan.roads) {
            if (road.ni) {
                handles[road.id] = handles[`street:${road.name}`];
            }
        }

        for (const stop of cityData.stops) {
            if (stop.name && !handles[`stop:${stop.name}`]) {
                board(`stop:${stop.name}`, stop.name.toUpperCase(), '#0f395e');
            }
        }

        for (const [id, title, bg, ink] of [
            ['cafe', 'КОФЕ 24', '#072822', '#ffdda3'],
            ['shop', 'МАРКЕТ', '#8b1622', '#fff'],
            ['station', 'КОРОЛЁВ', '#1e2133', '#fdfdfb'],
            ['flowers', 'ЦВЕТЫ', '#4c2940', '#ffddce'],
            ['kiosk', 'ПРЕССА', '#0f6da9', '#fff'],
            ['garage', 'ШИНОМОНТАЖ', '#191b20', '#ffb43f'],
            ['riv', 'РЕЧНОЙ ПРИЧАЛ', '#07366a', '#fafafa'],
            ['food', 'ПЕКАРНЯ', '#461f11', '#ffcc9b'],
            ['ice', 'МОРОЖЕНОЕ', '#e9e3ce', '#036399'],
            ['stop', 'ОСТАНОВКА', '#1b4979', '#fff'],
            ['way', 'ПЕРЕХОД', '#1441a5', '#fff'],
            ['fuel', 'ТОПЛИВО', '#f56418', '#fff'],
            ['club', 'ДАЛЬНИЙ СВЕТ', '#151422', '#fc8127'],
            ['tickets', 'КАССЫ', '#490f1f', '#fff'],
        ]) {
            board(id, title, bg, ink);
        }

        for (const [i, t] of [
            'ЦЕНТР',
            'БОЛШЕВО',
            'ЮБИЛЕЙНЫЙ',
            'КОСТИНО',
            'ПОДЛИПКИ',
            'ПЕРВОМАЙСКИЙ',
            'ЯРОСЛАВСКОЕ Ш.',
            'МОСКВА',
            'ЩЁЛКОВО',
            'ПЕРЕДОВАЯ',
        ].entries()) {
            board(`nav${i}`, t, '#156a5d', '#fff', '↑');
        }

        for (const [id, t, bg, ink] of [
            ['bus', 'А', '#147abf', '#fff'],
            ['p', 'P', '#125fca', '#fff'],
            ['i', 'i', '#0245ac', '#fff'],
            ['plus', '+', '#00643d', '#adff6d'],
            ['road', '↑', '#0060cf', '#fff'],
        ]) {
            add(
                id,
                addContext => {
                    addContext.fillStyle = bg;
                    addContext.beginPath();
                    addContext.roundRect(2, 2, 92, 92, 7);
                    addContext.fill();
                    addContext.strokeStyle = '#fff';
                    addContext.lineWidth = 4;
                    addContext.stroke();
                    addContext.fillStyle = ink;
                    addContext.font = '900 72px Arial';
                    addContext.fillText(t, 48, 53, 78);
                },
                true,
            );
        }

        for (const innerCount of [20, 30, 40, 60, 80, 100]) {
            add(
                `km${innerCount}`,
                addContext => {
                    addContext.beginPath();
                    addContext.arc(48, 48, 42, 0, PI * 2);
                    addContext.fillStyle = '#fff';
                    addContext.fill();
                    addContext.strokeStyle = '#e9212c';
                    addContext.lineWidth = 10;
                    addContext.stroke();
                    addContext.fillStyle = '#16141b';
                    addContext.font = '700 42px Arial';
                    addContext.fillText(String(innerCount), 48, 51, 61);
                },
                true,
            );
        }

        for (const danger of [false, true]) {
            add(
                danger ? 'unevenRoad' : 'speedTable',
                addContext => {
                    if (!danger) {
                        addContext.fillStyle = '#fffcf3';
                        addContext.fillRect(0, 0, 96, 96);
                        addContext.fillStyle = '#0748a8';
                        addContext.beginPath();
                        addContext.roundRect(2, 2, 92, 92, 4);
                        addContext.fill();
                    }

                    addContext.beginPath();
                    addContext.moveTo(48, danger ? 11 : 8);
                    addContext.lineTo(7, 84);
                    addContext.lineTo(89, 84);
                    addContext.closePath();
                    addContext.fillStyle = '#fffffc';
                    addContext.fill();

                    if (danger) {
                        addContext.lineJoin = 'round';
                        addContext.lineWidth = 10;
                        addContext.strokeStyle = '#fffcf3';
                        addContext.stroke();
                        addContext.lineWidth = 7;
                        addContext.strokeStyle = '#ce1625';
                        addContext.stroke();
                    }

                    addContext.fillStyle = '#0c1012';
                    addContext.beginPath();
                    addContext.moveTo(23, 69);
                    addContext.lineTo(30, 68);
                    addContext.bezierCurveTo(39, 66, 34, 58, 48, 58);
                    addContext.bezierCurveTo(62, 58, 57, 66, 66, 68);
                    addContext.lineTo(73, 69);
                    addContext.lineTo(73, 72);
                    addContext.lineTo(23, 72);
                    addContext.fill();
                },
                true,
            );
        }

        add(
            'keepRight',
            addContext => {
                addContext.fillStyle = '#fffcf2';
                addContext.beginPath();
                addContext.arc(48, 48, 46, 0, 2 * PI);
                addContext.fill();
                addContext.fillStyle = '#124cba';
                addContext.beginPath();
                addContext.arc(48, 48, 42, 0, 2 * PI);
                addContext.fill();
                addContext.fillStyle = 'white';
                addContext.beginPath();
                addContext.moveTo(20, 29);
                addContext.lineTo(29, 20);
                addContext.lineTo(59, 50);
                addContext.lineTo(64, 36);
                addContext.lineTo(73, 73);
                addContext.lineTo(36, 64);
                addContext.lineTo(50, 59);
                addContext.fill();
            },
            true,
        );

        add(
            'turnRight',
            addContext => {
                addContext.fillStyle = '#fffcf2';
                addContext.beginPath();
                addContext.arc(48, 48, 46, 0, 2 * PI);
                addContext.fill();
                addContext.fillStyle = '#124cba';
                addContext.beginPath();
                addContext.arc(48, 48, 42, 0, 2 * PI);
                addContext.fill();
                addContext.fillStyle = 'white';
                addContext.beginPath();
                addContext.moveTo(29, 78);
                addContext.lineTo(29, 38);
                addContext.lineTo(55, 38);
                addContext.lineTo(51, 26);
                addContext.lineTo(78, 44);
                addContext.lineTo(51, 62);
                addContext.lineTo(55, 50);
                addContext.lineTo(41, 50);
                addContext.lineTo(41, 78);
                addContext.fill();
            },
            true,
        );

        for (const back of [false, true]) {
            add(
                back ? 'triangleBack' : 'giveWay',
                addContext => {
                    addContext.lineJoin = 'round';
                    addContext.beginPath();
                    addContext.moveTo(7, 12);
                    addContext.lineTo(89, 12);
                    addContext.lineTo(48, 84);
                    addContext.closePath();
                    addContext.fillStyle = back ? '#939996' : '#fffef3';
                    addContext.fill();

                    for (const [w, col] of back
                        ? [[9, '#929694']]
                        : [
                              [11, '#ffefe9'],
                              [8, '#ce1824'],
                          ]) {
                        addContext.lineWidth = w;
                        addContext.strokeStyle = col;
                        addContext.stroke();
                    }
                },
                true,
            );
        }

        add(
            'deadRight',
            addContext => {
                addContext.fillStyle = '#fffcf2';
                addContext.fillRect(0, 0, 96, 96);
                addContext.fillStyle = '#12459f';
                addContext.fillRect(3, 3, 90, 90);
                addContext.fillStyle = 'white';
                addContext.fillRect(18, 15, 12, 66);
                addContext.fillRect(27, 42, 38, 12);
                addContext.fillRect(57, 28, 21, 40);
                addContext.fillStyle = '#e31e26';
                addContext.fillRect(61, 32, 13, 32);
            },
            true,
        );

        add(
            'splitThree',
            addContext => {
                addContext.fillStyle = '#f8f6e8';
                addContext.fillRect(0, 0, 96, 96);
                addContext.fillStyle = '#0c409a';
                addContext.fillRect(2, 3, 92, 90);
                addContext.fillStyle = '#fff';

                for (const x of [18, 46]) {
                    addContext.fillRect(x - 2.013, 22, 4.026, 60);
                    addContext.beginPath();
                    addContext.moveTo(x - 7, 35);
                    addContext.lineTo(x, 10);
                    addContext.lineTo(x + 7, 35);
                    addContext.closePath();
                    addContext.fill();
                }

                addContext.fillRect(69, 32, 4, 50);
                addContext.fillRect(69, 31, 13, 6);
                addContext.beginPath();
                addContext.moveTo(77, 20);
                addContext.lineTo(91, 34);
                addContext.lineTo(77, 48);
                addContext.closePath();
                addContext.fill();
            },
            true,
        );

        add(
            'priorityBack',
            addContext => {
                addContext.translate(48, 48);
                addContext.rotate(PI * 0.25);
                addContext.fillStyle = '#828788';
                addContext.fillRect(-32, -32, 64, 64);
            },
            true,
        );

        add(
            'priority',
            addContext => {
                addContext.translate(48, 48);
                addContext.rotate(PI * 0.25);

                for (const [w, col] of [
                    [66, '#16242b'],
                    [61, '#f9f8f1'],
                    [45, '#ffb500'],
                ]) {
                    addContext.fillStyle = col;
                    addContext.fillRect(-w * 0.5, -w * 0.5, w, w);
                }
            },
            true,
        );

        add('line', addContext => {
            addContext.fillStyle = '#19212a';
            addContext.fillRect(0, 0, 360, 96);
            addContext.fillStyle = '#faf9f2';
            addContext.fillRect(4, 4, 352, 88);
            addContext.fillStyle = '#11191e';
            addContext.font = 'bold 80px Arial';
            addContext.scale(1.34, 1);
            addContext.fillText('СТОП', 134, 54, 236);
        });

        add(
            'cross',
            addContext => {
                addContext.fillStyle = '#deff31';
                addContext.fillRect(0, 0, 96, 96);
                addContext.fillStyle = '#003998';
                addContext.fillRect(10, 10, 76, 76);
                addContext.fillStyle = '#fff';
                addContext.beginPath();
                addContext.moveTo(48, 13);
                addContext.lineTo(13, 79);
                addContext.lineTo(83, 79);
                addContext.fill();
                addContext.strokeStyle = '#16161b';
                addContext.lineCap = 'round';
                addContext.lineWidth = 6;
                addContext.beginPath();
                addContext.moveTo(51, 42);
                addContext.lineTo(46, 57);
                addContext.lineTo(37, 70);
                addContext.moveTo(46, 57);
                addContext.lineTo(59, 69);
                addContext.moveTo(40, 52);
                addContext.lineTo(51, 45);
                addContext.lineTo(60, 56);
                addContext.stroke();
                addContext.fillStyle = '#16161b';
                addContext.beginPath();
                addContext.arc(53, 34, 5, 0, 2 * PI);
                addContext.fill();

                for (let i = 0; i < 5; i++) {
                    addContext.fillRect(23 + i * 11, 73, 6, 5);
                }
            },
            true,
        );

        for (const [key, title] of [
            ['podlipki', 'ПОДЛИПКИ-ДАЧНЫЕ'],
            ['bolshevo', 'БОЛШЕВО'],
            ['fabric', 'ФАБРИКА 1 МАЯ'],
            ['valley', 'ВАЛЕНТИНОВКА'],
            ['arrow', 'СТРОИТЕЛЬ'],
            ['green', 'ЗЕЛЁНЫЙ БОР'],
        ]) {
            board(key, title, '#223b42');
        }

        for (let i = 0; i < 10; i++) {
            add(
                `stencil${i}`,
                addContext => {
                    addContext.font = 'bold 83px Arial';
                    addContext.lineWidth = 2.1;
                    addContext.strokeStyle = '#493d32';
                    addContext.strokeText(i, 48, 53, 72);
                    addContext.fillStyle = '#efe9d2';
                    addContext.fillText(i, 48, 53, 72);
                    addContext.clearRect(12, 38, 72, 3);
                },
                true,
            );
        }

        for (let i = 0; i < numbers.length; i += 4) {
            const x = (n % columns) * 360;
            const y = Math.trunc(n / columns) * 96;

            add(`numbers${i}`, addContext => {
                for (let j = 0; j < 4 && i + j < numbers.length; j++) {
                    const l = j * 90,
                        t = numbers[i + j];

                    addContext.fillStyle = '#153969';
                    addContext.fillRect(l, 0, 90, 96);
                    addContext.strokeStyle = '#e7e5d9';
                    addContext.lineWidth = 2;
                    addContext.strokeRect(l + 4, 5, 82, 86);
                    addContext.fillStyle = '#ffffff';
                    addContext.font = 'bold 56px Arial';
                    addContext.fillText(t, l + 45, 51, 75);

                    handles[`dom:${t}`] = [
                        (x + l + 1) / (columns * 360),
                        1 - (y + 95) / (rows * 96),
                        88 / (columns * 360),
                        94 / (rows * 96),
                    ];
                }
            });
        }
    });

    return {handles, map};
};

// local coordinates for kerbside furniture and front elevations
export const createStreetBuilder = (pool, handles) => {
    let x = 0;
    let z = 0;
    let a = 0;
    let c = 1;
    let s = 0;
    let base = 0;

    const orient = (p, facing = p.a) => {
        ({x, z} = p);
        base = p.y || 0;
        a = facing;
        c = Math.cos(a);
        s = Math.sin(a);
    };

    const part = (type, col, l, y, v, b, h, d, bend = 0, tilt = 0) =>
        pool[type].put(
            col,
            x + c * l - s * v,
            base + y,
            z + s * l + c * v,
            b,
            h,
            d,
            a + bend,
            0,
            0,
            0,
            0,
            tilt,
        );

    const panel = (name, l, y, v, w, h, bend = 0) =>
        pool.panels.put(
            0xff_ff_ff,
            x + c * l - s * v,
            base + y,
            z + s * l + c * v,
            w,
            h,
            1,
            a + bend,
            ...handles[name],
        );

    const poster = (n, l, y, v, w, h, bend = 0) =>
        pool.posters.put(
            0xff_ff_ff,
            x + c * l - s * v,
            base + y,
            z + s * l + c * v,
            w,
            h,
            1,
            a + bend,
            ...getPosterRect(n),
        );

    const pane = (id, l, y, v, w, h, depth, tint) =>
        pool.doors.put(
            tint,
            x + c * l - s * v,
            base + y,
            z + s * l + c * v,
            w,
            h,
            1,
            a,
            w,
            h,
            id,
            depth,
        );

    const brand = (shop, l, y, v, w, h, bend = 0, blade = false) =>
        pool.brands.put(
            0xff_ff_ff,
            x + c * l - s * v,
            base + y,
            z + s * l + c * v,
            w,
            h,
            1,
            a + bend,
            ...(blade ? shop.symbol : shop.word),
        );

    return {orient, part, panel, poster, pane, brand};
};

const warm = new T.Color(2.71, 1.4, 0.51);

const furniture = (draw, world, data) => {
    const scooters = createScooterRentals(draw, world, data);
    const {orient, part, panel} = draw;
    const shelter = buildBusShelters(world, draw);

    return (b, m) => {
        const {side, code} = b;
        scooters(b, m);

        if (code === 'rental') {
            return;
        }

        orient(b, b.a + side * PI * 0.5);
        world.damage.parts.open(b.body);

        if (code === 'bus') {
            shelter(b, m);
        } else if (code === 'sign') {
            const limit = b.k % 3 === 0;
            part('rod', steel, 0, 1.61, 0, 0.076, 3.342, 0.076);

            if (limit) {
                part('rod', hardware, 0.065, 2.964, 0, 0.826, 0.034, 0.826, PI * 0.5, PI * 0.5);
            } else {
                part('steel', hardware, 0.065, 2.964, 0, 0.043, 0.776, 0.776);
            }

            let signType;

            if (b.keep) {
                signType = 'keepRight';
            } else {
                signType = limit ? 'km60' : 'p';
            }

            panel(signType, 0.09, 2.964, 0, limit ? 0.831 : 0.779, limit ? 0.831 : 0.779, -PI / 2);

            if (b.keep) {
                part('steel', hardware, 0.053, 1.763, 0, 0.033, 1.401, 0.482);
                part('steel', 0xff_fd_f9, 0.083, 1.763, 0, 0.034, 1.383, 0.471);

                for (let i = -1; i <= 1; i++) {
                    part(
                        'trim',
                        0xc6_14_23,
                        0.104,
                        1.766 + 0.389 * i,
                        0,
                        0.016,
                        0.149,
                        0.529,
                        0,
                        -0.581,
                    );
                }
            }

            if (m < 65 ** 2) {
                part('rod', iron, 0, 0.146, 0, 0.121, 0.318, 0.121);

                for (const y of [2.72, 3.19]) {
                    part('rod', hardware, 0, y, 0, 0.098, 0.052, 0.098);
                    part('trim', iron, 0.041, y, 0, 0.031, 0.048, 0.449);
                }
            }
        } else if (code === 'bench') {
            for (let i = -1; i <= 1; i++) {
                part('trim', timber, 0, 0.565, i * 0.174, 2.885, 0.087, 0.162);
            }

            for (let j = 0; j < 3; j++) {
                part('trim', timber, 0, 0.743 + j * 0.161, -0.24, 2.885, 0.124, 0.095);
            }

            for (const s of [-1, 1]) {
                part('trim', iron, s * 1.168, 0.308, 0, 0.12, 0.566, 0.54);
            }

            part('shade', 0xff_ff_ff, 0, 0.055, 0, 3.1, 1, 1.08);
        } else if (code === 'kiosk') {
            const n = b.k % 2 ? 0 : 1 + Math.floor(b.seed * 4);
            const tone = [0x30_48_66, 0xb8_85_61, 0x34_55_53, 0xa8_58_3c, 0x50_57_51][n];
            part('bulk', tone, 0, 1.475, 0, 3.593, 2.997, 1.887);
            part('trim', 0x17_1d_24, 0, 1.68, 0.972, 2.97, 1.34, 0.04);
            panel(['kiosk', 'ice', 'cafe', 'food', 'flowers'][n], 0, 2.706, 1, 3.13, 0.53);
            part('steel', hardware, 0, 3.052, 0, 4.02, 0.198, 2.47);
            part('bright', warm, 0, 2.255, 1.01, 2.91, 0.083, 0.061);

            if (m < 170 ** 2) {
                part('trim', timber, 0, 1.038, 1.182, 3.29, 0.168, 0.583);

                for (const s of [-1, 1]) {
                    part('trim', 0xd1_cd_c0, s * 1.46, 1.559, 1.017, 0.087, 1.297, 0.113);
                    part('trim', 0xc7_bc_ab, s * 1.738, 1.541, 0.927, 0.092, 2.861, 0.078);
                }

                part('trim', tone, 0, 2.353, 1.481, 3.778, 0.102, 1.218);

                for (let i = -4; i <= 4; i++) {
                    part(
                        'trim',
                        i % 2 ? tone : 0xe9_de_bc,
                        0.419 * i,
                        2.26,
                        2.033,
                        0.419,
                        0.233,
                        0.047,
                    );
                }

                part('bright', 0x95_86_69, -0.929, 1.642, 1.031, 0.849, 0.881, 0.062);
                part('trim', 0x62_62_5c, -0.928, 1.868, 1.077, 0.681, 0.094, 0.093);

                for (let j = 0; j < 4; j++) {
                    part('trim', 0x4f_4a_45, -0.928, 1.673 - 0.115 * j, 1.072, 0.639, 0.044, 0.077);
                }

                for (let j = 0; j < 6; j++) {
                    let panelColor;

                    if (j % 3 === 0) {
                        panelColor = 0xc3_78_4b;
                    } else {
                        panelColor = j % 2 ? 0xee_d4_8c : 0x84_a8_c9;
                    }

                    part('trim', panelColor, 0.188 + j * 0.191, 1.281, 1.132, 0.172, 0.31, 0.16);
                }
            }
        }

        world.damage.parts.close(b.body);
    };
};

const lightsAt = world => {
    const lights = Array.from({length: 642}, () => [0, -100, 0, 0xff_ff_ff]);

    const near = [],
        next = lights.map(l => [...l]);

    let count = 0;

    const reset = () => {
        count = 0;
    };

    const add = (x, y, z, color, body) => {
        if (count === next.length) {
            return;
        }

        const l = next[count++];
        l[0] = x;
        l[1] = y;
        l[2] = z;
        l[3] = color;
        l.body = body;
    };

    let published = 0;

    const refresh = () => {
        let n = 0;

        for (let i = 0; i < published; i++) {
            const l = lights[i];

            if (!l.body || !world.damage.down(l.body, world.damage.displayTime ?? -1)) {
                near[n++] = l;
            }
        }

        near.length = n;
        world.nearLights = near;
    };

    const flush = () => {
        // publish the street lights with the new lamp posts
        for (let i = 0; i < count; i++) {
            const l = next[i];
            next[i] = lights[i];
            lights[i] = l;
        }

        published = count;
        refresh();
    };

    return {add, flush, reset, refresh};
};

export const createStreetScene = (world, cityData, extend) => {
    const {plan} = cityData,
        {registry} = cityData;

    const {handles, map} = signs(plan, cityData);
    const pool = createSectorPools(world, map);
    const {parts} = world.damage;
    parts.watch(pool);
    world.damage.shadow = createFallenShadow(world, pool.shade.item.material);
    const wires = buildOverheadWires(world, cityData);
    const lampSet = lightsAt(world);

    world.damage.circuit = () => {
        lampSet.refresh();
        wires.refresh();
    };

    const extra = extend?.(pool, handles, lampSet);
    const draw = createStreetBuilder(pool, handles);
    const street = furniture(draw, world, cityData);
    const {orient, part} = draw;
    const signals = buildCrossingLights(world, draw);

    const curved = (l, d, t, tone) => {
        const s = l.side,
            {h} = l;

        const base = h - 2.013,
            bend = s * PI * 0.5;

        part('rod', tone, 0, base * 0.5, 0, 0.191, base + 0.213, 0.191);
        part('rod', 0x61_66_68, 0, 1.321, 0, 0.283, 2.733, 0.283);

        const points =
            d < 179 ** 2
                ? [
                      [0, 0],
                      [0.041, 0.51],
                      [0.173, 0.936],
                      [0.417, 1.244],
                      [0.786, 1.469],
                      [t, 2.013],
                  ]
                : [
                      [0, 0],
                      [0.205, 1.074],
                      [0.677, 1.384],
                      [t, 2.013],
                  ];

        for (let i = 1; i < points.length; i++) {
            const [x, y] = points[i - 1],
                [u, v] = points[i];

            const diameter = i > 1 ? 0.079 : 0.118;

            part(
                'rod',
                tone,
                -s * (x + u) * 0.5,
                base + (y + v) * 0.5,
                0,
                diameter,
                Math.hypot(u - x, v - y) + 0.054,
                diameter,
                bend,
                Math.atan2(u - x, v - y),
            );
        }

        part('steel', 0x41_49_4d, -s * t, h, 0.001, 0.402, 0.163, 0.928, bend, -0.129);

        part(
            'bright',
            0xc2_c8_c9,
            -s * (t + 0.039),
            h - 0.127,
            0,
            0.361,
            0.109,
            0.671,
            bend,
            -0.13,
        );

        if (d > 14_884) {
            return;
        }

        part(
            'trim',
            0x71_72_70,
            -s * (t - 0.047),
            h + 0.114,
            0.013,
            0.292,
            0.082,
            0.761,
            bend,
            -0.132,
        );

        part('rod', 0x34_3b_3c, 0, 0.073, 0, 0.362, 0.151, 0.362);
        part('rod', iron, 0, 1.677, 0, 0.309, 0.157, 0.309);
        part('rod', tone, 0, base - 0.053, 0, 0.209, 0.091, 0.203);
        part('trim', 0x7d_7a_74, 0.037, 5.511, 0.143, 0.193, 0.464, 0.16);
        part('trim', hardware, 0.031, 5.589, -0.057, 0.196, 0.081, 0.217);

        for (const k of [0.66, 1.078]) {
            part('trim', hardware, 0, base + k, 0, 0.204, 0.062, 0.243);
            part('rod', tone, 0, base + k + 0.15, 0, 0.076, 0.304, 0.075);
        }
    };

    const lampParts = (l, d) => {
        const s = l.side,
            {h} = l,
            t = l.classic ? 1.18 : 2.58;

        orient(l);

        let tone;

        if (l.twin) {
            tone = 0x89_8d_8b;
        } else if (l.concrete) {
            tone = 0x9b_9b_93;
        } else if (l.classic) {
            tone = 0x23_26_27;
        } else {
            tone = l.curved ? 0x78_79_7a : 0x50_5c_67;
        }

        if (l.curved && d < 115_600) {
            curved(l, d, t, tone);
        } else if (d < 115_600) {
            const shaft = l.concrete ? 0.253 : 0.151;
            part('rod', tone, 0, h * 0.5, 0, shaft, h, shaft);

            if (!l.concrete) {
                part('rod', tone, 0, 0.711, 0, 0.314, 1.411, 0.314);
            }

            if (l.twin) {
                for (const sign of [-s, s]) {
                    const walk = sign === s;

                    const a = walk ? 1.716 : t,
                        y = walk ? h - 1.144 : h;

                    part(
                        'steel',
                        tone,
                        sign * a * 0.185,
                        y - 0.932,
                        0,
                        0.087,
                        0.085,
                        1.365,
                        -sign * PI * 0.5,
                        -0.781,
                    );

                    part(
                        'steel',
                        tone,
                        sign * a * 0.649,
                        y - 0.294,
                        0,
                        0.084,
                        0.085,
                        a * 0.627,
                        -sign * PI * 0.5,
                        -0.327,
                    );

                    part('steel', tone, sign * a, y, 0, 0.861, 0.124, 0.347);
                    part('bright', 0xd9_da_df, sign * a, y - 0.091, 0, 0.731, 0.059, 0.275);

                    if (d < 14_884) {
                        part(
                            'trim',
                            hardware,
                            sign * (a - 0.33),
                            y + 0.061,
                            0,
                            0.411,
                            0.113,
                            0.199,
                        );

                        part('rod', hardware, 0, y - 1.337, 0, 0.205, 0.168, 0.205);
                    }
                }

                part('rod', hardware, 0, h - 0.194, 0, 0.191, 0.133, 0.191);
            } else if (l.classic) {
                part('rod', tone, 0, h + 0.241, 0, 0.224, 0.563, 0.224);
                part('trim', tone, -s * t * 0.5, h + 0.175, 0, t + 0.21, 0.103, 0.119);
                part('trim', tone, -s * t, h - 0.253, 0, 0.477, 0.695, 0.477);
                part('trim', hardware, -s * t, h + 0.064, 0, 0.633, 0.091, 0.633);
                part('bright', 0xd9_d3_c5, -s * t, h - 0.256, 0, 0.504, 0.524, 0.504);

                if (d < 14_884) {
                    const gold = 0xb3_96_63;

                    for (const j of [-1, 1]) {
                        for (const q of [-1, 1]) {
                            part(
                                'trim',
                                tone,
                                -s * t + j * 0.246,
                                h - 0.249,
                                q * 0.246,
                                0.049,
                                0.639,
                                0.049,
                            );
                        }

                        part(
                            'trim',
                            tone,
                            -s * t * 0.513,
                            h - 0.342,
                            j * 0.038,
                            0.067,
                            0.089,
                            1.571,
                            s * PI * 0.5,
                            -0.724,
                        );
                    }

                    part('rod', tone, -s * t, h - 0.654, 0, 0.295, 0.176, 0.295);
                    part('rod', tone, 0, h + 0.619, 0, 0.116, 0.331, 0.116);

                    for (const [y, width] of [
                        [0.174, 0.48],
                        [1.365, 0.355],
                        [1.503, 0.242],
                        [h - 0.866, 0.236],
                        [h + 0.463, 0.267],
                    ]) {
                        part('rod', gold, 0, y, 0, width, 0.108, width);
                    }

                    part('rod', tone, 0, 0.257, 0, 0.43, 0.331, 0.43);
                }
            } else {
                part(
                    'steel',
                    tone,
                    -s * t * 0.512,
                    h - 0.255,
                    0,
                    0.119,
                    0.113,
                    t * 1.065,
                    s * PI * 0.5,
                    -0.196,
                );

                part('steel', tone, -s * t, h, 0.001, 1.133, 0.154, 0.467);
                part('bright', 0xdb_dd_df, -s * t, h - 0.116, 0, 0.971, 0.079, 0.411);

                if (d < 14_884) {
                    part(
                        'trim',
                        tone,
                        -s * t * 0.282,
                        h - 0.711,
                        0,
                        0.076,
                        0.087,
                        t * 0.75,
                        s * PI * 0.5,
                        -0.681,
                    );

                    part('trim', iron, 0, 0.758, 0, 0.315, 0.817, 0.27);
                    part('trim', hardware, 0, 1.413, 0, 0.291, 0.097, 0.288);
                    part('trim', iron, -s * (t - 0.416), h + 0.071, 0, 0.529, 0.146, 0.368);
                }
            }
        }
    };

    const illuminate = (l, d) => {
        parts.open(l.body);
        lampParts(l, d);
        parts.close(l.body);
    };

    const barrier = b => {
        orient(b);
        const size = b.len + 0.042;

        const put = (type, col, u, y, ySize, wide) =>
            pool[type].put(
                col,
                b.x + u * b.c,
                b.y + y,
                b.z + u * b.s,
                wide,
                ySize,
                size,
                b.a,
                0,
                0,
                0,
                0,
                b.pitch,
            );

        if (b.wall) {
            put('bulk', 0xc2_b5_9f, 0, 0.282, 1.017, 0.413);
            put('steel', 0xf3_eb_df, 0, 0.813, 0.086, 0.519);
            part('trim', hardware, 0, 1.094, 0, 0.081, 0.639, 0.081);
            put('steel', hardware, 0, 1.417, 0.087, 0.089);
            return;
        }

        put('steel', iron, 0, 0.576, 0.266, 0.191);
        put('trim', steel, 0, 0.736, 0.061, 0.215);
        put('steel', 0x79_7b_7c, 0, 0.307, 0.13, 0.127);
        part('steel', 0x92_90_8a, 0, 0.359, 0, 0.155, 0.681, 0.17);
        part('bright', 0xff_3d_19, -0.12 * b.side, 0.565, 0, 0.053, 0.092, 0.218);
    };

    const range = [0.75, 1, 1.22][world.quality];

    const prepare = function* (x, z) {
        pool.begin();
        parts.begin();
        lampSet.reset();
        registry.around(x, z, 373 * range, 'light', illuminate);
        registry.around(x, z, 204 * range, 'street', street);
        registry.around(x, z, 263 * range, 'barrier', barrier);

        if (extra) {
            yield;
            yield* extra.load(x, z, range);
        }

        wires.load(x, z);
        signals.begin();
        registry.around(x, z, 295 * range, 'signal', signals.signal);
        signals.end();
        pool.end();
        extra?.updateSkyline?.(x, z);
        parts.publish();
        lampSet.flush();
    };

    let pending;

    const advance = (immediate = false) => {
        if (!pending) {
            return;
        }

        const until = immediate ? Infinity : performance.now() + 0.59;

        do {
            if (pending.next().done) {
                pending = null;
                return;
            }
        } while (performance.now() < until);
    };

    const load = (x, z, immediate = false) => {
        // finish a previous update on very slow devices, discard it on a camera cut
        if (pending && !immediate) {
            advance(true);
        }

        pending = prepare(x, z);
        advance(immediate);
    };

    const lights = t => {
        wires.update();
        signals.lights(t);
    };

    return {load, advance, lights, pool};
};
