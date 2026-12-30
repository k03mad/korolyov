import * as T from 'three';

import {DRIVER_DETAIL, MIRROR_DETAIL} from '../../engine/camera/visibility.js';
import {basic} from '../../engine/geometry/primitives.js';

const widths = [0.709, 0.392, 0.489, 0.699, 0.504, 0.534, 0.498, 0.948, 0.816];
export const treeSpecies = widths.length;

export const crownWidth = (type, h, scale) => h * scale * widths[type];

export const crownScale = (x, z, narrow, trim = 1) =>
    narrow ? 0.518 + 0.049 * Math.sin(x * 0.77 + z * 0.181) : trim;

// the distant canopy shares the exact two planes, footprint and atlas of each roadside tree
const packed = new WeakMap();

const tile = trees => {
    if (packed.has(trees)) {
        return packed.get(trees);
    }

    const data = new Float32Array(trees.length * 8);
    let i = 0;

    for (const t of trees) {
        if (t.h < 6.774 || t.body) {
            continue;
        }

        const {x, y, z, h, type} = t;
        const width = crownWidth(type, h, crownScale(x, z, t.pyramid, t.trim));
        const a = (x * 0.373 + z * 0.631) % Math.PI;
        data[i++] = x;
        data[i++] = y + h * 0.482;
        data[i++] = z;
        data[i++] = h;
        data[i++] = width * Math.cos(a);
        data[i++] = width * Math.sin(a);
        data[i++] = type;
        data[i++] = t.tint;
    }

    const view = data.subarray(0, i);
    packed.set(trees, view);
    return view;
};

