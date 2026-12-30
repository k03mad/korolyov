import * as T from 'three';

import {random} from '../../../core/planar.js';
import {DRIVER_DETAIL} from '../../../engine/camera/visibility.js';
import {basic, mesh, updateInstances} from '../../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../../engine/lighting/materials.js';

import {getWaterCoverage} from './land-cover.js';

// sample the same shoreline interpolated by the terrain shader, including partly wet cells
export const populateReedBed = (cityData, cell, pitch) => {
    const {x: cx, z: cz} = cell;
    cell.rushes ??= [];
    const side = cell.rushes;
    side.length = 0;

    const x0 = cx * pitch,
        z0 = cz * pitch;

    if (cityData.waterDistance(x0 + pitch * 0.5, z0 + pitch * 0.5) > pitch + 7) {
        return;
    }

    const {field, foot, street, houseAt} = cityData;
    const rnd = random(Math.imul(cx, 93_103) ^ Math.imul(cz, 66_763) ^ 0xa_58_bc);
    const n = 19;

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const x = x0 + ((i + rnd()) * pitch) / n,
                z = z0 + ((j + rnd()) * pitch) / n;

            const wet = getWaterCoverage(field, x, z, true);

            if (wet < 0.11 || wet > 0.975) {
                continue;
            }

            const growth =
                Math.sin(0.183 * x + 0.256 * z + 2.35) +
                Math.cos(0.459 * x - 0.073 * z) +
                0.61 * Math.cos(1.09 * x + 1.173 * z);

            if (growth < -0.519 || rnd() > 0.693 + 0.314 * growth - 0.51 * Math.abs(wet - 0.52)) {
                continue;
            }

            if (street(x, z, 0.113) || foot(x, z, 0.163) || houseAt(x, z, 0.815)) {
                continue;
            }

            if (x > -858 && x < -847 && z > 176 && z < 304 && rnd() < 0.783) {
                continue;
            }

            if (x > 88 && x < 195 && z > -2279 && z < -2164) {
                continue;
            }

            const height = 0.746 + 0.153 * growth + 0.429 * rnd() - 0.413 * Math.abs(wet - 0.518);
            side.push(x, cityData.land(x, z) - 0.175, z, height);
        }
    }
};

const getWidthFactor = (blade, m) => {
    if (blade) {
        return 1;
    }

    if (m > 0.5) {
        return 0.786;
    }

    return m ? 0.993 : 0.966;
};

const reeds = () => {
    const geometry = new T.InstancedBufferGeometry();
    const rnd = random(29_101);
    const positions = [];
    const colors = [];
    const index = [];
    const uv = [];

    const vertex = (x, y, z, tint, q) => {
        positions.push(x, y, z);

        for (const c of tint) {
            colors.push(q * c);
        }

        uv.push(x, y);
        return positions.length / 3 - 1;
    };

    const straw = [0.281, 0.151, 0.043];
    const cigar = [0.104, 0.031, 0.009];
    const sage = [0.112, 0.162, 0.024];

    for (let i = 0; i < 9; i++) {
        const a = i * 2.399 + 0.41 * rnd(),
            r = 0.789 * Math.sqrt(rnd());

        const x = r * Math.cos(a);
        const z = r * Math.sin(a);
        const s = 0.813 + 0.329 * rnd();
        const stalk = i < 3;

        for (let j = 0; j < (stalk ? 6 : 5); j++) {
            const blade = stalk && j === 0;
            const seed = rnd();
            const b = a + 2.531 * j + rnd() * 0.957;
            const c = Math.cos(b);
            const v = Math.sin(b);

            let tint;

            if (blade) {
                tint = straw;
            } else if (seed < 0.241) {
                tint = [0.207, 0.229, 0.017];
            } else {
                tint = seed > 0.852 ? [0.093, 0.181, 0.036] : sage;
            }

            const scale = blade ? 1.147 : 0.423 + 0.664 * rnd();
            const h = s * scale;
            const lean = blade ? 0.061 + 0.091 * rnd() : 0.183 + 0.389 * rnd();
            const width = blade ? 0.009 : 0.014 + 0.0159 * rnd();
            let prev;

            for (const m of blade ? [0, 0.498, 1] : [0, 0.316, 0.683, 1]) {
                const wide = m === 1 && !blade ? 0 : width * getWidthFactor(blade, m);

                const radial = lean * m * m;
                const height = h * (m + (blade ? 0 : 1.886 * lean) * m * (1 - m));

                const px = x + c * radial,
                    pz = z + v * radial;

                const tone = (0.109 + 1.031 * Math.sqrt(m)) * (0.767 + 0.597 * seed);
                const id = vertex(px + v * wide, height, pz - c * wide, tint, tone);

                if (wide) {
                    vertex(px - v * wide, height, pz + c * wide, tint, tone * 0.754);
                }

                if (m) {
                    index.push(prev, id, prev + 1);

                    if (wide) {
                        index.push(prev + 1, id, id + 1);
                    }
                }

                prev = id;
            }

            if (blade) {
                const n = 5;

                const ring = (y, ringRadius, ringTint, q) => {
                    const px = x + c * lean * y * y,
                        pz = z + v * lean * y * y;

                    let first;

                    for (let loopRow = 0; loopRow < n; loopRow++) {
                        const angle = (2 * Math.PI * loopRow) / n + b;

                        const id = vertex(
                            px + ringRadius * Math.cos(angle),
                            y * h,
                            pz + ringRadius * Math.sin(angle),
                            ringTint,
                            q * (1 + 0.348 * Math.cos(angle)),
                        );

                        if (loopRow === 0) {
                            first = id;
                        }

                        if (y > 0) {
                            const next = loopRow + 1 === n ? first : id + 1;
                            index.push(id - n, id, next - n, next - n, id, next);
                        }
                    }
                };

                ring(0, 0.0078, straw, 0.139);
                ring(0.485, 0.0064, straw, 0.642);
                ring(0.8, 0.0068, cigar, 0.694);
                ring(0.82, 0.0188, cigar, 0.748);
                ring(0.984, 0.0172, cigar, 0.941);
                ring(1, 0.0076, cigar, 1.34);
                ring(1.043, 0.001, straw, 0.851);
            }
        }
    }

    geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
    geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geometry.setIndex(index);
    return geometry;
};

