import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryWindow,
} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';
import {buildGardenWalls, buildLeanRoof} from '../../../streets/1-y-grazhdansky/garden-houses.js';

import {warningSign} from './east-corner-plan.js';
import {buildEastYard} from './east-corner-yard.js';
import {
    buildBlueWorkshop,
    buildBrickWing,
    buildGarageByTrees,
    buildWallShed,
} from './east-garages.js';
import {buildGable} from './grazhdanskaya.js';
import {schoolStreet} from './street-plan.js';

const {PI} = Math;
const iron = 0x5e_49_3e;
const zinc = 0x94_96_95;
const ivory = 0xe6_e1_d5;
const glass = 0x33_35_36;
const brown = 0x84_5d_49;

// на стенах старого дома доски уложены короткой ёлочкой
const buildChevronBoards = (builder, w, h) => {
    const {graphic, panel, level} = builder;

    const face = graphic('bolshevo-chevron-boards', 768, 384, (ctx, width, height) => {
        ctx.fillStyle = '#956e4e';
        ctx.fillRect(0, 0, width, height);
        const step = width / 12;

        for (let j = 0; j < 12; j++) {
            const x = j * step;
            const tilt = (j % 2 ? 1 : -1) * step;

            for (let i = -6; i < 40; i++) {
                const y = i * 16 + (j % 2 ? 0 : step);

                const tone =
                    117 + Math.floor(10 * Math.cos(394 * j + 112 * i) + 4 * Math.sin(74 * i));

                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + step, y + tilt);
                ctx.lineTo(x + step, y + tilt + 16);
                ctx.lineTo(x, y + 16);
                ctx.closePath();
                ctx.fillStyle = `rgb(${tone + 43},${tone + 17},${tone - 13})`;
                ctx.fill();
                ctx.strokeStyle = '#594337';
                ctx.lineWidth = 1.664;
                ctx.stroke();
            }
        }
    });

    face.emissiveIntensity = 0.009;
    level(168);
    panel(face, 0xff_f6_e3, 0, (h + 0.388) * 0.5, 0.047, w - 0.152, h - 0.424);
    level();
};

const buildGrazhdanskaya23 = (builder, {w, l, height: h}) => {
    const {box, metal, matte, level, drum, rod, pose} = builder;
    const boards = 0xac_87_63;
    const roof = 0x70_48_3b;
    const peak = h + 1.973;
    buildGardenWalls(builder, w, l, h, boards, wallFinish.timber);
    buildGabledRoof(builder, w + 0.626, l + 0.644, h - 0.117, peak, roof, iron, false);

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            buildGable(builder, l, h, peak, 0x85_75_50, wallFinish.timber);
            buildChevronBoards(builder, l, h);
            box(matte, iron, 0, h + 0.798, 0.066, 0.512, 0.847, 0.073);
            box(matte, glass, 0, h + 0.798, 0.119, 0.377, 0.727, 0.047);

            for (let i = 0; i < 8; i++) {
                box(metal, zinc, 0, h + 0.492 + i * 0.081, 0.156, 0.339, 0.036, 0.093, 0, -0.335);
            }

            if (dir > 0) {
                for (const x of [-1.745, 0.106, 1.956]) {
                    buildCountryWindow(builder, x, 1.879, 0.048, 1.133, 1.395, iron);
                }
            } else {
                pose(-0.634, 0, 0.881, 0, () => {
                    buildGardenWalls(builder, 4.897, 1.843, 3.184, boards, wallFinish.timber);
                    buildLeanRoof(builder, 4.959, 1.948, 3.184, 0.259, roof, iron);
                    pose(0, 0, 0.926, 0, () => buildChevronBoards(builder, 4.897, 3.183));
                    buildCountryWindow(builder, 0.661, 1.999, 0.986, 1.467, 1.117, iron, 3);
                    box(metal, zinc, 0, 3.126, 1.081, 5.301, 0.116, 0.112);
                });

                box(metal, 0x75_62_53, 2.664, 2.455, 0.683, 1.656, 0.108, 1.448, 0, 0.218);
                box(matte, iron, 2.661, 1.118, 0.088, 1.518, 2.324, 0.138);
            }
        });

        pose(0, 0, dir * l * 0.5, dir === 1 ? 0 : PI, () => {
            buildChevronBoards(builder, w, h);
            box(matte, iron, 0, h - 0.154, 0.174, w + 0.669, 0.182, 0.199);

            for (const x of dir > 0 ? [-0.041, 2.137, 4.139] : [-3.911, -1.335, 1.172]) {
                buildCountryWindow(builder, x, 1.978, 0.045, 1.214, 1.488, 0x5a_4f_3a);

                if (dir > 0) {
                    for (const side of [-1, 1]) {
                        box(matte, 0x39_47_37, x + side * 0.735, 1.989, 0.144, 0.217, 1.666, 0.098);
                    }
                }
            }

            if (dir < 0) {
                buildCountryDoor(builder, 3.574, iron, roof);
            } else {
                box(matte, 0x2d_51_45, -2.281, 1.932, 0.082, 1.703, 2.887, 0.099);
            }
        });
    }

    for (const [x, z, height] of [
        [-5.859, -1.119, 5.52],
        [-2.219, -0.626, 6.245],
        [3.699, 0.541, 6.097],
    ]) {
        const base = x < -5 ? 3.055 : 5.09;
        box(builder.brick, 0x87_6b_56, x, base + 0.261, z, 0.355, 0.631, 0.367);
        drum(metal, zinc, x, (base + height) * 0.5, z, 0.127, height - base);
        drum(metal, iron, x, height, z, 0.215, 0.127, 0.028);
    }

    level(153);
    rod(metal, iron, [-4.791, 3.438, 0.988], [-4.791, 6.211, 0.988], 0.03);
    rod(metal, iron, [-4.791, 6.17, 0.988], [-5.016, 6.376, 1.551], 0.021);

    for (const dir of [-1, 1]) {
        const length = Math.hypot(l * 0.5 + 0.307, peak - h + 0.117);

        for (let x = -4.884; x < 5.22; x += 0.765) {
            box(
                metal,
                iron,
                x,
                (peak + h) * 0.5 + 0.036,
                dir * (l * 0.25 + 0.16),
                0.036,
                0.051,
                length,
                0,
                dir * Math.atan2(peak - h + 0.117, l * 0.5 + 0.322),
            );
        }
    }

    level();
};

