import {rect, random} from '../../../../core/planar.js';
import {standard, createCanvasTexture} from '../../../../engine/geometry/primitives.js';
import {createSectors, createSectorDisplay} from '../../../../engine/geometry/sectors.js';
import {applyCityLighting} from '../../../../engine/lighting/materials.js';
import {getFootprintBounds} from '../../buildings/footprints.js';
import {addStadiumFields} from '../../districts/pervomaysky/stadium-plan.js';
import {goldenGatesRoofCourtIds} from '../../streets/pionerskaya/golden-gates-13-plan.js';
import {createSiteFrame} from '../site-frames.js';

const venues = new Map([
    [764, ['ВЫМПЕЛ', -1, 52, 81, 12]],
    [1310, ['МЕТАЛЛИСТ', -1, 50, 68, 8]],
    [1186, ['ЧАЙКА', 1, 53, 97, 9]],
]);

const sport = {
    soccer: 0,
    tennis: 1,
    basketball: 2,
    volleyball: 3,
    ice_hockey: 4,
    hockey: 4,
    athletics: 5,
    running: 5,
};

export const stadiumTurnstileFrame = createSiteFrame(-2653, -318, 1.687);

const getFacadeType = (f, i) => {
    if (i === 918 || f.w > 50) {
        return 0;
    }

    if (f.w > 19) {
        return i % 2 ? 2 : 7;
    }

    return 7;
};

