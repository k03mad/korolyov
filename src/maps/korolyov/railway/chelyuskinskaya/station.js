import {createSiteFrame} from '../../landmarks/site-frames.js';
import {buildFootbridgeStairFlight, buildFootbridgeBalustrade} from '../footbridges/stairs.js';

import {privokzalnayaSteps} from './forecourt.js';
import {buildEastOffice, buildStairPavilion} from './pavilions.js';

const buildScreen = (builder, points, colour) => {
    const {box, metal, rod, level, f, ground} = builder;
    let last;

    for (const {x, z} of points) {
        const [u, v] = f.local(x, z);
        const y = ground(u, v);
        box(metal, 0x68_75_7b, u, y + 1.548, v, 0.147, 3.396, 0.146);

        if (last) {
            const [a, b, c] = last;
            const length = Math.hypot(a - u, c - v);
            const angle = Math.atan2(v - c, u - a);
            const slope = Math.atan2(y - b, length);

            const strip = (h, col, height, width) =>
                box(
                    metal,
                    col,
                    (a + u) * 0.5,
                    h + (b + y) * 0.5,
                    (c + v) * 0.5,
                    length + 0.03,
                    height,
                    width,
                    angle,
                    0,
                    slope,
                );

            strip(1.411, colour, 3.447, 0.122);
            strip(0.911, 0xb9_2d_28, 0.372, 0.143);
            strip(3.127, 0x73_7e_7f, 0.092, 0.17);
            level(157);

            for (let i = 1; i < 17; i++) {
                const h = i * 0.18;
                rod(metal, 0x85_87_7d, [a, b + h, c], [u, y + h, v], 0.024);
            }

            level();
        }

        last = [u, y, v];
    }
};

const buildWestEntrance = builder => {
    const {box, matte, ground} = builder;
    const bottom = ground(3.35, 0) + 0.029;
    const top = ground(11.13, 0) + 0.092;
    buildFootbridgeStairFlight(builder, 4.671, bottom, 0, 8.209, top, 3.466, 9);
    box(matte, 0x9e_9d_92, 9.62, top - 0.312, 0, 2.86, 0.607, 3.45);

    for (const s of [-1, 1]) {
        const v = 1.686 * s;
        buildFootbridgeBalustrade(builder, [8.209, top + 0.035, v], [11.051, top + 0.035, v]);

        for (let i = 0; i < 6; i++) {
            box(matte, 0xb7_b9_b6, 8.553 + i * 0.39, top + 0.47, v, 0.03, 1.027, 0.034);
        }
    }
};

export const registerChelyuskinskayaStation = (site, cityData) => {
    site(createSiteFrame(...privokzalnayaSteps), buildWestEntrance, 372, 16);
    const {screens, buildings} = cityData.trains.chelyuskinskayaGrounds;

    for (const {f, w, kind} of buildings) {
        site(
            f,
            kind === 'stairs' ? builder => buildStairPavilion(builder, w) : buildEastOffice,
            471,
            12,
        );
    }

    for (const {points, colour} of screens) {
        const p = points[Math.floor(points.length * 0.5)];

        site(
            createSiteFrame(p.x, p.z),
            builder => buildScreen(builder, points, colour),
            488,
            points.length * 2.08,
        );
    }
};
