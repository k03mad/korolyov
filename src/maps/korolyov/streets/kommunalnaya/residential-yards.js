import {random} from '../../../../core/planar.js';

const {PI} = Math;

const residentialCourt = (cityData, kit, id, n, side = 1) => {
    const {estate, hedge, path, pave, apron, pad} = kit;
    const b = cityData.architecture[id];
    const {f, porch, tree, bench, plantedBed, railing} = estate(id, id === 112 ? 0 : PI);
    const shallow = id === 5629;
    const brick = id === 3191 || id === 5619;
    const d = b.l * 0.5;
    const w = b.w * 0.5;
    const step = b.w / n;
    const rnd = random(3584 + id);
    const outer = side > 0 ? -1 : 1;
    const door = side * d;
    const where = z => door + z * side;
    const walk = shallow ? 3.311 : 4.578;

    if (n > 1) {
        path(
            f,
            -w + 0.516,
            where(walk),
            w - (id === 111 ? 6.168 : 0.566),
            where(walk),
            shallow ? 1.204 : 1.877,
        );
    }

    for (let i = 0; i < n; i++) {
        const u = (i + 0.5 - n * 0.5) * step;
        porch(u, door, side > 0 ? 0 : PI);

        let buildingOffset;

        if (brick) {
            buildingOffset = 7.578;
        } else if (shallow) {
            buildingOffset = 5.557;
        } else {
            buildingOffset = id === 3163 ? 17.236 : 7.446;
        }

        path(f, u, where(2.986), u, where(buildingOffset), shallow ? 2.379 : 2.411);

        for (const s of [-1, 1]) {
            const x = u + 4.338 * s;

            if (!shallow && !(id === 112 && s < 0)) {
                bench(x, where(3.094), side > 0 ? PI : 0);
            }

            for (let j = 0; j < 3; j++) {
                plantedBed(
                    u + s * (4.072 + j * 1.401),
                    where(shallow ? 1.915 : 1.858),
                    0.669 + 0.503 * rnd(),
                    1 + ((i + j) % 3),
                );
            }

            tree(u + s * 7.54, where(2.777), 7.012 + rnd() * 3.615, i % 2 ? 3 : 6);

            if (!shallow && n > 1) {
                const edge = u + s * (id === 3163 && i === 3 && s === 1 ? 4.186 : 7.318);

                railing(
                    u + s * 2.293,
                    where(1.047),
                    edge,
                    where(1.047),
                    brick ? 0x58_6b_4d : 0x9e_47_35,
                    0.451,
                );
            }
        }

        const bounds = outer * (d + 3.073);
        let cap;

        if (id === 111) {
            cap = 6.071;
        } else if (id === 3163) {
            cap = 5.549;
        } else {
            cap = shallow ? 4.741 : 3.553;
        }

        const garden = d + cap;

        if (!brick && id !== 112) {
            hedge(f, u - step * 0.392, bounds, u + step * 0.392, bounds, 0.819 + i * 0.032, 11);
        }

        if (id === 112) {
            continue;
        }

        for (let k = 0; k < 4; k++) {
            const v = d + cap + (k % 2 ? 1.461 : 0);
            const x = u + (k - 1.6) * step * 0.211;

            if (k % 2 === 0 || brick) {
                tree(
                    x,
                    v * outer,
                    (brick ? 10 : 12.41) + rnd() * 6.68,
                    k === 0 ? 6 : 3,
                    false,
                    true,
                );
            }

            plantedBed(x + 0.716, (garden - 1.147 + rnd()) * outer, 0.886 + rnd() * 0.578, k % 3);
        }

        if (id === 111 || id === 3163) {
            tree(u + 6.519, (d + 9.776) * outer, 13.775 + 5.623 * rnd(), 6, false, true);
            tree(u - 3.231, (d + 10.042) * outer, 13.836 + 6.773 * rnd(), 0, false, true);
        }
    }

    if (brick) {
        apron(f, -w - 2.154, d + 6.946, w + 2.118, d + 11.941);

        for (let i = 0; i < n; i++) {
            const x = (i + 0.5 - n * 0.5) * step;

            pad(
                f,
                x + 0.917,
                d + 14.798,
                PI,
                Array.from(i % 2 ? '11001' : '01111', c => c === '1'),
            );

            tree(x - 7.149, d + 14.144, 12.743 + rnd() * 5.552, 3);
            tree(x + 6.135, d + 21.141, 13.659 + rnd() * 7.031, 6);
        }
    }

    if (id === 3163) {
        for (let i = 0; i < 4; i++) {
            const x = (i - 1.5) * step;
            tree(x - 4.274, -12.724, 10.736 + rnd() * 4.772, i % 2 ? 3 : 6);

            if (i) {
                tree(x + 5.456, -12.487, 13.734 + rnd() * 2.442, 6);
            }

            if (i < 3) {
                let padPattern;

                if (i === 0) {
                    padPattern = '1011';
                } else {
                    padPattern = i === 1 ? '0110' : '1101';
                }

                pad(
                    f,
                    x + 9.564,
                    -17.172,
                    PI,
                    Array.from(padPattern, c => c === '1'),
                );
            }
        }

        path(f, -w + 1.092, -10.475, -w - 6.187, -14.761, 2.486);
        path(f, w - 1.058, -10.475, w + 6.964, -12.543, 2.735);
        apron(f, -27.137, -21.741, 27.873, -19.619);
    }

    if (id === 5629) {
        for (const [x, z] of [
            [39.021, -1.058],
            [5.53, 1.314],
            [33.148, -2.613],
        ]) {
            tree(x, -12.374 + z, 9.174 + rnd() * 5.832, 3);
        }

        pave(f, -w, 6.449, w, 10.311);
    }
};

export const prepareKommunalnayaYards = (cityData, kit) => {
    const {apron, estate, entry, path, block} = kit;
    const {f} = estate(3200, PI);
    residentialCourt(cityData, kit, 3191, 2);
    residentialCourt(cityData, kit, 5619, 4);
    residentialCourt(cityData, kit, 5629, 5);
    residentialCourt(cityData, kit, 111, 3);
    residentialCourt(cityData, kit, 112, 1);
    residentialCourt(cityData, kit, 3163, 4, -1);
    apron(f, -164.667, 96.9, -146.427, 101.714);
    apron(f, -148.828, 93.994, -134.815, 98.786);
    entry(1214, -1, 173.224, 178.693);
    entry(1214, 1, 175.932, 181.627);
    apron(f, -65.423, 93.663, -58.146, 98.991);
    apron(f, -61.883, 63.371, -56.668, 98.365);
    entry(1229, 1, 94.382, 100.716);
    path(f, -42.918, 101.169, -52.578, 104.978, 2.293);
    path(f, -52.578, 104.978, -55.638, 69.879, 2.414);
    // standard on the approach to the old industrial crossing
    block(f, -154.313, 48.36, 0.134, 0.134, 3.349, 'rail', -0.226);
    block(f, -168.486, 38.484, 0.134, 0.134, 3.349, 'rail', -0.226);
};
