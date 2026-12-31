import {getCourtyardEdgeFrame} from '../../../buildings/courtyard-layout.js';

export const posts = {
    3: [-7.833, -4.531, -1.512, 1.473, 4.81, 8.483],
    4: [
        -28.789, -25.362, -21.719, -17.981, -14.203, -10.511, -6.92, -3.372, 0.144, 3.713, 7.303,
        10.867, 14.428, 17.963, 21.567, 25.162, 28.755,
    ],
    5: [-9.599, -5.644, -1.681, 2.053, 5.863, 8.892],
};

export const entries = {
    3: [-0.173],
    4: [-27.076, -8.715, 12.648, 26.958],
    5: [0.183],
};

export const services = [
    {door: -6.166, stairs: -3.025, landing: -4.709, w: 6.11, tint: 0xd9_c6_ad},
    {door: 6.616, stairs: 3.139, landing: 4.974, w: 7.034, tint: 0xe9_b3_68},
];

export const outerDoor = -8.392;

export const prepareArcades = (cityData, {estate, frame, block, glow, apron}) => {
    const edge = i => getCourtyardEdgeFrame(frame, cityData.architecture[2587], i);
    const {f} = estate(2587, Math.PI);
    const pave = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    pave(-29.957, -4.153, 31.415, 1.968);
    pave(-29.911, 1.896, -22.374, 18.384);
    pave(-23.951, 1.84, 15.587, 7.993);
    pave(-22.794, 7.924, -17.879, 17.792);
    pave(15.532, 1.861, 31.414, 5.416);
    pave(19.271, 5.326, 31.471, 17.785);
    pave(27.837, 17.67, 31.948, 23.449);

    for (const i of [3, 4, 5]) {
        const face = edge(i);

        for (const x of entries[i]) {
            block(face, x, 0.612, 2.083, 1.219, 0.312);
            glow(face, x, 0.597, 2.71);
        }

        for (const x of posts[i]) {
            block(face, x, 1.198, 0.476, 0.487, 3.823);

            if (i !== 3) {
                block(face, x, 1.137, 1.038, 0.763, 0.234);
            }
        }
    }

    const inner = edge(3);

    for (const {door, stairs, landing, w} of services) {
        block(inner, landing, 0.803, w, 1.606, 0.653);
        block(inner, stairs, 2.092, 2.141, 0.982, 0.481);
        glow(inner, door, 0.625, 2.729);
    }

    const east = edge(1);
    block(east, outerDoor, 1.397, 3.437, 2.794, 0.684);
    block(east, -0.336, 0.696, 1.817, 1.419, 1.383);
    glow(east, outerDoor, 0.857, 2.808);
};
