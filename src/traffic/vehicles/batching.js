import * as T from 'three';

import {updateInstances} from '../../engine/geometry/primitives.js';

// one transform buffer and one culling volume for all parts of the same fleet
export const createFleetBatch = (parts, padding) => {
    const bounds = new T.Box3();
    const sphere = new T.Sphere();
    const transforms = parts[0].instanceMatrix.setUsage(T.DynamicDrawUsage);
    const tint = [];

    for (const item of parts) {
        item.instanceMatrix = transforms;
        item.boundingSphere = sphere;

        if (item.instanceColor && !tint.includes(item.instanceColor)) {
            tint.push(item.instanceColor);
        }
    }

    let count = 0;

    return {
        add(pose) {
            const offset = count++;
            bounds.expandByPoint(pose.position);
            parts[0].setMatrixAt(offset, pose.matrix);
            return offset;
        },
        flush() {
            for (const item of parts) {
                item.visible = count !== 0;
                item.count = count;
            }

            if (!count) {
                return;
            }

            bounds.getBoundingSphere(sphere);
            sphere.radius += padding;
            bounds.makeEmpty();
            updateInstances(transforms, count);

            for (const color of tint) {
                updateInstances(color, count);
            }

            count = 0;
        },
    };
};
