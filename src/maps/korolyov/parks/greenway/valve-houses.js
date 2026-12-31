import {
    buildMiddleValveHouse,
    buildOuterValveHouse,
    buildForestValveHouse,
} from './arched-valves.js';
import {northernValves, vodoprovodnayaPost} from './northern-plots.js';
import {
    buildWaterCylinder,
    buildUpperValve,
    buildChelyuskinskayaTower,
    buildChelyuskinskayaService,
} from './northern-valves.js';
import {buildBrickValveHouse, buildRoseValveHouse} from './railway-valves.js';
import {buildYaroslavskoeValve, buildVodoprovodnayaPost} from './yaroslavskoe-valve.js';

export const registerValveHouses = (block, cityData) => {
    const place = (plot, draw, range) => {
        const turn = plot.origin[2] - cityData.architecture[plot.id].a;
        block(plot.id, builder => draw(builder, plot), turn, range);
    };

    place(vodoprovodnayaPost, buildVodoprovodnayaPost, 387);

    for (const plot of northernValves) {
        const {id, radius} = plot;

        if (id === 15_137) {
            place(plot, buildWaterCylinder, 914);
        } else if (id === 15_138) {
            place(plot, buildUpperValve, 914);
        } else if (radius) {
            place(plot, buildChelyuskinskayaTower, 1545);
        } else {
            place(plot, buildChelyuskinskayaService, 1175);
        }
    }

    block(3434, buildYaroslavskoeValve, Math.PI, 987);
    block(673, buildForestValveHouse, 0, 866);
    block(674, buildOuterValveHouse, Math.PI, 866);
    block(2726, buildOuterValveHouse, Math.PI, 929);
    block(2728, buildMiddleValveHouse, Math.PI, 929);
    block(2727, buildOuterValveHouse, Math.PI, 929);

    block(2614, buildBrickValveHouse, Math.PI, 894);
    block(2528, buildRoseValveHouse, 0, 894);
    block(2987, buildBrickValveHouse, 0, 894);
    block(2988, buildRoseValveHouse, Math.PI, 894);
};
