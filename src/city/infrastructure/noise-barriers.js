import * as T from 'three';

import {createInstances} from '../../engine/geometry/instances.js';
import {createCanvasTexture, standard} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';
import {getPavilionGlass} from '../architecture/pavilion-glass.js';

export const createBarrierPools = world => {
    // ridges, perforations and the shadow from the channel along the top
    const map = createCanvasTexture(512, 512, (ctx, width, h) => {
        for (let i = 0; i < 32; i++) {
            const y = i * 16;
            const gradient = ctx.createLinearGradient(0, y, 0, y + 16);

            for (const [f, v] of [
                [0, 163],
                [0.12, 181],
                [0.27, 214],
                [0.33, 254],
                [0.47, 240],
                [0.88, 221],
                [1, 158],
            ]) {
                gradient.addColorStop(f, `rgb(${[v, v, v].join(',')})`);
            }

            ctx.fillStyle = gradient;
            ctx.fillRect(0, y, width, 16);
            ctx.fillStyle = '#484a514b';

            for (let x = 1; x < width; x += 5) {
                ctx.fillRect(x, y + 9, 1, 1);
                ctx.fillRect(x + 2, y + 12, 1, 1);
            }
        }

        const edge = ctx.createLinearGradient(0, 0, width, 0);

        for (const [t, a] of [
            [0, 0.32],
            [0.04, 0.05],
            [0.16, 0],
            [0.93, 0],
            [0.97, 0.071],
            [1, 0.37],
        ]) {
            edge.addColorStop(t, `rgba(61,62,64,${a})`);
        }

        ctx.fillStyle = edge;
        ctx.fillRect(0, 0, width, h);
    });

    const steel = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.164, 0.574, {map, side: T.FrontSide}),
        'acoustic',
    );

    const pane = new T.PlaneGeometry().rotateY(Math.PI * 0.5);
    pane.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(12).fill(1), 3));

    return {
        baffle: createInstances(world.decor, new T.BoxGeometry(), steel, 1720, true),
        acrylic: createInstances(world.decor, pane, getPavilionGlass(world), 860),
    };
};

export const buildNoiseBarriers = pool => {
    const zinc = 0x8e_92_8e;
    const dark = 0x68_69_67;

    return ({x, z, a, c, s, y, h, l, pitch, high, lo, hi, last}, m) => {
        const span = l / Math.cos(pitch) + 0.012;
        let base;

        if (high) {
            base = 3.398;
        } else {
            base = h < 5 ? 3.742 : 3.162;
        }

        let top;

        if (high) {
            top = 5.641;
        } else {
            top = h < 5 ? h - 0.081 : 4.327;
        }

        const bar = (batch, hex, center, width, height) => {
            batch.put(hex, x, y + center, z, width, height, span, a, 0, 0, 0, 0, pitch);
        };

        bar(pool.baffle, 0xd1_d1_cb, (base + 0.214) * 0.5, 0.143, base - 0.174);

        if (h - top > 0.221) {
            bar(pool.baffle, 0xd1_d0_ca, (h + top) * 0.5, 0.143, h - top + 0.029);
        }

        bar(pool.acrylic, 0xac_c4_d5, (base + top) * 0.5, 0.094, top - base + 0.014);
        bar(pool.bulk, 0x97_92_88, 0.034, 0.268, 0.541);

        const post = (u, v, elevation) => {
            pool.steel.put(zinc, u, elevation + h * 0.5 + 0.068, v, 0.225, h - 0.074, 0.133, a);

            if (m < 114 ** 2) {
                pool.trim.put(0x57_59_58, u, elevation + 0.364, v, 0.31, 0.173, 0.221, a);
                pool.trim.put(0x99_97_8c, u, elevation + 0.316, v, 0.328, 0.04, 0.281, a);
                pool.trim.put(0x71_73_71, u, elevation + h + 0.013, v, 0.238, 0.068, 0.168, a);
            }
        };

        post(x + s * l * 0.5, z - c * l * 0.5, lo);

        if (last) {
            post(x - s * l * 0.5, z + c * l * 0.5, hi);
        }

        if (m > 325 ** 2) {
            return;
        }

        bar(pool.trim, dark, h, 0.211, 0.098);
        bar(pool.trim, zinc, base, 0.181, 0.113);

        if (h > 5) {
            bar(pool.trim, zinc, top, 0.18, 0.112);
        }

        if (high) {
            bar(pool.trim, 0x99_9a_99, (top + base) * 0.5, 0.141, 0.083);
        }

        if (m > 104 ** 2) {
            return;
        }

        bar(pool.trim, 0x59_5c_5e, 0.321, 0.171, 0.053);
        bar(pool.trim, 0xb7_b8_b8, h - 0.065, 0.188, 0.041);
        bar(pool.trim, dark, base - 0.069, 0.151, 0.03);

        if (h > 5) {
            bar(pool.trim, dark, top - 0.065, 0.154, 0.03);
        }
    };
};