const skyline = (map, region) => {
    const material = basic(0xff_ff_ff, {map, alphaTest: 0.349});
    material.customProgramCacheKey = () => 'skyline';

    material.onBeforeCompile = program => {
        const tint = 0xff_ff_ff;
        program.uniforms.distant = {value: region};
        program.uniforms.treeLight = {value: new T.Color(tint)};

        program.vertexShader = `
      uniform vec4 distant;
      uniform vec3 treeLight;
      attribute vec4 grove;
      attribute vec4 crown;
      varying vec3 branch;
    ${program.vertexShader
        .replace(
            '#include <uv_vertex>',
            `
      #include <uv_vertex>
      vMapUv.x=(crown.z+.004+uv.x*.992)/${treeSpecies}.;
    `,
        )
        .replace(
            '#include <begin_vertex>',
            `
      float distanceToCar=length(grove.xz-distant.xy);
      vec3 transformed=grove.xyz;
      if(distanceToCar>=distant.z&&distanceToCar<distant.w){
        float edge=smoothstep(distant.w*.806,distant.w,distanceToCar);
        vec2 axis=position.z<.5?crown.xy:vec2(-crown.y,crown.x);
        transformed.xz+=axis*(position.x+(abs(crown.z-7.)<.1?.237:0.));
        transformed.y+=grove.w*(position.y-edge);
        vec3 pigment=mod(floor(crown.w/vec3(65536.,256.,1.)),256.)/255.;
        branch=treeLight*pow(pigment,vec3(2.2))*(.57+.43*min(1.,uv.y*1.46));
      }else branch=vec3(0.);
    `,
        )}`;

        program.fragmentShader = `
      varying vec3 branch;
    ${program.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      outgoingLight*=branch;
      #include <opaque_fragment>
    `,
    )}`;
    };

    return material;
};

// the view down onto a crown needs foliage between the two vertical silhouettes
const canopy = (world, map, region, attributes) => {
    const ring = [0, 0, 1];
    const faces = [];

    for (let i = 0; i < 8; i++) {
        const a = i * Math.PI * 0.25;
        ring.push(Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0);
        faces.push(0, 1 + i, 1 + ((i + 1) % 8));
    }

    const geometry = new T.InstancedBufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(ring, 3));
    geometry.setAttribute('grove', new T.InterleavedBufferAttribute(attributes, 4, 0));
    geometry.setAttribute('crown', new T.InterleavedBufferAttribute(attributes, 4, 4));
    geometry.setIndex(faces);
    geometry.instanceCount = 0;
    const material = basic(0xff_ff_ff, {map, alphaTest: 0.375});
    material.customProgramCacheKey = () => 'skyline-canopy';

    material.onBeforeCompile = shader => {
        const tint = 0xff_ff_ff;
        shader.uniforms.treeLight = {value: new T.Color(tint)};
        shader.uniforms.distant = {value: region};

        shader.vertexShader = `
      uniform vec3 treeLight;
      uniform vec4 distant;
      attribute vec4 grove;
      attribute vec4 crown;
      varying vec3 branch;
      varying float lip;
    ${shader.vertexShader
        .replace(
            '#include <uv_vertex>',
            `
      #include <uv_vertex>
      vMapUv=vec2((crown.z+.5+position.x*.986)/${treeSpecies}.,.636+position.y*.639);
    `,
        )
        .replace(
            '#include <begin_vertex>',
            `
      float above=cameraPosition.y-grove.y-.321*grove.w;
      float radius=distance(cameraPosition.xz,grove.xz);
      float open=smoothstep(.04,.47,above/max(radius,4.));
      vec3 transformed=grove.xyz;
      if(open>0.&&radius<distant.w){
        bool pine=crown.z>3.5&&crown.z<5.5;
        float conic=pine?.968:1.06;
        vec2 shift=mat2(crown.x,crown.y,-crown.y,crown.x)*position.xy;
        transformed.xz+=shift*conic*open;
        float edge=smoothstep(distant.w*.806,distant.w,radius);
        float top=pine?.472:.426;
        transformed.y+=grove.w*(mix(pine?-.144:.045,top,position.z)-edge);
        vec3 pigment=mod(floor(crown.w/vec3(65536.,256.,1.)),256.)/255.;
        float light=.804+.355*position.z+dot(shift,vec2(-.076,.259))/max(.1,length(crown.xy));
        branch=treeLight*pow(pigment,vec3(2.2))*light;
      }else branch=vec3(0.);
      lip=position.z;
    `,
        )}`;

        shader.fragmentShader = `
      varying vec3 branch;
      varying float lip;
    ${shader.fragmentShader
        .replace(
            '#include <alphatest_fragment>',
            `
      diffuseColor.a*=smoothstep(.0,.109,lip);
      #include <alphatest_fragment>
    `,
        )
        .replace(
            '#include <opaque_fragment>',
            `
      outgoingLight*=branch;
      #include <opaque_fragment>
    `,
        )}`;
    };

    const mesh = new T.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.layers.set(DRIVER_DETAIL);
    mesh.visible = false;
    world.decor.add(mesh);
    world.canopy = mesh;
    return geometry;
};

export const buildDistantTrees = (world, registry, map) => {
    const near = 342 * [0.75, 1, 1.22][world.quality];
    const far = Math.min([729, 1093, 1367][world.quality], 1.75 / world.scene.fog.density);

    if (far < near + 73) {
        return;
    }

    const region = new T.Vector4(0, 0, near, far);
    const geometry = new T.InstancedBufferGeometry();

    geometry.setAttribute(
        'position',
        new T.Float32BufferAttribute(
            [
                -0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0, -0.5, -0.5, 1, 0.5, -0.5, 1,
                0.5, 0.5, 1, -0.5, 0.5, 1,
            ],
            3,
        ),
    );

    geometry.setAttribute(
        'uv',
        new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1], 2),
    );

    geometry.setIndex([0, 1, 2, 2, 3, 0, 4, 5, 6, 6, 7, 4]);
    let capacity;

    if (far < 850) {
        capacity = 18_304;
    } else {
        capacity = far < 1130 ? 30_864 : 43_712;
    }

    const array = new Float32Array(capacity * 8);
    const attributes = new T.InstancedInterleavedBuffer(array, 8).setUsage(T.DynamicDrawUsage);
    geometry.setAttribute('grove', new T.InterleavedBufferAttribute(attributes, 4, 0));
    geometry.setAttribute('crown', new T.InterleavedBufferAttribute(attributes, 4, 4));
    const cover = canopy(world, map, region, attributes);
    const mesh = new T.Mesh(geometry, skyline(map, region));
    mesh.frustumCulled = false;
    mesh.layers.set(world.quality === 2 ? MIRROR_DETAIL : DRIVER_DETAIL);
    geometry.instanceCount = 0;
    world.decor.add(mesh);

    let cx = Infinity,
        cz = Infinity;

    return (x, z) => {
        // swap both rings at the same instant, reusing the outer buffers for several neighbourhoods
        region.x = x;
        region.y = z;

        if ((x - cx) ** 2 + (z - cz) ** 2 < 72 * 72) {
            return;
        }

        cx = x;
        cz = z;
        let used = 0;

        registry.patches(x, z, far + 76, 'trees', trees => {
            const chunk = tile(trees);

            if (chunk.length === 0 || used + chunk.length > array.length) {
                return;
            }

            array.set(chunk, used);
            used += chunk.length;
        });

        cover.instanceCount = used / 8;
        geometry.instanceCount = cover.instanceCount;
        attributes.clearUpdateRanges();

        if (used) {
            attributes.addUpdateRange(0, used);
            attributes.needsUpdate = true;
        }
    };
};