// под светлой мансардой два белых окна, над ними разная ширина проёмов
const buildGrazhdanskaya25 = (builder, {w, l, height: h}) => {
    const {box, metal, matte, level, pose, rod} = builder;
    const plaster = 0xdd_c7_ac;
    const siding = 0xd2_ab_8f;
    const eave = h + 0.295;
    const peak = h + 4.152;
    const roof = 0x77_55_55;
    buildGardenWalls(builder, w, l, h, plaster, wallFinish.stucco);
    box(matte, siding, 0, h + 0.153, 0, w, 0.354, l);
    buildGabledRoof(builder, w + 0.693, l + 0.742, eave - 0.227, peak, roof, brown, false);

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            buildGable(builder, l, eave, peak, siding, wallFinish.siding);
            box(matte, brown, 0, h - 0.154, 0.059, l + 0.207, 0.387, 0.212);
            box(metal, iron, 0, h + 0.094, 0.118, l + 0.247, 0.096, 0.264);

            for (const x of [-1.322, 1.363]) {
                buildCountryWindow(builder, x, 1.956, 0.031, 1.266, 1.397, ivory);

                for (const k of [-1, 1]) {
                    box(matte, brown, x + 0.748 * k, 1.984, 0.115, 0.068, 1.664, 0.118);
                }

                box(metal, iron, x, 2.77, 0.122, 1.674, 0.062, 0.27);
            }

            for (const [x, width] of [
                [-0.936, 0.709],
                [0.887, 1.176],
            ]) {
                box(matte, brown, x, 4.676, 0.033, width + 0.242, 1.58, 0.073);
                box(builder.glass, glass, x, 4.676, 0.082, width, 1.365, 0.044);
                box(metal, iron, x, 3.988, 0.091, width + 0.247, 0.064, 0.186);

                if (x > 0) {
                    box(matte, brown, x, 4.681, 0.116, 0.061, 1.382, 0.049);
                }
            }

            if (dir < 0) {
                level(137);
                const pt = [-1.339, 4.373, 0.551];
                rod(metal, zinc, [-1.339, 4.663, 0.024], pt, 0.033);
                rod(metal, zinc, [-1.437, 4.058, 0.823], [-1.255, 4.681, 0.336], 0.021);

                for (let i = 0; i < 6; i++) {
                    rod(
                        metal,
                        zinc,
                        [-1.577, 4.119 + i * 0.091, 0.787 - i * 0.062],
                        [-1.21, 4.119 + i * 0.091, 0.787 - i * 0.062],
                        0.017,
                    );
                }

                rod(metal, iron, [-0.094, 7.357, 0.146], [-1.343, 4.411, 0.611], 0.023);
                level();
            }
        });

        pose(0, 0, dir * l * 0.5, dir === 1 ? 0 : PI, () => {
            for (const x of [-3.98, -1.141, 1.446, 3.978]) {
                if (dir > 0 && x === -1.141) {
                    buildCountryDoor(builder, x, brown, roof);
                } else {
                    buildCountryWindow(builder, x, 1.912, 0.043, 1.314, 1.342);
                }
            }

            box(matte, iron, 0, h - 0.053, 0.326, w + 0.686, 0.19, 0.177);

            for (const x of [-1, 1]) {
                box(metal, brown, x * (w * 0.5 - 0.129), 1.691, 0.149, 0.106, 3.663, 0.108);
            }
        });
    }

    box(builder.brick, 0x95_66_4c, 3.714, 6.294, 1.716, 0.536, 2.18, 0.517);
    box(metal, iron, 3.714, 7.433, 1.716, 0.717, 0.109, 0.671);
};

export const registerEastCorner = (block, site, frame) => {
    block(5851, buildGrazhdanskaya23, 0, 533);
    block(5850, buildGrazhdanskaya25, 0, 616);
    block(5899, buildBlueWorkshop, 0, 411);
    block(5900, buildGarageByTrees, PI, 389);
    block(5928, buildBrickWing, 0, 469);
    block(5929, buildWallShed, 0, 424);
    const f = frame(...schoolStreet);
    const [x, z, a] = warningSign;

    site(
        frame(...f.at(x, z), f.a),
        builder => buildRoadSignGroup(builder, [[0, 0, a, 'prioritySchool50']]),
        297,
        4,
    );

    const u = 245,
        v = 10;

    site(
        frame(...f.at(u, v), f.a),
        builder => {
            builder.pose(-u, 0, -v, 0, () =>
                buildEastYard({...builder, f, ground: (px, pz) => builder.ground(px - u, pz - v)}),
            );
        },
        446,
        71,
    );
};