export const prepareSportsGrounds = cityData => {
    const {touchRoad, add, registry, occupied, land} = cityData;

    const playingFields = [],
        stadiums = [];

    const reserve = (f, u, v, w, l, h, room = false, a = 0) => {
        const b = rect(...f.at(u, v), w, l, f.a + a);

        if (touchRoad(b) || (room && occupied(b, 0.21))) {
            return false;
        }

        b.site = true;
        add(b, h, h < 2.2 ? 'rail' : 'wall');
        return true;
    };

    const area = (f, i, width, depth, k) => {
        if (
            width < 3 ||
            depth < 3 ||
            i === 810 ||
            i === 1373 ||
            i === 1361 ||
            (i >= 1501 && i <= 1503)
        ) {
            return;
        }

        let variation;

        if (k === 6) {
            variation = i === 1336 ? 3 : (i * 173 + Math.floor(i * 0.694)) % 5;
        } else {
            variation = 0;
        }

        const site = {
            x: f.x,
            z: f.z,
            c: f.c,
            s: f.s,
            a: f.a,
            at: f.at,
            i,
            w: width,
            l: depth,
            k,
            variation,
        };

        if (goldenGatesRoofCourtIds.has(i)) {
            site.deck = cityData.architecture[4].y + cityData.architecture[4].height + 0.043;
        }

        playingFields.push(site);

        if (i === 1336) {
            cityData.playGarden = site;
            reserve(f, -0.264, 0.672, 4.079, 3.865, 4.613);
            reserve(f, -3.597, 0.422, 2.489, 1.216, 1.672);
            reserve(f, 8.269, -0.084, 2.433, 5.924, 2.827);
            reserve(f, -7.725, -2.119, 1.246, 0.798, 1.177);
            reserve(f, -7.721, 1.614, 1.246, 0.798, 1.177);

            for (const s of [-1, 1]) {
                reserve(f, s * 6.094, s * 5.669, 2.364, 0.603, 0.932);
                reserve(f, -0.178, s * 5.697, 4.809, 0.079, 0.709);

                for (let loopIndex = 0; loopIndex < 3; loopIndex++) {
                    reserve(f, s * 9.656, -3.764 + loopIndex * 3.304, 0.136, 0.136, 0.593);
                }
            }

            return;
        }

        if (i === 1038) {
            return;
        }

        if (venues.has(i)) {
            const [name, side, z, w, rows] = venues.get(i);

            const masts = [],
                signs = [];

            stadiums.push({...site, name, side, stand: z, span: w, rows, masts, signs});

            for (let j = 0; j < 8; j++) {
                const d = w / 8;
                reserve(f, (j - 3.5) * d, z * side, d, rows * 0.865 + 2, 9);
            }

            for (const s of [-1, 1]) {
                for (const v of [-1, 1]) {
                    let x;

                    if (i === 1186) {
                        x = 54;
                    } else {
                        x = i === 1310 ? 45.45 : 60;
                    }

                    const t = i === 1186 && v < 0 ? 34.8 : 43.9;

                    for (let offset = 0; offset <= 9; offset += 3) {
                        const u = s * (x + offset);
                        const areaZ = v * t;

                        if (!reserve(f, u, areaZ, 1.38, 1.38, 26, true)) {
                            continue;
                        }

                        const [px, pz] = f.at(u, areaZ);
                        masts.push([u, areaZ]);

                        registry.add('sconce', {
                            x: px,
                            z: pz,
                            y: land(px, pz) + 14.22,
                            tint: 0xd9_ed_ff,
                        });

                        break;
                    }
                }

                for (const d of [6.8, 11.31, 16.3, 1.8]) {
                    const x = s * (width * 0.5 + d);

                    if (!reserve(f, x, 0, 1.134, 9.221, 7.1, true)) {
                        continue;
                    }

                    signs.push(x);
                    break;
                }
            }

            for (const s of [-1, 1]) {
                reserve(f, s * width * 0.485, 0, 1.812, 7.64, 2.51);
            }

            return;
        }

        const items = [];

        const item = (kind, u, v, w, d, h, side = 1) => {
            if (!site.deck && !reserve(f, u, v, w, d, h, true)) {
                return;
            }

            const [x, z] = f.at(u, v);
            items.push({kind, u, v, y: site.deck ?? land(x, z), side});
        };

        if (k === 6) {
            item('slide', 0, 0, 3.717, 2.031, 2.737);

            if (width > 10) {
                item('swing', width * 0.32, 0, 2.631, 1.324, 2.294);
            }

            if (width > 13 && depth > 6) {
                item(
                    variation === 4 ? 'ladder' : 'sand',
                    -width * 0.301,
                    1.097,
                    2.24,
                    2.27,
                    variation === 4 ? 2.54 : 0.421,
                );
            }

            if (width > 16 && depth > 9) {
                item('spring', width * 0.182, -depth * 0.351, 1.281, 0.943, 1.181);

                if (variation === 3 || variation === 1) {
                    item('ladder', -width * 0.19, -depth * 0.31, 2.296, 1.719, 2.54);
                } else {
                    item('spring', -width * 0.206, -depth * 0.35, 1.283, 0.949, 1.154, -1);
                }
            }
        }

        if (depth > 7 && width > 13) {
            for (const side of [-1, 1]) {
                if (k === 0 || k === 4) {
                    item('goal', side * width * 0.462, 0, 1.27, 3.248, 2.18, side);
                }

                if (k === 2) {
                    item('basket', side * width * 0.466, 0, 0.316, 0.329, 3.87, side);
                }

                if (k === 1 || k === 3) {
                    item(
                        'net',
                        0,
                        side * depth * 0.372,
                        0.243,
                        0.243,
                        k === 1 ? 1.179 : 2.409,
                        side,
                    );
                }
            }
        }

        if (items.length > 0) {
            registry.add('play', {...site, items});
        }
    };

    for (const [i, [k, loop, , type]] of cityData.zones.entries()) {
        if (k !== 8 && k !== 9 && k !== 16) {
            continue;
        }

        if (i === 1744) {
            area(createSiteFrame(214.879, -3804.33, 1.646), i, 35.437, 18.603, 4);
            area(createSiteFrame(257.775, -3745.86, 1.693), 7421, 19.588, 10.226, 0);
            continue;
        }

        if (i === 1726) {
            addStadiumFields(area, createSiteFrame);
            continue;
        }

        // площадки вокруг детского сада на Карла Маркса расставлены вместе с верандами
        if (i >= 811 && i <= 816) {
            continue;
        }

        // playgrounds on either side of the preschool entrance paths have their own layout
        if (i === 698 || i === 856) {
            continue;
        }

        // площадки во дворах Малой Комитетской и поле у расписной подстанции
        if (i === 1129 || i === 1132 || i === 1137) {
            continue;
        }

        // площадка между Карла Маркса, 19 и Фрунзе, 18
        if (i === 897) {
            continue;
        }

        // replaced by parking near the music school and a custom play area on the lake
        if (i === 1174 || i === 487) {
            continue;
        }

        // the former field and the dual-use rink on Komitetskaya have their own layout
        if (i === 909 || i === 914) {
            continue;
        }

        // the two play areas between Sadovaya 3 and Trudovaya 2 have individual layouts
        if (i === 901 || i === 902) {
            continue;
        }

        // у гимназии № 9 стадион и площадка за парковкой отрисованы отдельно
        if (i === 1462 || i === 1474 || i === 1491 || i === 1492) {
            continue;
        }

        // both courts at school 20 are rendered inside the new running track
        if (i === 1535 || i === 1536) {
            continue;
        }

        const f = getFootprintBounds(loop);
        const site = createSiteFrame(f.x, f.z, f.a);

        if (i === 1038) {
            const {a, at} = cityData.sharedCourt;
            area(createSiteFrame(...at(30.021, 23.529), a), i, 44.659, 29.639, 6);
            continue;
        }

        if (k === 16) {
            if (f.w > 49 && f.l > 17) {
                area(site, i, f.w, f.l, 5);
            }
        } else if (k === 9) {
            area(site, i, f.w * 0.883, f.l * 0.883, 6);
        } else {
            const look = i === 1082 ? 4 : (sport[type] ?? getFacadeType(f, i));

            area(site, i, f.w, f.l, look);
        }
    }

    if (cityData.sunCourt) {
        const f = cityData.sunCourt;
        area(createSiteFrame(...f.at(23.275, 25.458), f.a), 7412, 22.656, 6.793, 6);
    }

    area(cityData.korolyova11APlayground, 7413, 25.2, 14.46, 6);

    area(createSiteFrame(-4441.824, -1739.348, 0.011), 7414, 24.332, 15.275, 6);
    area(createSiteFrame(-4224.711, -1739.814, Math.PI * 0.5), 7415, 24.418, 21.896, 6);
    const pitch = stadiums.find(s => s.i === 1186);
    area(pitch, -1, 155.3, 79.8, 5);

    for (const u of [-12.6, -7.2, -4.93, 4.93, 7.2, 12.6]) {
        reserve(stadiumTurnstileFrame, u, 0, 0.497, 0.51, 5.1);
    }

    reserve(stadiumTurnstileFrame, -19.21, 0, 8.171, 4.561, 3.494);
    reserve(stadiumTurnstileFrame, 16.809, 0.1, 6.901, 0.794, 3.418);
    cityData.sports = {playingFields, stadiums};
};

