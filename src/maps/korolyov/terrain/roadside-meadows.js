import * as T from 'three';

import {random} from '../../../core/planar.js';
import {DRIVER_DETAIL} from '../../../engine/camera/visibility.js';
import {basic, mesh, updateInstances} from '../../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../../engine/lighting/materials.js';

import {populateReedBed, createShoreGrass} from './shoreline.js';

// choose the planting from the ground cover and preserve the footpaths right up to the water
const pitch = 22.5;

const meadowCell = (cityData, cx, cz, n, cell, grass) => {
    const {at, parkGround, street, houseAt, foot, waterDistance, trains} = cityData;
    const p = cell.roots;
    const b = cell.leaves;
    const rnd = random(Math.imul(cx, 1_611_937) ^ Math.imul(cz, 881_573) ^ 0xc_e1_84);
    const scale = pitch / n;
    let offset = 0;

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const x = cx * pitch + (i + 0.06 + rnd() * 0.88) * scale,
                z = cz * pitch + (j + 0.06 + rnd() * 0.88) * scale;

            const k = at(x, z);

            if (k === 0 || (k >= 5 && k <= 11) || (k >= 15 && k !== 255)) {
                continue;
            }

            const water = waterDistance(x, z);

            const forest = k === 1 || k === 2,
                grove = k === 3 || k === 4;

            const patch =
                Math.sin(0.114 * x + 0.163 * z) +
                Math.sin(0.414 * x - 0.194 * z) +
                Math.cos(0.551 * z - 0.857 * x);

            const reeds = water < 6 && patch > -0.637;
            const mown = !reeds && cityData.mown(x, z);

            let density;

            if (reeds) {
                density = 0.94;
            } else if (forest) {
                density = 0.88;
            } else if (grove) {
                density = 0.375;
            } else if (k === 255) {
                density = 0.446;
            } else {
                density = k === 12 ? 0.197 : 0.106;
            }

            if (rnd() > (density + patch * 0.162) * (mown ? 0.349 : 1)) {
                continue;
            }

            if (
                !grass(x, z, 82) ||
                street(x, z, 0.618) ||
                foot(x, z, 0.395) ||
                cityData.courtSurface(x, z, 0.178) ||
                houseAt(x, z, 1.44) ||
                trains.railAt(x, z, 2.77)
            ) {
                continue;
            }

            const y = parkGround(x, z) - 0.148;
            const colour = 0.442 + rnd() * 0.32;

            let height;

            if (reeds) {
                height = 0.87 + rnd() * 0.816;
            } else if (forest) {
                height = 0.394 + rnd() * 0.399;
            } else {
                height = grove ? 0.213 + rnd() * 0.241 : 0.212 + rnd() * 0.258;
            }

            let type;

            if (reeds) {
                type = 3;
            } else if (patch > 1.973) {
                type = 0;
            } else {
                type = grove || patch < 0.534 ? 2 : 1;
            }

            let h;

            if (mown) {
                h = 0.187 + height * 0.104;
            } else {
                h = reeds && n > 10 ? height * 0.766 : height;
            }

            const width = h * (reeds ? 1.379 : 1.55 + rnd() * 0.515);

            const a = Math.PI * rnd(),
                u = width * Math.cos(a),
                v = width * Math.sin(a);

            for (let loopRow = 0; loopRow < 2; loopRow++) {
                p[offset] = x;
                p[offset + 1] = y;
                p[offset + 2] = z;
                p[offset + 3] = h;
                b[offset] = loopRow ? -v : u;
                b[offset + 1] = loopRow ? u : v;
                b[offset + 2] = type;
                b[offset + 3] = colour;
                offset += 4;

                if (!loopRow && !reeds && rnd() > 0.47) {
                    break;
                }
            }
        }
    }

    cell.limit = offset;
    return cell;
};

