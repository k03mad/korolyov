import {addNesterenkoShopPlot} from '../buildings/shops/neighbourhood-plan.js';
import {addKinokvartalPlots} from '../districts/kinokvartal/site-plan.js';
import {addBolshevoMarketPlot} from '../railway/bolshevo/warehouse-plan.js';
import {addFrunzePlots} from '../streets/frunze/block-plan.js';
import {addIsaeva10Plot} from '../streets/isaeva/houses-2-10-plan.js';
import {addKaliningradskaya9Plots} from '../streets/kaliningradskaya/houses-9-plan.js';
import {addPokoleniePlots} from '../streets/kaliningradskaya/pokolenie-pervykh-plan.js';
import {addSchool1PrimaryWingPlot} from '../streets/oktyabrskaya/school-1-plan.js';
import {addCanalWorkshop} from '../streets/tsiolkovskogo-proezd/canal-plan.js';
import {addKompozitPlots} from '../streets/yaroslavskiy-proezd/kompozit-plan.js';

// add hand-drawn footprints after the surveyed buildings to keep the IDs of all existing addresses stable
export const addKorolyovBuildingPlots = (structures, individual) => {
    const plots = new Map();

    const add = ({
        origin,
        loop,
        holes,
        kind = 5,
        levels = 1,
        height,
        focus,
        number,
        street,
        entry,
    }) => {
        const id = structures.length;

        const [x, z, a = 0] = origin,
            c = Math.cos(a),
            s = Math.sin(a);

        const at = ([u, v]) => [x + u * c - v * s, z + v * c + u * s];
        const ring = points => points.flatMap(p => at(p).map(n => n * 10));

        structures.push([
            kind,
            levels,
            0,
            number || '',
            ring(loop),
            holes?.map(points => ring(points)),
            1,
            height * 10,
        ]);

        individual.add(id);
        const place = {street, entry};

        if (focus) {
            const [addX, addZ] = at(focus);
            place.focus = {x: addX, z: addZ};
        }

        plots.set(id, place);
    };

    addBolshevoMarketPlot(add);
    addKaliningradskaya9Plots(add);
    addPokoleniePlots(add);
    addKinokvartalPlots(add);
    addNesterenkoShopPlot(add);
    addFrunzePlots(add);
    addSchool1PrimaryWingPlot(add);
    addKompozitPlots(add);
    addIsaeva10Plot(add);
    addCanalWorkshop(add);
    return plots;
};