const courts = () => {
    const rnd = random(41_786);

    const map = createCanvasTexture(1792, 1344, (ctx, w, h) => {
        ctx.scale(w / 2048, h / 1536);

        const line = (x, y, u, v) => {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(u, v);
            ctx.stroke();
        };

        const ellipse = (x, y, r, d) => {
            ctx.beginPath();
            ctx.ellipse(x, y, r, d, 0, 0, Math.PI * 2);
            ctx.stroke();
        };

        for (let i = 0; i < 12; i++) {
            ctx.save();
            ctx.translate((i % 4) * 512, Math.floor(i / 4) * 512);

            ctx.fillStyle = [
                '#42763b',
                '#628469',
                '#427a74',
                '#9d7460',
                '#8c9389',
                '#9c503a',
                '#668683',
                '#556d61',
            ][i];

            const path = (x, y, ww, hh, r) => {
                ctx.beginPath();
                ctx.roundRect(x, y, ww, hh, r);
            };

            if (i === 5) {
                ctx.scale(1, 2);
                path(1, 1, 510, 254, 127);
                ctx.roundRect(37, 34, 438, 188, 94);
                ctx.fill('evenodd');
                ctx.lineWidth = 0.864;
                ctx.strokeStyle = '#e7e2db';

                for (let j = 1; j < 6; j++) {
                    const a = j * 5.61 + 2;
                    path(a, a, 512 - a * 2, 256 - a * 2, 128 - a);
                    ctx.stroke();
                }

                for (let k = 0; k < 6; k++) {
                    line(141 - k * 3.4, 222 + k * 5, 141 - k * 3.4, 227 + k * 5);
                }

                ctx.restore();
                continue;
            }

            if (i >= 6 || i === 4) {
                path(1, 1, 510, 510, 43);
                ctx.fill();
            } else {
                ctx.fillRect(0, 0, 512, 512);
            }

            ctx.strokeStyle = '#eeeee1';
            ctx.lineWidth = 2.27;

            if (i === 0) {
                ctx.fillStyle = '#bad09c18';

                for (let j = 0; j < 8; j++) {
                    ctx.fillRect(33 + 64 * j, 0, 32, 512);
                }

                ctx.strokeRect(12, 13, 488, 486);
                ctx.lineWidth = 1.712;
                line(256, 14, 256, 498);
                ellipse(256, 256, 41, 62);

                for (const v of [0, 1]) {
                    ctx.save();
                    ctx.translate(v ? 512 : 0, 0);
                    ctx.scale(v ? -1 : 1, 1);
                    ctx.strokeRect(12, 121, 75, 270);
                    ctx.strokeRect(12, 193, 25, 126);
                    ellipse(61, 256, 2, 3);
                    ctx.beginPath();
                    ctx.ellipse(61, 256, 43, 64, 0, -0.911, 0.911);
                    ctx.stroke();
                    ctx.restore();
                }
            } else if (i === 1) {
                ctx.fillStyle = '#527b96';
                ctx.fillRect(78, 81, 356, 350);
                ctx.strokeRect(78, 81, 356, 350);
                ctx.strokeRect(78, 123, 356, 266);
                ctx.strokeRect(155, 123, 202, 266);
                line(155, 256, 357, 256);
                line(256, 68, 256, 444);
            } else if (i === 2) {
                ctx.strokeRect(24, 22, 464, 468);
                line(256, 22, 256, 490);
                ellipse(256, 256, 32, 56);

                for (const x of [24, 488]) {
                    const s = x === 24 ? 1 : -1;
                    ctx.fillStyle = '#b17758';
                    ctx.fillRect(x, 181, s * 83, 150);
                    ctx.strokeRect(x, 181, s * 83, 150);
                    ellipse(x + s * 83, 256, 29, 53);
                    ctx.beginPath();

                    ctx.ellipse(
                        x,
                        256,
                        142,
                        201,
                        0,
                        s === 1 ? -Math.PI * 0.5 : Math.PI * 0.5,
                        s === 1 ? Math.PI * 0.5 : Math.PI * 1.5,
                    );

                    ctx.stroke();
                }
            } else if (i === 3) {
                ctx.fillStyle = '#a3835a';
                ctx.fillRect(56, 65, 400, 382);
                ctx.strokeRect(56, 65, 400, 382);

                for (let j = 0; j < 3; j++) {
                    line(188 + 68 * j, 65, 188 + 68 * j, 447);
                }
            } else if (i === 4) {
                ctx.fillStyle = '#6a8b7b';
                path(8, 8, 496, 496, 57);
                ctx.fill();
                ctx.strokeStyle = '#9d545a';
                ctx.lineWidth = 4;
                line(256, 8, 256, 504);
                ellipse(256, 256, 34, 59);

                for (const x of [89, 423]) {
                    ellipse(x, 132, 34, 59);
                    ellipse(x, 380, 34, 59);
                }
            } else if (i === 6) {
                for (let j = 0; j < 6; j++) {
                    ctx.fillStyle = ['#d68c54', '#be7350', '#5b717d', '#8b9974'][j % 4];
                    ctx.beginPath();
                    ctx.arc(93 + 323 * rnd(), 107 + 280 * rnd(), 34 + rnd() * 58, 0, 6.283);
                    ctx.fill();
                }
            } else if (i >= 8) {
                // poured rubber with contrasting areas for ball games, hopscotch or the sandpit
                ctx.save();
                path(1, 1, 510, 510, 35);
                ctx.clip();
                ctx.fillStyle = ['#a45c4d', '#4d7262', '#b49064', '#828994'][i - 8];
                ctx.fillRect(0, 0, 512, 512);

                const disk = (x, y, r, d, color) => {
                    ctx.fillStyle = color;
                    ctx.beginPath();
                    ctx.ellipse(x, y, r, d, 0, 0, Math.PI * 2);
                    ctx.fill();
                };

                if (i === 8) {
                    disk(463, 471, 147, 218, '#dd9c55');
                    disk(196, 106, 211, 217, '#7c3d36');
                    disk(116, 73, 71, 142, '#c67e53');
                    disk(378, 146, 42, 71, '#628b87');
                    ctx.strokeStyle = '#e7d2a3';
                    ctx.lineWidth = 4;

                    for (let j = 0; j < 4; j++) {
                        ellipse(378, 146, 53 + j * 12, 89 + j * 18);
                    }
                } else if (i === 9) {
                    ctx.fillStyle = '#457c85';
                    ctx.fillRect(0, 0, 180, 512);
                    disk(251, 241, 164, 309, '#447a75');
                    disk(0, 152, 123, 246, '#31596b');

                    for (let j = 0; j < 7; j++) {
                        const two = j === 1 || j === 4 || j === 6;

                        for (const s of two ? [-1, 1] : [0]) {
                            const x = 52 + 36 * j,
                                y = 396 + s * 28;

                            ctx.fillStyle = ['#d29e4a', '#a7aa76', '#df8771'][(j + 1) % 3];
                            ctx.fillRect(x - 16, y - 26, 32, 52);
                            ctx.strokeStyle = '#c9d8bf';
                            ctx.strokeRect(x - 18, y - 28, 36, 56);
                        }
                    }
                } else if (i === 10) {
                    ctx.fillStyle = '#d3b983';
                    path(22, 25, 468, 462, 21);
                    ctx.fill();

                    for (let j = 0; j < 1313; j++) {
                        const x = 33 + rnd() * 446,
                            y = 36 + rnd() * 442;

                        ctx.fillStyle = j % 2 ? '#875e373a' : '#ffeeaa45';
                        ctx.fillRect(x, y, 1 + rnd() * 3, 1 + rnd() * 4);
                    }
                } else {
                    ctx.fillStyle = '#344e60';
                    path(21, 24, 470, 461, 41);
                    ctx.fill();
                    ctx.strokeStyle = '#eee9e4';
                    ctx.lineWidth = 3;

                    for (let j = 0; j < 3; j++) {
                        ellipse(261, 268, 22 + j * 48, 37 + j * 84);
                    }

                    disk(134, 127, 33, 54, '#d7ad49');
                    disk(311, 196, 16, 24, '#ae533a');
                    disk(320, 459, 45, 71, '#388691');

                    for (let j = 0; j < 42; j++) {
                        disk(43 + rnd() * 419, 48 + rnd() * 413, 2, 3, '#f3d9a1');
                    }
                }

                ctx.restore();
            }

            ctx.restore();
        }
    });

    map.anisotropy = 6;
    return map;
};

