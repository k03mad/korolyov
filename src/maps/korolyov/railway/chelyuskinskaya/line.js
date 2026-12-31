import {line} from '../../../../city/roads/network.js';
import {clamp} from '../../../../core/planar.js';

// the Yaroslavl line bends towards Mytishchi just beyond the platforms
const axis = line(
    [
        [-3866.45, -4720.49],
        [-3923.74, -4546.02],
        [-3987.3, -4356.52],
        [-4046.18, -4184.43],
        [-4088.52, -4059.75],
        [-4120.79, -3963.54],
        [-4149.64, -3878.03],
        [-4177.27, -3803.8],
        [-4197.27, -3754.08],
        [-4223.35, -3695.05],
        [-4249.27, -3638.74],
        [-4271.49, -3596.18],
        [-4306.44, -3535.02],
        [-4389.83, -3412.68],
        [-4588.53, -3109.94],
        [-4700.48, -2952.16],
        [-4836.28, -2745.19],
    ].map(([x, z]) => ({x, z})),
);

export const getChelyuskinskayaTracks = () =>
    [9.539, 5.127, -5.127, -9.539].map(r =>
        axis.rows.flatMap(p => [(p.x + p.c * r) * 10, (p.z + p.s * r) * 10]),
    );

export const chelyuskinskayaBankBounds = [-4460, -4301, -3980, -3361];

// the four tracks run on one raised bed, widening at the two side platforms
export const createChelyuskinskayaBank = baseLand => {
    const offset = (x, z) => {
        let i = 1;

        while (axis.rows[i].z < z) {
            i++;
        }

        const p = axis.rows[i - 1];
        const q = axis.rows[i];
        const d = p.d + ((q.d - p.d) * (z - p.z)) / (q.z - p.z);
        const mid = axis.at(d);
        const dx = x - mid.x;
        const across = Math.abs(dx * mid.c);

        if (across > 40) {
            return 0;
        }

        const centre = axis.at(d + dx * mid.s);
        const station = clamp((178 - Math.abs(centre.d - 1019)) / 41, 0, 1);
        const entrance = dx < 0 ? clamp((23 - Math.abs(centre.d - 1060)) / 16, 0, 1) : 0;

        const edge = clamp(
            (24 + 3 * station + 12.6 * entrance - across) / (8.5 - 4.1 * entrance),
            0,
            1,
        );

        const end = clamp(Math.min(centre.d - 465, 1437 - centre.d) / 78, 0, 1);
        const top = baseLand(centre.x, centre.z) + 0.388 + 0.574 * station;
        return (top - baseLand(x, z)) * edge * edge * (3 - 2 * edge) * end;
    };

    return {bounds: chelyuskinskayaBankBounds, offset};
};
