import * as T from 'three';

import {mix} from '../../core/planar.js';
import {standard, mesh, surface} from '../../engine/geometry/primitives.js';
import {drawVehicleBadge} from '../exterior/badges.js';
import {steps, span, line, strip, stations, ease} from '../exterior/bodywork.js';

// wrap the units around the quarter panel continuously, from the hatch to the wing
const quarter = (c, s) => {
    const edge = c.ends[1];

    return (u, y, d = 0) => {
        if (u >= 0.931) {
            return c.flank(s, edge + 0.931 - u, y, d);
        }

        const t = Math.max(0, (u - 0.646) / 0.285) * Math.PI * 0.5;
        const x = t ? 0.646 + (c.width(y, edge) - 0.646) * Math.sin(t) : u;
        const p = c.rear(s * x, y, d * Math.cos(t));
        p[0] += s * d * Math.sin(t);
        return p;
    };
};

const rearLights = (c, s, edge, {piano, polish, graphite}) => {
    const end = (u, y, d) => edge(u, y, 0.568 * d);
    const {body, black, rubber, trim, led, lens, optic} = c;

    const wrap = (mat, path, n = 4) =>
        surface(
            body,
            mat,
            stations(path, n).map(([u, b, t, d]) =>
                steps(4, v => end(u, mix(b, t, v), d + 0.0028 * Math.sin(v * Math.PI))),
            ),
        );

    const shell = [
        [0.309, 1.145, 1.164, 0.012],
        [0.314, 1.13, 1.178, 0.014],
        [0.331, 1.123, 1.184, 0.015],
        [0.46, 1.121, 1.185, 0.016],
        [0.495, 1.113, 1.185, 0.016],
        [0.548, 1.078, 1.185, 0.017],
        [0.584, 1.07, 1.185, 0.017],
        [0.674, 1.07, 1.189, 0.016],
        [0.771, 1.072, 1.191, 0.014],
        [0.839, 1.082, 1.193, 0.012],
        [0.885, 1.1, 1.194, 0.011],
        [0.951, 1.129, 1.193, 0.01],
        [1.065, 1.165, 1.191, 0.007],
        [1.098, 1.184, 1.186, 0.003],
    ];

    const panel = stations(shell, 4);
    wrap(piano, shell);

    for (const key of [1, 2]) {
        const rim = d => panel.map(a => end(a[0], a[key], a[3] + d));
        surface(body, black, [rim(-0.018), rim(0.002)]);
        line(body, black, 0.0026, rim(0.002));
        line(body, graphite, 0.0014, rim(0.004));
    }

    wrap(
        lens,
        shell.map(([u, y, t, k]) => [u, mix(y, t, 0.083), mix(y, t, 0.944), k + 0.004]),
    );

    const guide = stations(
        [
            [0.322, 1.15, 1.16],
            [0.328, 1.14, 1.171],
            [0.341, 1.136, 1.172],
            [0.451, 1.135, 1.172],
            [0.649, 1.135, 1.172],
            [0.718, 1.136, 1.172],
            [0.759, 1.138, 1.17],
            [0.775, 1.143, 1.166],
            [0.779, 1.151, 1.161],
        ],
        4,
    );

    const rib = (k, d) => guide.map(([u, y, t]) => end(u, mix(y, t, k), d));

    surface(body, c.reflector, [
        rib(-0.169, 0.022),
        rib(-0.023, 0.026),
        rib(0.5, 0.028),
        rib(1.05, 0.026),
        rib(1.15, 0.023),
    ]);

    surface(body, c.reflectingLens, [
        rib(0.12, 0.027),
        rib(0.39, 0.029),
        rib(0.615, 0.029),
        rib(0.883, 0.027),
    ]);

    line(body, polish, 0.0015, rib(1.09, 0.027));
    line(body, rubber, 0.0023, rib(-0.085, 0.027));

    for (const v of [0.158, 0.829]) {
        surface(body, led, [rib(v - 0.105, 0.029), rib(v, 0.032), rib(v + 0.105, 0.029)]);
        line(body, led, 0.0016, rib(v, 0.032));
    }

    for (const i of [0, guide.length - 1]) {
        const [u, y, t] = guide[i];
        line(body, led, 0.0034, [end(u, y, 0.03), end(u, t, 0.03)]);
    }

    const bank = [
        [0.493, 1.117, 1.119],
        [0.529, 1.097, 1.121],
        [0.554, 1.086, 1.122],
        [0.599, 1.083, 1.123],
        [0.701, 1.084, 1.124],
        [0.763, 1.086, 1.125],
        [0.792, 1.092, 1.124],
        [0.813, 1.114, 1.118],
    ];

    wrap(
        black,
        bank.map(([u, y, t]) => [u, y, t, 0.023]),
    );

    wrap(
        c.whiteLens,
        bank.map(([u, y, t]) => [u, mix(y, t, 0.081), mix(y, t, 0.927), 0.026]),
    );

    const vane = stations(bank, 4);

    for (const [u, y, t] of vane) {
        line(body, lens, 0.00086, [end(u, y, 0.029), end(u + 0.002, t, 0.03)], 4);
    }

    for (let i = 0; i < 3; i++) {
        line(
            body,
            trim,
            0.00119,
            vane.map(([u, y, t]) => end(u, mix(y, t, 0.13 + i * 0.33), 0.03)),
            4,
        );
    }

    line(
        body,
        polish,
        0.00145,
        vane.map(([u, y, t]) => end(u, mix(y, t, 0.807), 0.031)),
    );

    line(
        body,
        c.tailSignal[Number(s > 0)],
        0.0051,
        stations([
            [0.528, 1.117, 0.032],
            [0.649, 1.118, 0.032],
            [0.731, 1.119, 0.032],
            [0.779, 1.118, 0.032],
        ]).map(v => end(...v)),
    );

    wrap(
        optic,
        shell.map(([u, y, t, d]) => [u, y, t, d + 0.022 * ease((1.08 - u) / 0.256)]),
    );

    const seal = steps(18, t => end(0.654 + 0.003 * t, 1.07 + 0.12 * t, 0.038));
    surface(body, piano, [seal, steps(18, t => end(0.654 + 0.003 * t, 1.07 + 0.12 * t, 0.001))]);
    line(body, black, 0.00395, [end(0.654, 1.061, 0.004), ...seal, end(0.657, 1.196, 0.004)]);

    const gap = stations(
        [
            [0.741, 0.601],
            [0.747, 0.622],
            [0.772, 0.641],
            [0.84, 0.654],
            [0.972, 0.657],
            [1.076, 0.654],
        ],
        4,
    );

    line(body, black, 0.0028, [
        ...span(0, 0.596, 21).map(x => end(x, 0.741, 0.004)),
        ...gap.map(([y, x]) => end(x, y, 0.004)),
    ]);

    line(
        body,
        rubber,
        0.0024,
        steps(11, t => end(mix(0.656, 0.675, t), mix(1.191, 1.222, t), 0.004)),
    );

    const joint = steps(17, t =>
        c.flank(
            s,
            1.874 - 0.349 * t,
            1.133 - 0.339 * t - 0.023 * Math.sin(t * Math.PI),
            0.0017 + 0.0057 * t ** 6,
        ),
    );

    line(body, black, 0.00154, joint);
};

