import * as T from 'three';

import {setupAtmosphere} from '../engine/lighting/atmosphere.js';
import {buildKorolyov} from '../maps/korolyov/index.js';

export const buildWorld = (config, images) => {
    const scene = new T.Scene();
    const decor = new T.Group();
    const floor = new T.Group();
    scene.add(decor, floor);
    const w = {...config, scene, decor, floor, blocks: []};
    setupAtmosphere(w, images);
    buildKorolyov(w);
    return w;
};
