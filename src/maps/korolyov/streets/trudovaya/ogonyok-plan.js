export const prepareOgonyok = (cityData, {estate, frame, block, apron, glow}) => {
    // the barrier belongs to the west aisle. The lane at the hotel is open
    const road = cityData.plan.roads[624];
    const gateDistance = road.length - 9.774;
    const gate = road.at(gateDistance);
    const {f, railing, tree, plantedBed} = estate(frame(gate.x, gate.z, gate.a + Math.PI));
    cityData.workshopGate = f;
    apron(f, -3.645, -14.262, 4.453, 6.491, -0.024, cityData.plantingCover);
    block(f, -3.129, 0.707, 0.477, 0.581, 1.103, 'rail');
    block(f, -3.69, 0.108, 0.103, 2.039, 2.454, 'rail');
    block(f, 3.425, 0.707, 0.149, 0.143, 1.079, 'rail');
    block(f, 3.897, 2.966, 0.102, 0.107, 3.218, 'rail');
    block(f, -5.431, 2.887, 0.102, 0.107, 3.217, 'rail');
    railing(3.425, 0.697, 5.04, 0.777, 0x41_49_48, 2.085, 12);
    railing(-3.166, 1.011, -3.166, 4.247, 0x48_52_46, 0.571);
    railing(-3.166, 4.247, -5.761, 5.599, 0x48_52_46, 0.571);
    glow(f, -3.129, 0.667, 1.239, 0xff_88_26);
    tree(6.182, 2.751, 16.426, 6);
    tree(9.133, 3.727, 15.847, 6);
    tree(11.637, 2.794, 13.151, 6);

    for (let i = 0; i < 8; i++) {
        plantedBed(4.791 + i * 1.229, 2.619 + 0.359 * Math.sin(i), 1.152 + 0.168 * Math.cos(i), 3);
    }

    const office = estate(2347);
    const here = office.f;
    apron(here, -12.945, 11.376, 3.217, 17.373);
    block(here, -5.731, 11.82, 1.675, 0.612, 0.26);
    glow(here, -5.745, 11.679, 2.883);
    office.tree(-10.079, 13.757, 14.875, 6, true);
    office.tree(-9.618, 15.716, 12.753, 0, true);
    office.plantedBed(-9.398, 13.092, 1.019, 2);
    office.plantedBed(-9.977, 13.438, 0.863, 3);
};

export const placeTrudovayaRoadCars = (cityData, park) => {
    const frame = cityData.hotelLane;
    park(...frame.at(4.381, -13.464), frame.a + Math.PI - 0.042, false, -0.024, true, true);
    park(...frame.at(4.388, -21.874), frame.a + 0.011, false, -0.024, true);
};
