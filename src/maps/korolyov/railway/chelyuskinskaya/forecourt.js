export const privokzalnayaSteps = [-4253.61, -3736.6, 0.4291];

export const prepareChelyuskinskayaCourt = (cityData, {estate, apron, pad, block, frame}) => {
    const {f} = estate({x: -4249.25, z: -3748.07, a: 1.961});
    const pave = (plot, x, z, u, v) => apron(plot, x, z, u, v, -0.024, cityData.plantingCover);
    pave(f, -20.3, -9.6, 6.04, 4.25);
    pad(f, -7.944, -6.162, 0, [true, true, false, true, true, true, true], 2.713);
    const east = estate({x: -4196.55, z: -3701.88, a: 1.982});
    pave(east.f, -12.742, -8.136, 7.13, 3.246);

    // stepped approach to the high bank behind the ticket hall
    const west = frame(...privokzalnayaSteps);
    pave(west, -1.991, -3.293, 4.809, 6.889);
    pave(west, 10.896, -1.933, 25.154, 1.932);
    block(west, 6.485, 0, 3.54, 3.525, 1.426);

    for (const s of [-1, 1]) {
        block(west, 9.669, s * 1.686, 2.883, 0.082, 1.034, 'rail');
    }

    const pair = Array.from({length: 7}, (_, i) => [
        ...west.at(3.469 + Math.sin(i * 3.59) * 0.196, 2.156 + i * 0.686),
        west.a + Math.PI * 0.5 + 0.143 * Math.cos(i * 5.01),
    ]);

    const [x, z] = pair[0];
    const stall = {x, z, a: west.a, k: 1, code: 'rental', seed: 0.282, pair};
    cityData.rentals.push(stall);
    cityData.registry.add('street', stall);
};