let areas;

const paint = cityData => {
    const list = createSectors(334);

    for (const p of cityData.sports.playingFields) {
        if (p.i === 49) {
            continue;
        }

        const {w, l, x, z, c, s, k, variation} = p;
        const print = variation ? 7 + variation : k;
        const nw = Math.ceil(w / 8);
        const nl = Math.ceil(l / 8);

        list.add(x, z, ({vertex, quad}) => {
            const points = [];

            for (let j = 0; j <= nl; j++) {
                for (let i = 0; i <= nw; i++) {
                    const u = i / nw,
                        v = j / nl;

                    const xx = x + w * (u - 0.5) * c - l * (v - 0.5) * s,
                        zz = z + w * (u - 0.5) * s + l * (v - 0.5) * c;

                    const h = p.deck ?? cityData.land(xx, zz) - (k === 5 ? 0.049 : 0.027);

                    const index = vertex(
                        xx,
                        h,
                        zz,
                        0,
                        1,
                        0,
                        ((print % 4) + 0.002 + 0.996 * u) * 0.25,
                        1 - (Math.floor(print / 4) + 0.003 + 0.994 * v) / 3,
                    );

                    const t = points.length;

                    if (i && j) {
                        quad(index, points[t - nw - 1], points[t - 1], points[t - nw - 2]);
                    }

                    points.push(index);
                }
            }
        });
    }

    return list.finish();
};

export const paintSportsGrounds = (world, cityData) => {
    const map = courts();

    const surface = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.012, 0.879, {map, alphaTest: 0.47}),
        'sports',
    );

    const base = surface.onBeforeCompile;

    surface.onBeforeCompile = (shader, r) => {
        base(shader, r);
        shader.uniforms.playTurf = {value: world.lawnMap};

        shader.fragmentShader = `uniform sampler2D playTurf;\n${shader.fragmentShader.replace(
            '#include <map_fragment>',
            `#include <map_fragment>
        vec3 fleck=texture2D(playTurf,vRoadWorld.xz*.281).rgb;
        diffuseColor.rgb*=.812+.571*fleck;`,
        )}`;
    };

    return createSectorDisplay(world, world.floor, (areas ??= paint(cityData)), surface, 561);
};