const lowPlants = (world, radius) => {
    const map = new T.Texture(world.meadows);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 2;
    map.needsUpdate = true;
    const material = applyCityLighting(world, basic(0xff_ff_ff, {map, alphaTest: 0.453}), 'herb');
    const stock = material.onBeforeCompile;

    material.onBeforeCompile = (shader, r) => {
        stock(shader, r);

        shader.vertexShader = `attribute vec4 roots,leaves;
      varying vec3 meadowShade;
      varying vec2 stem;
      uniform vec4 vehiclePos;
    ${shader.vertexShader
        .replace(
            '#include <uv_vertex>',
            `
        #include <uv_vertex>

          vec4 region=leaves.z<.5?vec4(.002,.541,.492,.456):leaves.z<1.5?vec4(.505,.536,.494,.428):
            leaves.z<2.5?vec4(.003,.064,.487,.401):vec4(.506,.061,.491,.412);
          vMapUv=region.xy+uv*region.zw;

        stem=uv;
        vec3 hue=
          leaves.z<.5?vec3(.82,.99,.96):leaves.z<1.5?
            mix(vec3(.251,.366,.121),vec3(.462,.514,.264),smoothstep(.612,.758,leaves.w)):
            leaves.z<2.5?vec3(.539,.611,.389):vec3(.968,1.14,.842);
        meadowShade=hue*(.492+.691*uv.y)*leaves.w;
      `,
        )
        .replace(
            '#include <begin_vertex>',
            `
        vec2 turf=roots.xz;
        float rangeAway=distance(vehiclePos.xz,turf);
        float h=roots.w*uv.y*(1.-smoothstep(${radius * 0.693},${radius.toFixed(2)},rangeAway));
        float narrow=${world.quality ? 'leaves.z>2.5?1.-smoothstep(15.,41.,rangeAway):0.' : '0.'};
        h*=1.-.626*narrow;
        float bend=(1.-smoothstep(1.31,2.64,rangeAway))*uv.y;
        float sway=sin(windT*1.27+turf.x*.231+turf.y*.379)+.391*sin(windT*1.88+turf.y*1.31);
        vec3 transformed=roots.xyz;
        vec2 bendDir=vec2(-leaves.y,leaves.x);
        float tufts=.12-.268*abs(position.x)+.231*(leaves.w-.619);
        transformed.xz+=(position.x*leaves.xy+bendDir*(tufts+.147*uv.y))*(1.-.584*narrow);
        transformed.y-=h*abs(position.x)*.42;
        transformed.y+=h*(1.052-.8*bend);
        transformed.x+=.116*sway*h*uv.y;
        transformed.xz+=(turf-vehiclePos.xz)*(.152*bend*h);
      `,
        )}`;

        shader.fragmentShader = `varying vec3 meadowShade; varying vec2 stem;\n${shader.fragmentShader.replace(
            '#include <map_fragment>',
            `
      #include <map_fragment>
      float root=abs(stem.x-.5);
      float side=smoothstep(.193,.509,root);
      float slit=fract(stem.x*72.15+.76*stem.y+.748*sin(stem.x*17.)+stem.y*.482*sin(stem.x*64.));
      float mown=1.-smoothstep(.0,.384,stem.y);
      float pore=smoothstep(.18,.86,slit)*(1.-smoothstep(.001,.023,fwidth(stem.x)));
      diffuseColor.a*=1.-.627*side-.113*mown-.17*pore;
      diffuseColor.rgb*=meadowShade*(1.-.21*pore);
    `,
        )}`;
    };

    material.customProgramCacheKey = () => `meadow/${world.quality}`;
    return material;
};

