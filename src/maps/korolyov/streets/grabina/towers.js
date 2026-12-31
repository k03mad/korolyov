import {
    addAddressPlate,
    buildTowerRoof,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildYardBins} from '../../../../city/furniture/covered-bins.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';
import {buildDiamondGrille} from '../komitetskaya/brick-stair-house.js';

import {registerGrabinaGalleries} from './galleries.js';
import {buildTowerBalconies, FIRST_FLOOR, FLOOR_HEIGHT, GALLERY_BASE} from './tower-balconies.js';
import {binShelter, towers} from './tower-courts-plan.js';
import {
    buildTowerDoor,
    buildPaintedBricks,
    buildServiceAnnex,
    buildCellarStair,
} from './tower-entrances.js';

const iron = 0x40_3c_38;
const buff = 0xcc_ba_9c;
const plaster = 0xe6_e3_dc;
const pipe = 0xad_8b_38;

const buildServicePipe = (builder, w, entrance, id) => {
    const {box, metal} = builder;
    const h = id === 2616 ? 0.924 : 3.608;
    const start = entrance && id === 2616 ? 1.171 : 0;

    builder.level(158);

    for (const dir of [-1, 1]) {
        const span = w * 0.5 - start;
        box(metal, pipe, dir * (span * 0.5 + start), h, 0.18, span + 0.208, 0.067, 0.067);
        box(metal, iron, dir * w * 0.344, h - 0.102, 0.125, 0.061, 0.274, 0.261);

        if (entrance && id === 2616) {
            box(metal, pipe, dir * start, 1.888, 0.18, 0.062, 1.927, 0.064);
        }
    }

    if (id !== 2616) {
        const x = entrance ? -1.624 : w * 0.392;
        box(metal, pipe, x, h * 0.549, 0.18, 0.071, h * 0.921, 0.067);
        box(metal, pipe, x, 0.297, 0.18, 0.204, 0.158, 0.147);
    }

    builder.level();
};

const buildGalleryExit = (builder, id, step) => {
    const x = id < 2618 ? -step * 4 : -11.36;

    for (let i = 0; i < 7; i++) {
        const y = GALLERY_BASE + i * FLOOR_HEIGHT;
        builder.box(builder.metal, iron, x, y + 1.168, 0.069, 1.306, 2.411, 0.153);
        builder.box(builder.matte, 0x88_83_78, x, y + 1.142, 0.149, 1.146, 2.299, 0.106);
        builder.box(builder.metal, 0x48_55_58, x, y + 1.676, 0.21, 0.926, 0.989, 0.06);
    }
};

const buildTowerWall = (builder, plan, face, w, base, number) => {
    const {id, cellars} = plan;
    const entrance = face === plan.entrance;
    const long = face % 2 === 0;
    const panel = id >= 2618;
    const tone = panel ? plaster : buff;
    const style = panel ? wallStyle.panel : wallStyle.flat;
    const tile = panel ? wallFinish.weathered : wallFinish.silicate;
    const {box, matte, metal} = builder;
    const count = long ? 9 : 4;
    const step = w / count;
    const plinth = panel ? 0x88_47_40 : 0x84_3c_31;

    box(matte, plinth, 0, -0.076, 0.042, w + 0.122, 1.538, 0.132);
    box(metal, plinth, 0, 0.678, 0.07, w + 0.226, 0.113, 0.173);
    box(matte, tone, 0, 27.548, 0.012, w + 0.052, 0.73, 0.081);
    box(metal, 0x80_7d_76, 0, 27.893, 0.049, w + 0.236, 0.109, 0.252);

    for (let i = 0; i < count; i++) {
        const x = step * (i - (count - 1) * 0.5);
        const door = entrance && i === 4;
        const blind = !long && i === 0 && (face === 3 || id % 2 === 0);
        const gallery = entrance && i === 0;
        const wide = long ? Math.abs(4 - i) % 2 === 1 : i === 1 || i === 2;
        const width = wide ? 2.085 : 1.415;

        const common = {
            x,
            z: 0.055,
            w: step + 0.004,
            width: blind ? 0 : width,
            height: 1.53,
            h: FLOOR_HEIGHT,
            kind: style,
            tile,
            color: tone,
            seed: face * 23.811 + id * 0.387 + i * 1.973,
        };

        const painted = id === 2617;

        buildElevation(builder, {
            ...common,
            base: FIRST_FLOOR,
            width: door ? 0 : common.width,
            color: painted ? 0xe4_bb_87 : common.color,
            tile: painted ? wallFinish.whitewash : tile,
        });

        buildElevation(builder, {
            ...common,
            base: FIRST_FLOOR + FLOOR_HEIGHT,
            rows: gallery ? 1 : 8,
        });

        if (gallery) {
            buildElevation(builder, {...common, base: GALLERY_BASE, rows: 7, width: 0});
        }

        if (id === 2616) {
            buildPaintedBricks(builder, x, step, common.width);
        }

        if (i % 2 === 0 && !door) {
            box(matte, 0x37_2b_22, x, 0.379, 0.119, 0.57, 0.223, 0.037);
            box(metal, plinth, x, 0.511, 0.147, 0.662, 0.069, 0.083);
        }

        if (blind) {
            continue;
        }

        if (!door && ((panel && i % 2 === 1) || (entrance && Math.abs(i - 4) === 1))) {
            buildDiamondGrille(builder, x, 2.277);
        }

        builder.level(142);

        for (let j = door ? 1 : 0; j < (gallery ? 2 : 9); j++) {
            box(
                matte,
                panel ? 0x81_7a_70 : 0x91_5d_40,
                x,
                FIRST_FLOOR + 0.759 + FLOOR_HEIGHT * j,
                0.135,
                width + 0.184,
                0.119,
                0.194,
            );
        }

        builder.level();
    }

    buildTowerBalconies(builder, id, face, w);
    buildServicePipe(builder, w, entrance, id);

    if (entrance) {
        buildTowerDoor(builder, id, base);
        buildGalleryExit(builder, id, step);

        if (id === 2617) {
            buildServiceAnnex(builder, base);
        }

        if (panel) {
            buildCondenser(builder, -step * 2.381, 6.598, 0.107);
        }
    } else if (long) {
        for (const x of cellars) {
            buildCellarStair(builder, x, base);
        }

        buildCondenser(builder, step * 1.85, 9.428, 0.127);
    }

    if (face === 3) {
        addAddressPlate(builder, 'Грабина', number, -w * 0.5 + 1.761, 3.126, 0.236);
    }
};

const buildTower = (builder, b, plan) => {
    tracedWalls(builder, b, b.height, b.id < 2618 ? buff : plaster, (face, w, y) =>
        buildTowerWall(builder, plan, face, w, y, b.number),
    );

    buildTowerRoof(builder, b.w, b.l, b.height + 0.278, b.id);
};

export const registerGrabinaTowers = (block, site, frame) => {
    for (const plan of towers) {
        block(plan.id, (builder, b) => buildTower(builder, b, plan), 0, 1133);
    }

    registerGrabinaGalleries(site, frame);
    site(frame(...binShelter), buildYardBins, 233);
};
