export const playCentre = [265.218, 253.036];
export const playBounds = [-11.234, -7.797, 11.241, 7.793];

export const playEdges = draw => {
    const [x, z, u, v] = playBounds;
    draw(x, z, -9.376, z);
    draw(-7.015, z, u, z);
    draw(x, z, x, 3.664);
    draw(x, 5.972, x, v);
    draw(x, v, 7.594, v);
    draw(9.862, v, u, v);
    draw(u, z, u, v);
};

export const equipment = [
    ['towers', -0.301, -1.317, 7.814, 1.56, 4.062],
    ['slide', 0.034, 0.635, 0.809, 2.527, 1.434],
    ['chute', 4.683, -0.035, 2.631, 0.819, 1.438],
    ['steps', -3.434, 0.275, 0.83, 1.811, 1.986],
    ['swings', 8.396, -4.43, 3.821, 1.859, 2.669],
    ['bars', -7.73, 1.254, 4.055, 0.456, 2.434],
    ['wheel', 8.628, 1.837, 2.097, 2.092, 2.312],
    ['seesaw', -5.643, 5.34, 3.224, 0.613, 1.282],
];

export const prepareFrunzePlayground = (
    cityData,
    {f, tree, bench, plantedBed},
    {frame, block, apron, path},
) => {
    const garden = frame(...f.at(...playCentre), f.a);
    apron(garden, ...playBounds, -0.024, cityData.plantingCover);

    playEdges((x, z, u, v) =>
        block(
            garden,
            (x + u) * 0.5,
            (z + v) * 0.5,
            Math.abs(u - x) + 0.05,
            Math.abs(v - z) + 0.05,
            0.637,
            'rail',
        ),
    );

    for (const [kind, x, z, w, d, h] of equipment) {
        block(garden, x, z, w, d, h, kind === 'towers' ? 'wall' : 'rail');
    }

    path(f, 273.929, 260.684, 273.961, 271.857, 1.609, 1);
    bench(270.116, 259.615, Math.PI);
    bench(266.538, 259.638, Math.PI);

    for (const [x, z, h] of [
        [243.433, 240.556, 16.477],
        [247.335, 243.887, 16.584],
        [246.478, 251.377, 13.946],
        [248.339, 258.792, 13.841],
        [253.647, 235.741, 16.448],
        [258.177, 241.618, 13.438],
        [264.829, 237.429, 15.748],
        [270.133, 241.133, 17.093],
        [275.659, 234.883, 13.413],
        [283.118, 235.842, 16.433],
        [281.739, 243.112, 13.541],
        [279.789, 250.763, 14.427],
        [285.583, 253.725, 12.732],
        [278.867, 259.399, 16.491],
        [260.069, 262.097, 13.814],
        [276.633, 264.297, 13.718],
    ]) {
        tree(x, z, h);
    }

    for (const x of [251.11, 254.886, 263.421, 272.138, 280.216]) {
        plantedBed(x, 232.739, 1.375, 2);
    }

    for (const z of [239.214, 246.063, 252.947, 256.628]) {
        plantedBed(287.416, z, 1.267, 2);
    }
};
