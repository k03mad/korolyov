import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildGardenWalls} from '../../../streets/1-y-grazhdansky/garden-houses.js';

const {PI} = Math;
const ivory = 0xde_d7_bf;
const rust = 0x77_48_41;
const edge = 0x49_36_35;

const buildRoof = (builder, w, l, h, rise) => {
    const {box, metal, matte, skin, pose, level} = builder;
    const run = Math.hypot(l, rise);
    const pitch = -Math.atan2(rise, l);
    box(metal, rust, 0, h + rise * 0.5 + 0.067, 0, w + 0.492, 0.135, run + 0.711, 0, pitch);

    pose(0, 0, l * 0.5, 0, () => {
        buildElevation(builder, {
            w,
            z: 0.034,
            base: h - 0.037,
            h: rise + 0.039,
            tile: wallFinish.whiteBrick,
            color: ivory,
            width: 0,
        });
    });

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            skin(matte, ivory, [
                [
                    [-l * 0.5, h - 0.032, 0],
                    [l * 0.5, h - 0.032, 0],
                ],
                [
                    [-l * 0.5, h + (dir > 0 ? rise : 0), 0],
                    [l * 0.5, h + (dir < 0 ? rise : 0), 0],
                ],
            ]);

            box(
                metal,
                edge,
                0,
                h + rise * 0.5,
                0.214,
                run + 0.639,
                0.133,
                0.083,
                0,
                0,
                dir * pitch,
            );
        });
    }

    box(metal, edge, 0, h - 0.017, -l * 0.5 - 0.311, w + 0.537, 0.115, 0.133);
    level(176);
    const n = Math.ceil(w / 0.201);

    for (let i = 0; i < n; i++) {
        box(
            metal,
            0x71_44_3e,
            (i / (n - 1) - 0.5) * (w + 0.341),
            h + rise * 0.5 + 0.143,
            0,
            0.052,
            0.067,
            run + 0.714,
            0,
            pitch,
        );
    }

    level();
};

// со стороны тротуара у пристройки и у самого гаража разные карнизы
export const buildCornerWall = (builder, {w, l, height: h}) => {
    const {box, metal, pose, matte, rod, level} = builder;
    const front = 5.827;
    const side = w - front;

    pose(-side * 0.5, 0, 0, 0, () => {
        buildGardenWalls(builder, front, l, h, ivory, wallFinish.whiteBrick);
        buildRoof(builder, front, l, h, 0.961);
        box(metal, 0xb7_b2_aa, 0.603, h + 0.854, -0.886, 0.167, 1.103, 0.172);
        box(metal, edge, 0.603, h + 1.439, -0.886, 0.318, 0.072, 0.279);

        pose(-front * 0.5, 0, 0, PI * 0.5, () => {
            box(matte, 0x9b_60_3c, 2.079, 3.349, 0.052, 0.486, 0.569, 0.092);
            box(matte, 0x34_28_20, 2.084, 3.36, 0.108, 0.366, 0.469, 0.046);
            box(metal, edge, -1.433, 2.317, 0.169, 4.745, 0.089, 0.121, 0, 0, 0.054);

            for (const x of [-3.321, -1.308, 0.766]) {
                box(metal, edge, x, 1.702, 0.124, 0.071, 1.169, 0.079);
            }
        });
    });

    pose(front * 0.5, 0, 0, 0, () => {
        buildGardenWalls(builder, side, l, 2.183, 0xd4_cb_b2, wallFinish.whiteBrick);
        buildRoof(builder, side, l, 2.187, 0.817);

        for (const x of [-2.114, 1.431]) {
            box(metal, 0x6a_55_48, x, 1.214, l * 0.5 + 0.072, 3.124, 2.52, 0.088);
            box(metal, edge, x, 1.25, l * 0.5 + 0.136, 0.047, 2.457, 0.052);
        }
    });

    level(162);
    const z = -l * 0.5 - 0.138;
    const x = -w * 0.5;
    rod(metal, edge, [x + 5.25, h - 0.126, z - 0.179], [x + 4.779, 2.492, z], 0.112);
    rod(metal, edge, [x + 4.779, 2.492, z], [x - 0.065, 2.157, z], 0.107);

    for (const u of [0.546, 2.863, 4.559]) {
        box(metal, 0x68_4d_3e, x + u, 2.49, z + 0.071, 0.048, 0.722, 0.066);
    }

    level();
};
