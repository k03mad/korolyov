// the low ends of both staircases face the seats under the long canopy
export const prepareNorthUnderpass = (cityData, {frame, block, glow}) => {
    cityData.podlipkiStairs = [2597, 2598].map(id => {
        const building = cityData.architecture[id];
        const f = frame(building.x, building.z, building.a + (id === 2598 ? Math.PI : 0));
        const half = building.w * 0.5 - 0.545;
        const radius = building.l * 0.5 - 0.397;
        block(f, 0, 0, 2 * half + 0.143, 2 * radius + 0.184, 3.407);
        glow(f, 0.613 - half, 0, 2.553, 0xff_f1_ce);
        return {f, half, radius};
    });

    const seats = [];
    const axis = cityData.podlipki;

    for (const dir of [-1, 1]) {
        for (const lane of [-1, 1]) {
            const x = 76.29 + dir * 4.68;
            const z = -32.211 + lane * 1.418 - dir * 0.088;
            seats.push([x, z]);
            block(axis, x, z, 5.787, 0.634, 0.46, 'wall', -0.019);

            for (const end of [-1, 1]) {
                block(axis, x + end * 2.844, z - end * 0.054, 0.49, 0.49, 0.684);
            }
        }
    }

    cityData.podlipkiSeats = seats;
};
