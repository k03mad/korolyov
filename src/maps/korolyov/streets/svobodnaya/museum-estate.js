import {buildDurylinHouse} from './durylin-house.js';
import {buildMuseumGarden} from './museum-garden.js';
import {buildMuseumGate} from './museum-gate.js';
import {buildOutbuildings} from './outbuildings.js';

export const registerDurylinEstate = block => {
    block(
        8446,
        (builder, building) => {
            buildDurylinHouse(builder, building);
            buildOutbuildings(builder);
            buildMuseumGate(builder);
            buildMuseumGarden(builder);
        },
        Math.PI,
        586,
    );
};
