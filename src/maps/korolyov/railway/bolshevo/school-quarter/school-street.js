import {buildBoardShed, buildGardenWing, buildShkolnaya1, buildShkolnaya3} from './private-plot.js';
import {buildStreetGarages} from './street-garages.js';
import {schoolStreet, panelPlot, logPlot, limePlot} from './street-plan.js';
import {buildPanelWorkshop, buildBlueWorkshop} from './workshops.js';

export const registerSchoolStreet = (block, site, frame) => {
    const road = frame(...schoolStreet);
    const plot = ([x, z, a]) => frame(...road.at(x, z), road.a + a);

    site(plot(panelPlot), buildPanelWorkshop, 516, 13);
    site(plot(logPlot), buildShkolnaya1, 532, 11);
    site(plot(limePlot), buildShkolnaya3, 654, 16);
    block(5964, buildBlueWorkshop, Math.PI, 566);
    block(5956, buildGardenWing, -Math.PI * 0.5, 596);
    block(5961, buildBoardShed, 0, 412);
    block(5962, buildBoardShed, Math.PI, 416);
    site(road, buildStreetGarages, 426, 102);
};
