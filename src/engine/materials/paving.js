import {createAtlasTile} from '../geometry/assembly.js';
import {standard} from '../geometry/primitives.js';
import {applyCityLighting} from '../lighting/materials.js';

export const getPavingMaterial = (world, kind, k, span, metal = 0, roughness = 0.83) => {
    world.terrainKit ??= new Map();
    const key = `${kind}-${k}-${span}`;

    if (!world.terrainKit.has(key)) {
        const map = createAtlasTile(world[kind], k % 2, Math.floor(k / 2));

        const m = applyCityLighting(
            world,
            standard(0xff_ff_ff, metal, roughness, {
                vertexColors: true,
                map,
                bumpMap: map,
                bumpScale: 0.127,
            }),
            key,
        );

        m.userData.repeat = span;
        world.terrainKit.set(key, m);
    }

    return world.terrainKit.get(key);
};