export const createShoreGrass = world => {
    const limit = world.quality === 2 ? 755 : 463;
    const geometry = reeds();
    const anchor = new T.InstancedBufferAttribute(new Float32Array(4 * limit), 4);
    geometry.setAttribute('anchor', anchor.setUsage(T.DynamicDrawUsage));
    const material = applyCityLighting(world, basic(0xff_ff_ff, {vertexColors: true}), 'blade');
    const base = material.onBeforeCompile;
    const reach = world.quality === 2 ? 66 : 44;

    material.onBeforeCompile = (shader, r) => {
        base(shader, r);

        shader.vertexShader = `attribute vec4 anchor;\nuniform vec4 vehiclePos;\n${shader.vertexShader.replace(
            '#include <begin_vertex>',
            `
      float k=fract(anchor.x*.371+anchor.z*.6231);
      float a=k*6.283;
      vec2 foot=anchor.xz+mat2(cos(a),-sin(a),sin(a),cos(a))*position.xz;
      float away=distance(vehiclePos.xz,foot);
      float scale=1.-smoothstep(${reach * 0.72},${reach}.,away);
      float bent=1.-smoothstep(1.386,2.426,away);
      float h=position.y*anchor.w*scale;
      float air=sin(windT*1.819+foot.x*.34+foot.y*.63)+.25*sin(windT*3.481+anchor.x*.86);
      vec3 transformed=vec3(foot.x,anchor.y+h*(1.-.889*bent),foot.y);
      transformed.xz+=h*h*(vec2(.084,.023)*air+(foot-vehiclePos.xz)*(.198*bent));
      vColor.rgb*=(.738+.487*k)*(1.-.32*bent);
    `,
        )}`;
    };

    material.customProgramCacheKey = () => `reeds/${world.quality}`;
    const body = mesh(world.decor, geometry, material);
    body.layers.set(DRIVER_DETAIL);
    body.frustumCulled = false;

    return (cells, x, z) => {
        const target = anchor.array;
        const max = (reach + 18) ** 2;
        let offset = 0;

        // consider cells closest to the driver first if two banks enter the ring at once
        for (const pass of [0, 1]) {
            for (const cell of cells.values()) {
                const shore = cell.rushes;

                if (!shore?.length) {
                    continue;
                }

                for (let j = 0; j < shore.length && offset < target.length; j += 4) {
                    const d = (shore[j] - x) ** 2 + (shore[j + 2] - z) ** 2;

                    if (d > max || pass !== (d < 31 ** 2 ? 0 : 1)) {
                        continue;
                    }

                    target[offset++] = shore[j];
                    target[offset++] = shore[j + 1];
                    target[offset++] = shore[j + 2];
                    target[offset++] = shore[j + 3];
                }
            }
        }

        geometry.instanceCount = offset / 4;
        updateInstances(anchor, geometry.instanceCount);
    };
};