// a ragged edge of single blades breaks up the silhouettes beside the wheels
const tufts = (world, n) => {
    const geometry = new T.InstancedBufferGeometry();
    const rnd = random(51_907);
    const vertices = [];
    const colours = [];
    const uv = [];

    const tip = (x, y, z, shade) => {
        vertices.push(x, y, z);

        colours.push(
            (0.128 + 0.342 * y) * shade,
            (0.208 + 0.377 * y) * shade,
            (0.041 + 0.132 * y) * shade,
        );

        uv.push(x, y);
    };

    for (let i = 0; i < 8; i++) {
        const a = 2.39 * i + rnd() * 0.643,
            r = 0.289 + rnd() * 0.588;

        const u = r * Math.cos(a),
            v = r * Math.sin(a);

        for (let j = 0; j < 6; j++) {
            const turn = rnd() * Math.PI;
            const c = Math.cos(turn);
            const s = Math.sin(turn);

            const x = u + rnd() * 0.304 - 0.152,
                z = v + rnd() * 0.304 - 0.152;

            const spread = 0.009 + rnd() * 0.0159;
            const m = 0.61 + 0.834 * rnd();
            tip(x - c * spread, 0, z - s * spread, m * 0.543);
            tip(x + c * spread, 0, z + s * spread, m * 0.717);
            tip(x - 0.186 + rnd() * 0.371, 0.437 + rnd() * 0.446, z + 0.171 - rnd() * 0.342, m);
        }
    }

    geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute('color', new T.Float32BufferAttribute(colours, 3));
    geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));

    const rows = world.quality === 2 ? 2 : 1,
        span = rows * pitch;

    const blade = new T.InstancedBufferAttribute(
        new Float32Array(4 * n * n * (2 * rows + 1) ** 2),
        4,
    );

    geometry.setAttribute('blade', blade.setUsage(T.DynamicDrawUsage));
    const material = applyCityLighting(world, basic(0xff_ff_ff, {vertexColors: true}), 'blade');
    const stock = material.onBeforeCompile;

    material.onBeforeCompile = (shader, r) => {
        stock(shader, r);

        shader.vertexShader = `attribute vec4 blade;
      uniform vec4 vehiclePos;
    ${shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      float k=fract(blade.x*.937+blade.z*.649);
      float a=k*6.283;
      vec2 foot=blade.xz+mat2(cos(a),-sin(a),sin(a),cos(a))*position.xz;
      float away=distance(vehiclePos.xz,foot);
      float scale=(1.-smoothstep(${(span * 0.602).toFixed(2)},${(span - 0.94).toFixed(2)},away));
      float bent=1.-smoothstep(1.48,2.4,away);
      float stalk=scale*(1.-.84*bent)*blade.w;
      vec3 transformed=vec3(foot.x,blade.y+stalk*position.y-.138*(1.-scale),foot.y);
      transformed.x+=.253*stalk*position.y*sin(windT*1.77+foot.x*.371+foot.y*.81);
      vColor.rgb*=.393+.236*k;
    `,
    )}`;
    };

    const body = mesh(world.decor, geometry, material);
    body.layers.set(DRIVER_DETAIL);
    body.frustumCulled = false;

    return (cells, cx, cz) => {
        let offset = 0;
        const target = blade.array;

        for (const cell of cells.values()) {
            if (Math.abs(cell.x - cx) > rows || Math.abs(cell.z - cz) > rows) {
                continue;
            }

            const p = cell.roots;

            for (let i = 0; i < cell.limit; i += 4) {
                if (p[i] === p[i - 4]) {
                    continue;
                }

                target[offset++] = p[i];
                target[offset++] = p[i + 1] - 0.02;
                target[offset++] = p[i + 2];
                target[offset++] = 0.106 + 0.57 * Math.min(p[i + 3], 0.765);
            }
        }

        geometry.instanceCount = offset / 4;
        updateInstances(blade, geometry.instanceCount);
    };
};

export const createRoadsideMeadows = (world, cityData) => {
    let ring;

    if (world.quality === 0) {
        ring = 3;
    } else {
        ring = world.quality === 2 ? 5 : 4;
    }

    let n;

    if (world.quality === 0) {
        n = 10;
    } else {
        n = world.quality === 2 ? 19 : 16;
    }

    const blades = world.quality ? tufts(world, n) : null;
    const shore = world.quality ? createShoreGrass(world) : null;
    const size = 2 * n * n * 4;
    const cells = (ring * 2 + 1) ** 2;
    const geometry = new T.InstancedBufferGeometry();
    const patch = new T.PlaneGeometry(1, 1, world.quality ? 2 : 1, 1);
    geometry.index = patch.index;
    geometry.attributes = patch.attributes;

    const buffer = name => {
        const b = new T.InstancedBufferAttribute(new Float32Array(size * cells), 4);
        b.setUsage(T.DynamicDrawUsage);
        geometry.setAttribute(name, b);
        return b;
    };

    const roots = buffer('roots');
    const leaves = buffer('leaves');
    const bed = mesh(world.decor, geometry, lowPlants(world, ring * pitch - 21));
    bed.frustumCulled = false;
    const zones = new Map();
    const pool = [];
    let last;

    return function* (x, z) {
        const cx = Math.floor(x / pitch),
            cz = Math.floor(z / pitch);

        const centre = cx + cz * 4096;

        if (last === centre) {
            return;
        }

        for (const [key, c] of zones) {
            if (Math.abs(c.x - cx) > ring || Math.abs(c.z - cz) > ring) {
                pool.push(c);
                zones.delete(key);
            }
        }

        // only calculate the leading row on a normal drive, keep the old batch visible until upload
        for (let k = cx - ring; k <= cx + ring; k++) {
            for (let j = cz - ring; j <= cz + ring; j++) {
                const key = k + 4096 * j;

                if (zones.has(key)) {
                    continue;
                }

                const cell = pool.pop() || {
                    roots: new Float32Array(size),
                    leaves: new Float32Array(size),
                };

                cell.x = k;
                cell.z = j;
                zones.set(key, meadowCell(cityData, k, j, n, cell, world.looseGround));

                if (shore) {
                    populateReedBed(cityData, cell, pitch);
                }

                yield;
            }
        }

        let off = 0;

        for (const cell of zones.values()) {
            if (!cell.limit) {
                continue;
            }

            roots.array.set(cell.roots.subarray(0, cell.limit), off);
            leaves.array.set(cell.leaves.subarray(0, cell.limit), off);
            off += cell.limit;
        }

        blades?.(zones, cx, cz);
        shore?.(zones, (cx + 0.5) * pitch, (cz + 0.5) * pitch);
        geometry.instanceCount = off / 4;
        updateInstances(roots, geometry.instanceCount);
        updateInstances(leaves, geometry.instanceCount);
        last = centre;
    };
};