const valance = (c, end, {gun, piano, polish, graphite}) => {
    const {body, black, rubber, trim, metal, red, paint} = c;

    const marker = stations(
        [
            [0.572, 0.668, 0.672],
            [0.581, 0.666, 0.688],
            [0.735, 0.665, 0.684],
            [0.782, 0.664, 0.683],
            [0.79, 0.673, 0.676],
        ],
        4,
    );

    const reflector = (v, d) => marker.map(([x, y, u]) => end(x, mix(y, u, v), d));
    surface(body, trim, [reflector(-0.17, 0.003), reflector(0.5, 0.009), reflector(1.17, 0.003)]);

    surface(body, c.reflectingLens, [
        reflector(0.038, 0.008),
        reflector(0.5, 0.011),
        reflector(0.972, 0.008),
    ]);

    line(body, red, 0.0023, reflector(0.58, 0.011));

    const port = (k, d) => {
        const tip = stations(
            [
                [0.508, 0.609, 0.77],
                [0.511, 0.593, 0.783],
                [0.517, 0.581, 0.789],
                [0.558, 0.546, 0.789],
                [0.585, 0.529, 0.784],
                [0.594, 0.531, 0.779],
                [0.599, 0.541, 0.767],
            ],
            3,
        );

        const point = (x, y) => end(0.657 + (x - 0.657) * k, 0.555 + (y - 0.555) * k, d);
        const shape = tip.map(([y, x]) => point(x, y));

        for (const x of span(0.541, 0.767, 9).slice(1, -1)) {
            shape.push(point(x, 0.599));
        }

        for (const [y, , v] of tip.toReversed()) {
            shape.push(point(v, y));
        }

        for (const x of span(0.77, 0.609, 9).slice(1)) {
            shape.push(point(x, 0.508));
        }

        return shape;
    };

    const ferrule = (mat, ...levels) =>
        surface(
            body,
            mat,
            levels.map(([k, d]) => port(k, d)),
        );

    ferrule(paint, [1.229, 0.002], [1.123, 0.013], [1.085, 0.016], [1.025, 0.013]);
    ferrule(gun, [1.032, 0.012], [1.012, 0.02], [0.961, 0.022], [0.876, 0.018], [0.844, 0.008]);
    ferrule(metal, [1.011, 0.019], [0.988, 0.023], [0.957, 0.024], [0.846, 0.018]);
    ferrule(rubber, [0.842, 0.017], [0.819, 0.011], [0.667, 0.007], [0.001, 0.005]);
    line(body, polish, 0.00157, port(0.935, 0.023));

    strip(body, black, end, [
        [0.529, 0.594, 0.754, 0.015],
        [0.539, 0.577, 0.764, 0.013],
        [0.565, 0.568, 0.769, 0.012],
        [0.582, 0.556, 0.761, 0.016],
    ]);

    strip(
        body,
        graphite,
        end,
        [
            [0.521, 0.609, 0.752, 0.018],
            [0.529, 0.598, 0.724, 0.015],
            [0.538, 0.628, 0.686, 0.017],
        ],
        14,
    );

    line(
        body,
        piano,
        0.003,
        span(0.569, 0.754, 16).map(x => end(x, 0.577, 0.014)),
    );

    line(
        body,
        polish,
        0.00189,
        span(0.612, 0.73, 15).map(x => end(x, 0.524 + 0.0024 * Math.sin(x * 69), 0.019)),
    );

    // the bumper steps forward over the two trim rings
    const shelf = (v, d) =>
        span(0, 0.873, 40).map(x => {
            const lip = 0.014 * ease((x - 0.483) / 0.091) - 0.012 * ease((x - 0.71) / 0.104);
            const taper = 1 - ease((x - 0.738) / 0.135);
            return end(x, 0.63 + lip + v * taper, d * taper);
        });

    surface(body, paint, [
        shelf(-0.024, 0.001),
        shelf(-0.009, 0.012),
        shelf(0.006, 0.016),
        shelf(0.021, 0.009),
        shelf(0.022, 0.002),
    ]);

    surface(body, gun, [shelf(-0.007, 0.0145), shelf(0.007, 0.017), shelf(0.018, 0.012)]);
    line(body, polish, 0.0009, shelf(0.011, 0.016).slice(0, -3), 4);
    line(body, piano, 0.00157, shelf(0.02, 0.012).slice(0, -3));

    const corner = (y, d, k = 0) =>
        span(0.318, 0.943, 35).map(x => {
            const lift = k * (ease((x - 0.39) / 0.203) - 0.33 * ease((x - 0.725) / 0.231));
            return end(x, y + lift, d * ease((0.938 - x) / 0.171));
        });

    surface(body, trim, [
        corner(0.321, -0.004, 0.012),
        corner(0.346, 0.006, 0.003),
        corner(0.399, 0.008, -0.024),
        corner(0.444, 0.019, -0.041),
        corner(0.489, 0.012, -0.048),
        corner(0.511, 0.011, -0.05),
        corner(0.53, 0.005, -0.059),
    ]);
};

