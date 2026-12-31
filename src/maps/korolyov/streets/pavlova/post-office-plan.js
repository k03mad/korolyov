export const postDoor = -9.803;
export const serviceDoor = 4.197;
export const officeDoor = 18.211;
export const southDoor = -1.251;
export const northDoor = 0.668;

export const preparePostOfficeWalk = (cityData, {estate, apron, block, path, glow}) => {
    const {f, plantedBed, tree} = estate(2334, Math.PI);
    const pave = (x, z, u, v) => apron(f, x, z, u, v, -0.024, cityData.plantingCover);
    // the footpath between the two forecourts skirts the shallow entrance ramps
    pave(-37.874, 7.19, 37.429, 12.817);
    pave(-37.899, -7.684, -33.538, 10.192);
    pave(-49.441, -3.614, -40.916, 6.771);
    pave(33.524, -10.052, 43.289, 10.71);
    pave(38.304, -6.147, 45.774, 9.697);
    path(f, -36.693, 11.02, 36.896, 11.02, 2.451, 3);
    path(f, 36.894, 11.028, 36.894, -9.084, 1.874, 3);
    path(f, 36.893, 0.938, 43.817, 0.938, 1.475, 3);
    path(f, -36.369, -7.663, -36.369, 11.056, 1.272, 3);

    // use a separate alignment for the dirt track among the old birches
    const points = [
        [-36.939, 21.651],
        [-26.367, 24.146],
        [-12.483, 25.525],
        [9.772, 25.96],
        [22.638, 27.761],
        [29.952, 27.06],
        [33.643, 24.951],
        [35.557, 18.733],
        [36.889, 11.036],
    ];

    for (let i = 1; i < points.length; i++) {
        path(f, ...points[i - 1], ...points[i], 1.463, 2);
    }

    block(f, postDoor, 8.361, 2.247, 2.271, 0.154);
    block(f, postDoor - 1.446, 7.706, 0.398, 0.331, 0.69, 'rail');
    block(f, serviceDoor, 7.996, 1.817, 1.513, 0.24);
    block(f, officeDoor, 8.333, 2.611, 2.228, 0.267);
    block(f, 34.672, -southDoor, 2.215, 2.594, 0.269);
    block(f, -34.598, northDoor, 2.008, 2.616, 0.51);

    glow(f, postDoor, 8.044, 3.126);
    glow(f, serviceDoor + 0.88, 7.472, 2.514);
    glow(f, officeDoor, 8.361, 2.848);
    glow(f, 34.511, -southDoor, 2.814);
    glow(f, -34.446, northDoor, 2.868);

    for (const [x, z, h, k] of [
        [-32.718, 19.262, 14.712, 0],
        [-34.171, 14.611, 14.42, 2],
        [-25.829, 21.319, 12.779, 3],
        [-15.426, 14.679, 13.191, 0],
        [1.281, 20.164, 16.42, 2],
        [30.218, 15.822, 15.315, 0],
        [32.431, 20.758, 11.209, 3],
        [34.842, 30.526, 13.739, 0],
        [9.592, 30.778, 15.568, 6],
        [-8.964, 29.45, 17.844, 0],
        [-22.785, 28.281, 13.362, 2],
    ]) {
        tree(x, z, h, k);
    }

    for (let i = 0; i < 34; i++) {
        const x = -33.233 + i * 1.988;

        if (Math.abs(x - postDoor) < 1.956 || Math.abs(x - officeDoor) < 1.491) {
            continue;
        }

        plantedBed(x, 13.342 + Math.sin(i * 2.489) * 0.178, 0.836 + Math.cos(i * 0.794) * 0.213, 0);
    }
};

export const placePostOfficeCars = ({architecture}, park, frame, atCorner = false) => {
    const b = architecture[2334];
    const f = frame(b.x, b.z, b.a + Math.PI);

    if (atCorner) {
        park(...f.at(-46.183, 4.963), f.a + Math.PI / 2, false, -0.024, true, true);
        return;
    }

    for (const z of [-1.478, 1.395]) {
        park(...f.at(-45.24, z), f.a + Math.PI / 2 + z * 0.011, false, -0.024, true);
    }

    for (const z of [-5.793, -3.127, 4.236, 6.946]) {
        park(...f.at(40.235, z), f.a + Math.PI / 2 + Math.sin(z) * 0.024, false, -0.024, true);
    }
};
