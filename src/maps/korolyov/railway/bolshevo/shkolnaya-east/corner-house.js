import {buildCountryDoor} from '../../../../../city/architecture/country-house.js';
import {buildGardenWalls, buildLeanRoof} from '../../../streets/1-y-grazhdansky/garden-houses.js';

const {PI} = Math;
const ivory = 0xde_db_c8;
const brown = 0x5d_49_38;
const darkTimber = 0x4a_38_30;
const pipe = 0x95_9b_99;
const graphite = 0x30_35_3b;
const wood = 0x8c_79_63;

// открытая обшивка и крепёж на фасадах дома у поворота
const buildCladding = (builder, w, h) => {
    const {graphic, panel, level} = builder;

    const wall = graphic('bolshevo-corner-cladding', 1024, 512, (ctx, width, height) => {
        ctx.fillStyle = '#ded1ac';
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < 38; i++) {
            const x = ((i + 0.48) * width) / 38;

            for (let j = 0; j < 20; j++) {
                const y = ((j + 0.52) * height) / 20;
                ctx.fillStyle = '#413d35';
                ctx.fillRect(x - 2.711, y - 4.237, 5.422, 8.474);

                if (j % 5 === 0) {
                    ctx.fillRect(x + 11.5, y - 2.732, 4.386, 4.086);
                }
            }
        }

        ctx.fillStyle = '#928975';
        ctx.fillRect(0, 258, width, 2);

        for (let i = 1; i < 8; i++) {
            ctx.fillRect(i * 128, 0, 1.3, height);
        }
    });

    wall.emissiveIntensity = 0.013;
    level(192);
    panel(wall, 0xff_fc_f4, 0, (h + 0.267) * 0.5, 0.018, w - 0.016, h - 0.257);
    level();
};

const buildTallWindow = (builder, x, y, w, h) => {
    const {box, matte, metal} = builder;
    box(matte, brown, x, y, 0.086, w + 0.174, h + 0.173, 0.098);
    box(builder.glass, 0x35_47_4f, x, y, 0.157, w, h, 0.064);
    box(metal, graphite, x, y - h * 0.5 - 0.073, 0.112, w + 0.3, 0.071, 0.209);

    if (w > 1.253) {
        box(matte, graphite, x, y, 0.205, 0.084, h, 0.052);
    }

    if (h > 1.894) {
        box(matte, graphite, x, y - 0.567, 0.216, w, 0.072, 0.054);
    }
};

export const buildCornerHouse = (builder, {w: depth, l: width, height: h}) => {
    const {box, matte, concrete, metal, level, pose, rod} = builder;
    box(matte, 0xde_cc_ac, 0, h * 0.5 - 0.114, 0, width, h + 0.218, depth);
    box(concrete, 0x7d_77_72, 0, 0.026, 0, width + 0.144, 0.541, depth + 0.116);
    box(metal, graphite, 0, h - 0.012, 0, width + 1.267, 0.237, depth + 1.279);
    box(metal, 0x61_64_69, 0, h + 0.179, 0, width + 1.066, 0.183, depth + 1.081);

    for (let i = 0; i < 4; i++) {
        const [w, l] = i % 2 ? [depth, width] : [width, depth];

        pose(0, 0, 0, i * PI * 0.5, () => {
            pose(0, 0, l * 0.5, 0, () => {
                buildCladding(builder, w, h);
                box(matte, graphite, 0, h + 0.193, 0.56, w + 1.303, 0.591, 0.176);
                level(148);

                for (let k = 0; k < 6; k++) {
                    box(metal, 0x3d_41_49, 0, h - 0.035 + k * 0.085, 0.655, w + 1.281, 0.028, 0.05);
                }

                level();

                if (i === 2) {
                    buildCountryDoor(builder, -0.064, darkTimber, graphite);
                    buildTallWindow(builder, -1.583, 4.612, 1.94, 2.573);
                    buildTallWindow(builder, 4.036, 1.758, 2.216, 1.927);
                } else {
                    for (const x of [-3.883, 0.078, 3.567]) {
                        const span = x < 0 || i === 0 ? 2.104 : 1.027;
                        buildTallWindow(builder, x, 1.871, span, 1.954);
                        buildTallWindow(builder, x, 4.784, span, 1.878);
                    }
                }
            });
        });
    }

    level(183);

    for (let i = 0; i < 8; i++) {
        const x = width * 0.5 - 0.23 - i * 1.517;
        box(matte, wood, x, h - 0.238, -depth * 0.5 - 0.278, 0.099, 0.149, 0.597);
    }

    rod(
        metal,
        graphite,
        [width * 0.5 - 0.074, h - 0.717, -depth * 0.5],
        [width * 0.5 + 0.468, h - 0.094, -depth * 0.5 - 0.443],
        0.072,
    );

    level();
};

// на пристройке настил с деревянными перилами, к нему ведёт приставная лестница
export const buildScaffoldPorch = (builder, w, l, h) => {
    const {box, metal, matte, pose, level, rod} = builder;
    buildGardenWalls(builder, w, l, h, ivory);
    buildLeanRoof(builder, w, l, h, -0.285, darkTimber, brown);
    pose(0, 0, -l * 0.5, PI, () => buildTallWindow(builder, -0.873, 1.614, 1.132, 1.638));
    box(matte, wood, 0, 3.684, 0.086, w + 0.217, 0.162, l + 0.053);

    for (const dir of [-1, 1]) {
        for (const x of [-1.867, -0.184, 1.851]) {
            box(matte, wood, x, 3.97, dir * 1.128, 0.134, 1.601, 0.131);
        }

        box(matte, brown, 0, 4.449, dir * 1.128, 4.209, 0.119, 0.149);
        box(matte, brown, dir * 1.874, 4.433, 0, 0.144, 0.114, 2.375);
    }

    for (const offset of [-0.396, 0.396]) {
        rod(matte, wood, [-2.755, 0.019, offset], [-1.794, 3.914, offset], 0.128);
    }

    for (let i = 0; i < 12; i++) {
        const y = 0.18 + 0.304 * i;
        box(matte, wood, -2.712 + 0.075 * i, y, 0, 0.094, 0.145, 0.92);
    }

    level(181);

    for (const [x, z, rise] of [
        [1.483, -0.516, 7.263],
        [1.834, 0.623, 5.36],
    ]) {
        const post = [x, 5.151, z];
        const bend = [x - 0.213, 5.572, z + 0.197];
        rod(metal, pipe, [x, 2.917, z], post, 0.139);

        if (rise > 6) {
            rod(metal, pipe, post, bend, 0.132);
            rod(metal, pipe, bend, [bend[0], rise, bend[2]], 0.14);
            builder.drum(metal, graphite, bend[0], rise, bend[2], 0.161, 0.098, 0.079, 10);
        }
    }

    level();
};