export const buildUniRear = (c, materials) => {
    const {body, black, trim, rear: b, paint} = c;
    c.reflector = standard(0x50_19_22, 0.47, 0.168);

    for (const s of [-1, 1]) {
        const end = quarter(c, s);
        rearLights(c, s, end, materials);
        valance(c, end, materials);

        drawVehicleBadge(
            c,
            s < 0 ? 'CHANGAN' : 'UNI-S',
            (x, y, d) => b(x + s * 0.517, y + 0.96, d + 0.005),
            s < 0 ? 0.17 : 0.151,
            s < 0 ? 0.023 : 0.03,
            0.176,
            false,
            s < 0 ? 0.059 : 0.292,
        );
    }

    for (const x of [-0.65, 0, 0.65]) {
        const [u, v, w] = b(x, 0.712, 0.003);

        mesh(body, new T.CylinderGeometry(0.0107, 0.01, 0.004, 12), black, u, v, w).rotation.x =
            Math.PI / 2;

        mesh(
            body,
            new T.CylinderGeometry(0.0076, 0.008, 0.004, 12),
            paint,
            u,
            v,
            w + 0.002,
        ).rotation.x = Math.PI / 2;
    }

    strip(
        body,
        trim,
        b,
        [
            [0.332, -0.364, 0.364, 0.003],
            [0.369, -0.437, 0.437, 0.012],
            [0.438, -0.451, 0.451, 0.018],
            [0.505, -0.384, 0.384, 0.016],
            [0.529, -0.349, 0.349, 0.011],
            [0.544, -0.288, 0.288, 0.002],
        ],
        36,
    );

    const meshway = stations([
        [0.419, 0.402, 0.012],
        [0.434, 0.392, 0.019],
        [0.472, 0.356, 0.022],
        [0.488, 0.333, 0.022],
        [0.493, 0.312, 0.019],
    ]);

    strip(
        body,
        black,
        b,
        meshway.map(([y, w, d]) => [y, -w, w, d]),
        31,
    );

    strip(
        body,
        materials.graphite,
        b,
        [
            [0.409, -0.449, 0.449, 0.013],
            [0.42, -0.42, 0.42, 0.023],
            [0.45, -0.387, 0.387, 0.025],
        ],
        29,
    );

    for (const y of [0.458, 0.466, 0.474, 0.482]) {
        const w = 0.357 - (y - 0.458);

        line(
            body,
            materials.gun,
            0.00192,
            span(-w, w, 22).map(x => b(x, y, 0.026)),
            4,
        );
    }

    strip(body, black, b, [
        [0.402, -0.092, 0.092, 0.03],
        [0.409, -0.094, 0.094, 0.035],
        [0.484, -0.052, 0.052, 0.034],
        [0.489, -0.047, 0.047, 0.03],
    ]);

    strip(body, c.reflectingLens, b, [
        [0.412, -0.067, 0.067, 0.041],
        [0.418, -0.071, 0.071, 0.041],
        [0.479, -0.036, 0.036, 0.042],
    ]);

    strip(body, c.stop, b, [
        [0.421, -0.053, 0.053, 0.042],
        [0.426, -0.056, 0.056, 0.043],
        [0.46, -0.032, 0.032, 0.043],
    ]);
};
