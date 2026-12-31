import {getCourtyardEdgeFrame} from '../../buildings/courtyard-layout.js';

export const entranceOffset = 16.312;
export const studGate = {x: -259.548, z: -4837.462, a: 1.946};

export const vergePosts = [
    [-31.789, 19.933, 2.411, -0.032, 17],
    [23.68, 19.798, 1.976, -0.688, 7],
    [37.687, 12.36, 0.72, -2.047, 2],
    [39.847, 6.219, 0.72, -2.047, 2],
];

export const addLesnyePolyanyPaths = sides => {
    // the wicket beside the gate opens onto the alley to the stables
    sides[2453][1].splice(
        2,
        10,
        -2628,
        -48_421,
        -2602,
        -48_412,
        -2565,
        -48_397,
        -935,
        -47_685,
        -6,
        -47_361,
        236,
        -47_278,
        266,
        -47_243,
        318,
        -47_239,
        371,
        -47_275,
    );
};

export const prepareTerminalGrounds = (
    cityData,
    {estate, frame, block, tileArea, apron, pad, glow},
) => {
    const edge = (id, i) => getCourtyardEdgeFrame(frame, cityData.architecture[id], i);
    const doors = edge(9615, 4);
    apron(doors, -5.214, -0.7, 4.319, 7.77);
    block(doors, 0, 0.919, 3.669, 1.953, 0.447);
    glow(doors, 0, 1.023, 3.282, 0xff_e8_bb);
    const shops = edge(9615, 3);
    apron(shops, -14.169, -0.11, 14.26, 6.42);
    pad(shops, 0.241, 3.329, 0, [false, true, true, false, false, true, false, false, true], 2.723);
    const load = edge(9615, 2);
    apron(load, -12.14, -0.143, 9.122, 5.04);
    block(load, 1.295, 0.778, 7.876, 1.661, 1.274);
    const north = edge(9615, 0);
    apron(north, -7.41, 0, 6.897, 8.371);
    pad(north, -0.433, 3.453, 0, [true, true, false, true], 2.662);
    const gate = estate(studGate);
    block(gate.f, 0, 0, 5.459, 0.768, 2.683, 'rail');

    for (const s of [-1, 1]) {
        block(gate.f, s * 3.989, 0, 0.644, 0.725, 2.731);
        gate.railing(4.23 * s, 0, 16.911 * s, 0, 0x32_77_65, 1.842, 9);
    }

    gate.railing(16.911, 0, 21.46, -1.85, 0x32_77_65, 1.842, 9);

    for (let i = 0; i < 48; i++) {
        const u = ((i % 16) - 7.9) * 4.689 + Math.sin(i * 31.19) * 1.419;
        const v = -3.576 - Math.floor(i / 16) * 8.123 - 2.116 * Math.sin(i * 7.213);
        const [x, z] = gate.f.at(u, v);

        if (
            !cityData.street(x, z, 1.562) &&
            !cityData.houseAt(x, z, 2.012) &&
            !cityData.foot(x, z, 1.439)
        ) {
            gate.tree(u, v, 11.76 + Math.sin(i) * 3.571, i % 5 ? 0 : 4);
        }
    }

    const front = edge(9607, 4);
    const lawn = estate(front);
    const x = entranceOffset;
    tileArea(front, x - 4.857, 0, x + 4.857, 22.89, 1);
    block(front, x, 1.832, 9.282, 3.822, 0.984);
    glow(front, x, 2.272, 3.972, 0xff_ec_d1);
    const connection = edge(9607, 1);
    apron(connection, -6.162, 0.115, 7.673, 20.829);
    block(connection, 0, 0.672, 6.984, 1.423, 0.371);

    for (const [u, v, du, dv, n] of vergePosts) {
        for (let i = 0; i < n; i++) {
            block(front, u + du * i, v + dv * i, 0.081, 0.081, 0.912, 'rail');
        }
    }

    for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            lawn.tree(x + s * (6.327 + i * 0.297), 4.12 + i * 4.415, 7.688 + i * 0.612, 4);
            lawn.plantedBed(x + s * 4.881, 4.804 + i * 5.617, 0.831, 3);
        }
    }

    for (const u of [-31, -24.1, -17.4, -10.26, -3.77, 3.294, 28.856, 34.41]) {
        lawn.tree(u, 12.679 + Math.sin(u) * 2.12, 12.776 + Math.cos(u) * 1.813, 7);
    }
};
