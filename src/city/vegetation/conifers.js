import * as T from 'three';

import {random, TAU} from '../../core/planar.js';
import {DRIVER_DETAIL} from '../../engine/camera/visibility.js';
import {createGeometryBuilder, createAtlasTile} from '../../engine/geometry/assembly.js';
import {createInstances} from '../../engine/geometry/instances.js';
import {basic, standard} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';

const approach = material => {
    const prep = material.onBeforeCompile;
    const key = `${material.customProgramCacheKey()}/needles`;
    material.customProgramCacheKey = () => key;

    material.onBeforeCompile = (s, r) => {
        prep(s, r);

        s.vertexShader = s.vertexShader.replace(
            '#include <project_vertex>',
            `
      #ifdef USE_INSTANCING
        float outer=smoothstep(47.,67.,length(cameraPosition.xz-instanceMatrix[3].xz));
        transformed.xz*=1.-outer;
      #endif
      #include <project_vertex>
    `,
        );
    };
};

const treeModel = (world, kind) => {
    const pine = kind === 1;
    const rnd = random(pine ? 93 : 971);
    const map = createAtlasTile(world.boughs, kind, 0, 2, 2, 636);

    const leaf = applyCityLighting(
        world,
        basic(0xff_ff_ff, {map, alphaTest: 0.423, vertexColors: true}),
        'tree',
    );

    const depth = new T.MeshDepthMaterial({
        depthPacking: T.RGBADepthPacking,
        map,
        alphaTest: 0.539,
        side: T.DoubleSide,
    });

    const bark = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.013, 0.841, {vertexColors: true}),
        'wood',
    );

    approach(leaf);
    approach(bark);

    if (!pine) {
        const prep = leaf.onBeforeCompile;

        leaf.onBeforeCompile = (s, r) => {
            prep(s, r);

            s.fragmentShader = s.fragmentShader.replace(
                '#include <map_fragment>',
                `
        #include <map_fragment>
        vec3 tips=diffuseColor.g*vec3(.69,.98,1.151);
        diffuseColor.rgb=mix(diffuseColor.rgb,tips,.643);
      `,
            );
        };

        leaf.customProgramCacheKey = () => `spruce-tips/${world.quality}`;
    }

    const mat = new T.Group();
    const b = createGeometryBuilder(mat);
    const oak = pine ? 0x77_46_32 : 0x59_42_37;
    const height = pine ? 15.49 : 14.374;
    const cloudX = pine ? 0.684 : 0.231;

    const curve = t => [
        cloudX * t * t + 0.123 * Math.sin(6.853 * t),
        height * t - 0.295,
        0.239 * t,
    ];

    for (let i = 0; i < 8; i++) {
        const t = i * 0.125;
        const d = 0.427 - 0.345 * t;
        b.rod(bark, i < 4 ? 0x43_33_2a : oak, curve(t - 0.021), curve(t + 0.14), d, d, 7);
    }

    const tiers = pine ? 11 : 19;

    for (let i = 0; i < tiers; i++) {
        const t = i / (tiers - 1);
        const k = pine ? 0.502 + 0.452 * t : 0.205 + 0.789 * t;
        const n = (pine ? 5 : 7) + (t < 0.341 ? 2 : 1) - (t > 0.754 ? 2 : 0);
        const start = curve(k);
        const lengthwise = pine ? 1.092 - 0.837 * t ** 2.473 : 1;

        const extension = pine
            ? (1.54 + 2.335 * Math.sin(k * 4.11 - 1.621)) * lengthwise
            : 3.546 * (1 - t * 0.883);

        for (let j = 0; j < n; j++) {
            const a = i * 1.976 + (j * TAU) / n + rnd() * 0.23;
            const length = extension * (0.73 + rnd() * 0.46);
            const reach = (pine ? 0.39 : -0.213) + 0.432 * rnd() + (pine ? 0.115 : 0.416) * t;
            const lift = (rnd() - 0.5) * 0.599;

            const amplitude = (rnd() - 0.5) * 0.546,
                roll = (rnd() - 0.5) * 0.949;

            const twist = 0.25 * (rnd() - 0.5);
            const pitch = 0.283 * (1.12 - 0.467 * t);
            const panel = [];
            const segments = 2;

            for (let s = 0; s <= segments; s++) {
                const d = s / segments;

                const rise =
                    lift + length * (d * reach - pitch * d * d + 0.067 * Math.sin(d * 3.59));

                const dir = a + twist * d;

                const c = Math.cos(dir),
                    q = Math.sin(dir);

                const r = length * d;
                const row = [];

                for (const m of [-1, 0, 1]) {
                    const lateral = m * length * 0.532;
                    const drop = length * Math.abs(m) * (0.189 + amplitude * 0.095);

                    row.push([
                        start[0] + q * r + c * lateral,
                        start[1] + rise + lateral * roll - drop,
                        start[2] - c * r + q * lateral,
                        m * 0.493 + 0.5,
                        0.006 + 0.988 * d,
                    ]);
                }

                panel.push(row);
            }

            const shade = (0.53 + 0.42 * t) * 0.852 + rnd() * 0.13;
            const col = new T.Color().setScalar(shade);

            if (!pine) {
                col.r *= 1.277;
                col.g *= 1.256;
                col.b *= 1.695;
            }

            b.skin(leaf, col, panel);

            if (i < 7 && j % 2 === 0) {
                b.rod(bark, oak, start, panel[1][1], pine ? 0.11 : 0.069, 0.083, 4);
            }
        }
    }

    b.finish();
    const geo = mat.children[0].children;

    const model = {
        bark,
        leaf,
        depth,
        height,
        branches: geo.find(o => o.material === leaf).geometry,
        trunk: geo.find(o => o.material === bark).geometry,
    };

    return model;
};

export const buildConifers = (world, parent, count = 80) => {
    const groups = [];
    world.pines ??= [];
    const models = world.pines;

    const prepare = kind => {
        models[kind] ??= treeModel(world, kind);
        const model = models[kind];
        const b = createInstances(parent, model.branches, model.leaf, count, world.quality !== 0);
        b.item.customDepthMaterial = model.depth;
        const stem = createInstances(parent, model.trunk, model.bark, count, world.quality !== 0);

        for (const obj of [b, stem]) {
            obj.item.layers.set(DRIVER_DETAIL);
            obj.item.castShadow = false;
        }

        return (groups[kind] = {stem, b, model});
    };

    // include the mountain trees in the initial shader compilation even at a coastal start
    if (world.quality) {
        prepare(0);
        prepare(1);
    }

    const tree = (x, y, z, a, h, col = 0xff_ff_ff, kind = 0, spread = 1) => {
        const {stem, b, model} = groups[kind] || prepare(kind),
            s = h / model.height;

        if (b.full()) {
            return false;
        }

        const ratio = (kind === 1 ? 1.037 : 0.987) * spread;
        b.put(col, x, y, z, s * ratio, s, s * ratio, a);
        stem.put(col, x, y, z, s * ratio, s, s * ratio, a);
        return true;
    };

    const flush = () => {
        for (const g of groups) {
            if (g) {
                for (const b of [g.b, g.stem]) {
                    b.flush();
                    b.item.frustumCulled = true;

                    if (b.item.visible) {
                        b.item.computeBoundingSphere();
                    }
                }
            }
        }
    };

    const clear = () => {
        for (const g of groups) {
            if (g) {
                g.stem.clear();
                g.b.clear();
            }
        }
    };

    return {tree, flush, clear, parts: () => groups.flatMap(g => [g.stem, g.b])};
};
