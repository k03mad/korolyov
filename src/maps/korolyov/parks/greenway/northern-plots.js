// the three sites beyond the street grid remain visible from the path along the canal
export const northernValves = [
    {id: 15_137, origin: [-5105.19, -5059.85, 0.493], radius: 5.832, height: 10.289},
    {id: 15_138, origin: [-5096.1, -5076.9, -1.077], w: 10.837, l: 9.836, height: 11.491},
    {id: 15_139, origin: [-4160.07, -4064.43, -2.253], radius: 7.564, height: 20.349},
    {id: 15_140, origin: [-4178.25, -4050.23, -0.565], w: 11.787, l: 11.323, height: 12.046},
    {id: 15_141, origin: [-4066.05, -3949.91, -0.781], radius: 7.539, height: 19.832},
    {id: 15_142, origin: [-4085.18, -3932.68, 0.478], w: 12.054, l: 11.943, height: 12.162},
];

export const vodoprovodnayaPost = {
    id: 15_143,
    origin: [-3401.135, -3229.554, -2.47],
    w: 2.397,
    l: 1.946,
    height: 3.353,
};

const outline = ({radius, w, l}) => {
    if (radius) {
        return Array.from({length: 24}, (_, i) => {
            const a = ((i - 0.5) * Math.PI) / 12;
            return [radius * Math.sin(a), -radius * Math.cos(a)];
        });
    }

    const x = w * 0.5,
        z = l * 0.5;

    return [
        [-x, -z],
        [x, -z],
        [x, z],
        [-x, z],
    ];
};

export const addNorthernValvePlots = add => {
    for (const plot of northernValves) {
        add({origin: plot.origin, loop: outline(plot), kind: 7, levels: 2, height: plot.height});
    }

    add({
        origin: vodoprovodnayaPost.origin,
        loop: outline(vodoprovodnayaPost),
        kind: 7,
        height: vodoprovodnayaPost.height,
    });
};
