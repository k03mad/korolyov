import {rect} from '../../../../../core/planar.js';

const {PI} = Math;

export const bolshevoWashBayPose = [-312.27995, -1447.86984, 2.361376];

export const rollShop = {x: 0.317, z: -7.623, width: 14.018, depth: 10.434};

// начало каждой системы координат находится на линии ворот
export const workshops = [
    {
        x: 16.443,
        z: 2.77,
        a: -0.866,
        width: 8.836,
        depth: 8.211,
        h: 5.017,
        rise: 0.568,
        door: -0.784,
        bays: [
            [-3.157, 'tools'],
            [1.859, 'wash'],
        ],
    },
    {
        x: 3.282,
        z: 7.054,
        a: -PI * 0.5,
        width: 8.486,
        depth: 9.974,
        h: 4.875,
        rise: 0,
        door: 2.398,
        bays: [[-0.219, 'car']],
    },
    {
        x: 7.1086,
        z: 14.8305,
        a: -2.396,
        width: 10.417,
        depth: 8.472,
        h: 3.542,
        rise: 0.552,
        door: 0,
        bays: [
            [-2.581, 'open'],
            [2.62, 'open'],
        ],
    },
];

export const getBayHalfWidth = kind => (kind === 'tools' ? 0.879 : 1.482);

export const visitGarageWalls = ({width, bays}, visit) => {
    let edge = -width * 0.5;

    for (const [x, kind] of bays) {
        const half = getBayHalfWidth(kind);
        visit(edge, x - half);
        edge = x + half;
    }

    visit(edge, width * 0.5);
};

const at = ({x, z, a}, u, v) => [
    x + Math.cos(a) * u - Math.sin(a) * v,
    z + Math.sin(a) * u + Math.cos(a) * v,
];

const [yardX, yardZ, yaw] = bolshevoWashBayPose;
const yard = {x: yardX, z: yardZ, a: yaw};

const workshopCorner = (shop, side, v = 0) => at(shop, side * shop.width * 0.5, v);

export const getBolshevoWorkshopOutline = () => {
    const [wash, body, rear] = workshops;

    return [
        [rollShop.x - rollShop.width * 0.5, rollShop.z],
        [rollShop.x + rollShop.width * 0.5, rollShop.z],
        workshopCorner(wash, 1, -wash.depth),
        workshopCorner(wash, 1),
        workshopCorner(wash, -1),
        workshopCorner(wash, -1, -wash.depth),
        [rollShop.x + rollShop.width * 0.5, rollShop.z + rollShop.depth],
        workshopCorner(body, 1),
        workshopCorner(body, -1),
        workshopCorner(rear, -1),
        workshopCorner(rear, -1, -rear.depth),
        workshopCorner(rear, 1, -rear.depth),
        [body.x - body.depth, 17.517],
    ].flatMap(([u, v]) => at(yard, u, v).map(k => k * 10));
};

export const addBolshevoWorkshopWalls = (building, add) => {
    const wall = (u, v, w, l, angle, height) => {
        const shape = rect(...at(yard, u, v), w, l, yaw + angle);
        shape.house = building;
        add(shape, height);
    };

    wall(rollShop.x, rollShop.z + rollShop.depth * 0.5, rollShop.width, rollShop.depth, 0, 3.813);
    wall(-4.581, 14.407, 4.222, 6.22, 0, 3.218);
    const [wash] = workshops;
    wall(...at(wash, 3.994, 0.895), 1.013, 1.456, wash.a, 1.018);
    wall(...at(wash, 4.728, -1.288), 0.524, 2.072, wash.a, 1.067);
    wall(10.188, -6.771, 5.975, 0.137, 0.289, 1.643);

    for (const shop of workshops) {
        const {width, depth, bays, h} = shop;
        const partition = (u, v, w, l, height = h) => wall(...at(shop, u, v), w, l, shop.a, height);

        // границы открытых боксов проходят по косякам и задней стене
        visitGarageWalls(shop, (left, right) =>
            partition((left + right) * 0.5, -depth * 0.5, right - left, depth),
        );

        partition(0, -(depth + 6.826) * 0.5, width, depth - 6.826);

        for (const [u, kind] of bays) {
            if (kind === 'car') {
                partition(u, -3.566, 1.81, 4.267, 1.574);
            } else if (kind === 'tools') {
                partition(u, -1.325, 1.716, 2.45, 1.497);
            }
        }
    }
};
