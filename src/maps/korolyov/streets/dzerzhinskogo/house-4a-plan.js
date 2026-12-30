// the passage in the ground floor of 4A joins two existing courtyard drives
export const dzerzhinskogo4AArch = {
    id: 5631,
    left: 5.355,
    right: 9.633,
    front: -7.717,
    back: 6.462,
    roof: 3.713,
    lights: [-5.195, -0.731, 3.824],
};

export const connectDzerzhinskogoYards = links => {
    const approach = [-7174, -9044],
        court = [-7122, -8708];

    const insert = (id, pt) => {
        const road = links[id];
        road[5].splice(4, 0, ...pt);
        road[6] = [0, 2, road[5].length / 2 - 1];
    };

    insert(2162, approach);
    insert(2152, court);
    links.push([0, 0, 34, 1, 64, [...approach, ...court], [0, 1]]);
};

const sign = (x, z) => [x * 0.402 + z * 0.915, -x * 0.915 + z * 0.402];

export const prepareDzerzhinskogo4AYard = (
    cityData,
    {estate, block, glow, pave, apron, tiles, path},
) => {
    const {f} = estate(dzerzhinskogo4AArch.id);
    const {left, right, front, back} = dzerzhinskogo4AArch;
    const {road} = cityData.plan.near(...f.at((left + right) * 0.5, 0), r => r.arch);
    cityData.portal = {...f, y: cityData.land(f.x, f.z), road};

    for (const s of [-1, 1]) {
        const x = s > 0 ? right + 0.17 : left - 0.17;
        block(f, x, (back + front) * 0.5, 0.34, back - front);
    }

    for (const z of dzerzhinskogo4AArch.lights) {
        const x = (left + right) * 0.5;

        glow(
            f,
            x,
            z,
            cityData.portal.y + dzerzhinskogo4AArch.roof - cityData.land(...f.at(x, z)) - 0.247,
            0xff_e6_c6,
        );
    }

    block(f, 2.067, 7.143, 1.346, 1.383, 0.616);

    const x = -8.55,
        z = -3.124;

    const space = (u, v) => {
        const [a, c] = sign(u, v);
        return [x - a, z - c];
    };

    const theta = Math.atan2(0.915, -0.402);
    block(f, ...space(-3.124, 1.922), 1.321, 3.769, 0.974, 'wall', theta);
    block(f, ...space(2.916, 0.643), 4.193, 1.361, 0.877, 'wall', theta);
    glow(f, ...space(-2.836, 0.973), 3.051, 0xaf_fe_cc);
    glow(f, ...space(2.398, 0.921), 3.17, 0xcc_ed_ff);
    apron(f, -4.24, 6.115, 10.612, 17.989, -0.049);
    apron(f, 4.234, -15.733, 10.86, -7.16, -0.042);

    tiles(
        f,
        [
            [-9.854, -14.698],
            [5.049, -14.347],
            [5.049, -7.73],
            [-9.854, -7.73],
        ],
        false,
        -0.039,
    );

    tiles(
        f,
        [
            [-16.374, -14.877],
            [-9.854, -14.698],
            [-9.852, 1.973],
            [-16.627, -0.546],
        ],
        false,
        -0.038,
    );

    path(f, -13.051, 1.023, -11.119, -13.718, 3.938);
    pave(f, left, front, right, back, 6);
};
