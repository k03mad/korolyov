import {rect} from '../../../../core/planar.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

export const leonidovkaSpan = 56.31;
export const leonidovkaHeight = 9.27;
export const leonidovkaFrame = createSiteFrame(-4830.4, -1356.8, 0.594);
export const leonidovkaSupports = [0, 25.89, 41.02, leonidovkaSpan];

const point = (x, z) => leonidovkaFrame.at(x, z).map(t => Math.round(t * 10));

export const addLeonidovkaPaths = sides => {
    sides[413][1].splice(0, 2, ...point(-27.3, 0));

    sides.push(
        [1, [...point(-27.3, 0), ...point(-27.23, -8.6), -48_507, -13_995], 1.28],
        [1, [...point(-27.3, leonidovkaSpan), -48_963, -13_104], 1.36],
    );
};

export const prepareLeonidovkaBridge = cityData => {
    const f = leonidovkaFrame;
    const origin = cityData.land(f.x, f.z);
    const cap = origin + leonidovkaHeight;
    const {add} = cityData;
    const block = (x, z, w, l, h) => add(rect(...f.at(x, z), w, l, f.a), h);

    for (const z of leonidovkaSupports) {
        for (const x of [-1.46, 1.46]) {
            block(x, z, 0.61, 0.72, cap - cityData.land(...f.at(x, z)));
        }
    }

    const [x, z] = f.at(0, leonidovkaSpan / 2);

    cityData.roofs.add(
        {
            x,
            z,
            c: f.c,
            s: f.s,
            a: f.a,
            left: -2.1,
            right: 2.1,
            half: leonidovkaSpan / 2 + 2,
            cap: cap - 1.11,
            overpass: true,
        },
        x,
        z,
        33,
        33,
    );

    for (const v of [0, leonidovkaSpan]) {
        block(-21.86, v, 10.38, 3.55, 3.98);

        for (const u of [-18.89, -10.07]) {
            for (const sign of [-1, 1]) {
                block(u, v + sign * 1.29, 0.42, 0.48, u < -15 ? 3.04 : 6.14);
            }
        }

        for (const u of [-14.04, -5.62]) {
            const [a, b] = f.at(u, v);

            cityData.roofs.add(
                {
                    x: a,
                    z: b,
                    c: f.c,
                    s: f.s,
                    a: f.a,
                    left: -4.3,
                    right: 4.3,
                    half: 1.88,
                    cap: origin + (u < -12 ? 3.18 : 6.42),
                    overpass: true,
                },
                a,
                b,
                8,
                8,
            );
        }
    }
};
