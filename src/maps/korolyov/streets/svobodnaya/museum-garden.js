import {museumPath} from './museum-plan.js';

const iron = 0x34_68_47;
const slabs = [0xce_c6_b4, 0xc3_be_b0, 0xce_c6_b7, 0xbb_b6_a7, 0xd1_ca_b9];

const pathSegment = (builder, [x, z], [u, v]) => {
    const {box, ground, concrete} = builder;
    const a = Math.atan2(v - z, u - x);
    const d = Math.hypot(u - x, v - z);
    const n = Math.ceil(d / 0.63);

    for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n;

        for (const s of [-1, 1]) {
            const px = x + (u - x) * t - s * 0.306 * Math.sin(a);
            const pz = z + (v - z) * t + s * 0.306 * Math.cos(a);

            box(
                concrete,
                slabs[(i * 3 + s + 1) % slabs.length],
                px,
                ground(px, pz) - 0.011,
                pz,
                d / n - 0.017,
                0.091,
                0.577,
                a,
            );
        }
    }
};

const flowerBorder = (builder, x, z, n, a) => {
    const {ground, line, metal} = builder;

    for (let i = 0; i < n; i++) {
        const points = [];

        for (let j = 0; j <= 10; j++) {
            const t = (i + j / 10) * 0.677;
            const u = x + t * Math.cos(a);
            const v = z + t * Math.sin(a);
            points.push([u, ground(u, v) + 0.435 * Math.sin((Math.PI * j) / 10), v]);
        }

        line(metal, iron, points, 0.031);
    }
};

export const buildMuseumGarden = builder => {
    builder.level(113);

    for (let i = 2; i < museumPath.length; i++) {
        pathSegment(builder, museumPath[i - 1], museumPath[i]);
    }

    pathSegment(builder, [10.662, 0.844], [21.64, 0.305]);
    flowerBorder(builder, -16.781, 3.636, 8, -0.665);
    flowerBorder(builder, -14.761, 4.389, 6, -0.663);
    flowerBorder(builder, -10.329, 2.411, 4, 0.099);
    flowerBorder(builder, 11.864, 1.836, 9, -0.044);

    for (let i = 0; i < 16; i++) {
        const x = -9.035 + i * 0.171;
        const z = 2.698 + 0.063 * Math.cos(i * 0.416);
        const h = builder.ground(x, z);
        builder.rod(builder.matte, 0x71_4c_32, [x, h, z], [x, h + 0.354, z], 0.035);

        for (let j = 0; j < 4; j++) {
            const y = h + 0.089 + 0.059 * j;
            const offset = ((i + j) % 2 ? 1 : -1) * 0.024;

            builder.rod(
                builder.matte,
                0x95_70_49,
                [x, y, z + offset],
                [x + 0.174, y, z - offset],
                0.033,
            );
        }
    }

    builder.level();
};
