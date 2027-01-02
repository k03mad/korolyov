import {rect} from '../../../../../core/planar.js';

export const storey = 2.891;
export const sillBase = 0.957;
export const courtOrigin = [-1000, -1450, 0];

// от четвёртого подъезда к первому, границы по x и z и число этажей
export const southSections = [
    [-41, -19.5, -8.4, 4.2, 10],
    [-19.5, 2.1, -8.4, 4.2, 10],
    [2.1, 24.3, -6.3, 7.8, 8],
    [24.3, 46.6, -7, 7.8, 5],
];

export const annexTruck = [-66.229, -1.623, -0.041];
export const porchWidth = 3.82;
export const porchDepth = 1.64;
export const apronDepth = 1.927;

export const forEachPorch = draw => {
    for (const [x, u, z] of southSections) {
        draw((x + u) * 0.5, z, Math.PI);
    }
};

// центры полос лежат на половине шага контура, убираем погрешность Float32 на стыках
const snap = value => Math.round(value * 20) / 20;

// полосы контура сохраняют ниши между лоджиями и выступ у восточного торца
export const addSteppedHouseWalls = (building, add, origin, sections) => {
    const {spans, a} = building;
    building.volumes = [];

    for (let i = 0; i < spans.length; i += 4) {
        const x = snap(spans[i]);
        const z = snap(spans[i + 1]);
        const width = snap(spans[i + 2]);
        const depth = snap(spans[i + 3]);
        const section = sections.findLast(([left]) => x >= origin[0] + left);
        const height = building.height - (building.levels - section[4]) * storey;
        const wall = rect(x, z, width, depth, a);
        wall.house = building;
        add(wall, height);
        building.volumes.push({x, z, width, depth, a, height});
    }
};
