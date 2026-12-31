import * as T from 'three';

import {createInstances} from '../engine/geometry/instances.js';
import {createCanvasTexture, standard, basic} from '../engine/geometry/primitives.js';
import {applyCityLighting} from '../engine/lighting/materials.js';

import {createGarageDoorPool} from './architecture/garage-rows.js';
import {buildCyclePathFurniture} from './furniture/cycle-path.js';
import {createBarrierPools} from './infrastructure/noise-barriers.js';
import {getStoreMaterial} from './shops/interior-glass.js';
import {createAtlasMaterial, getSignMaterial, getPosterMaterial} from './shops/sign-atlas.js';
import {treeSpecies, crownScale, crownWidth} from './vegetation/distant-trees.js';
import {buildTreeDetail} from './vegetation/tree-crown.js';

const unit = () => new T.BoxGeometry(1, 1, 1);

const undergrowth = (world, parent = world.decor, capacity = 6000) => {
    const map = new T.Texture(world.scrub);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    map.needsUpdate = true;
    const material = applyCityLighting(world, basic(0xff_ff_ff, {map, alphaTest: 0.49}), 'tree');
    const stock = material.onBeforeCompile;

    material.onBeforeCompile = (s, r) => {
        stock(s, r);

        s.vertexShader = `attribute vec4 detail;\n${s.vertexShader.replace(
            '#include <uv_vertex>',
            `
      #include <uv_vertex>
      vMapUv=detail.xy+uv*detail.zw;
    `,
        )}`;
    };

    material.customProgramCacheKey = () => `undergrowth/${Boolean(world.cityShadow)}`;

    const batch = createInstances(
        parent,
        new T.PlaneGeometry(1, 1, 1, 3),
        material,
        capacity,
        false,
        true,
    );

    const tiles = [
        [0.002, 0.552, 0.483, 0.447],
        [0.502, 0.552, 0.496, 0.446],
        [0.009, 0.003, 0.459, 0.535],
        [0.498, 0.003, 0.493, 0.539],
    ];

    const patch = (x, y, z, a, k, size, color = 0xe1_df_d0, wide = 1.69, cross = true) => {
        const coords = tiles[k];
        batch.put(color, x, y + size * 0.467, z, size * wide, size, 1, a, ...coords);

        if (cross) {
            batch.put(
                color,
                x,
                y + size * 0.467,
                z,
                size * wide,
                size,
                1,
                a + Math.PI * 0.5,
                ...coords,
            );
        }
    };

    return {...batch, patch};
};

const treeRing = world => {
    const map = createCanvasTexture(256, 256, (ctx, W, H) => {
        ctx.fillStyle = '#50483d';
        ctx.fillRect(0, 0, W, H);
        ctx.translate(128, 128);
        ctx.strokeStyle = '#282628';
        ctx.lineWidth = 7;

        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            ctx.arc(0, 0, 38 + i * 17, 0, Math.PI * 2);
            ctx.stroke();
        }

        for (let j = 0; j < 20; j++) {
            ctx.fillStyle = '#332f29';
            ctx.fillRect(0, 23, 5, 85);
            ctx.rotate(Math.PI * 0.1);
        }

        ctx.fillStyle = '#22211f';
        ctx.beginPath();
        ctx.arc(0, 0, 39, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#888582';
        ctx.lineWidth = 16;
        ctx.strokeRect(4 - 128, 4 - 128, 248, 248);
    });

    const mat = applyCityLighting(world, standard(0xff_ff_ff, 0.34, 0.547, {map}), 'grating');

    return createInstances(
        world.decor,
        new T.PlaneGeometry(1, 1).rotateX(-Math.PI * 0.5),
        mat,
        1250,
    );
};

const greenery = world => {
    const columns = treeSpecies;
    const cell = 448;

    const atlas = createCanvasTexture(columns * cell, 1024, (ctx, width, height) => {
        const im = world.boulevard;

        const frames = [
            [0, 487],
            [488, 790],
            [797, 1205],
            [1205, 1774],
        ];

        for (const [sheet, k] of [
            [world.treeTexture, 0],
            [world.treeTexture, 1],
            [world.birches, 0],
        ]) {
            const innerWidth = sheet.width * 0.25;
            frames.push([k * innerWidth + 2, (k + 1) * innerWidth - 2, sheet]);
        }

        const top = 3;
        frames.push([1, 693, world.willows, top, 619], [699, 1253, world.willows, top, 619]);

        for (const [n, [l, r, image = im, y = 0, h = image.height]] of frames.entries()) {
            ctx.drawImage(image, l, y, r - l, h, n * cell, 0, cell, height);

            if (n > 6) {
                ctx.save();
                ctx.beginPath();
                ctx.rect(n * cell, 0, cell, height);
                ctx.clip();
                ctx.globalCompositeOperation = 'destination-in';
                const gradient = ctx.createLinearGradient(n * cell, 0, (n + 1) * cell, 0);
                const edge = n > 6 ? 0.043 : 0.093;

                for (const [u, a] of [
                    [0, 0],
                    [edge, 1],
                    [1 - edge, 1],
                    [1, 0],
                ]) {
                    gradient.addColorStop(u, `rgba(0,0,0,${a})`);
                }

                ctx.fillStyle = gradient;
                ctx.fillRect(n * cell, 0, cell, height);

                if (n > 6) {
                    const tip = ctx.createLinearGradient(0, 0, 0, height * 0.047);
                    tip.addColorStop(0, 'rgba(0,0,0,0)');
                    tip.addColorStop(1, '#000');
                    ctx.fillStyle = tip;
                    ctx.fillRect(n * cell, 0, cell, height);
                }

                ctx.restore();
            }
        }
    });

    const mat = applyCityLighting(world, basic(0xff_ff_ff, {map: atlas, alphaTest: 0.395}), 'tree');

    const depth = new T.MeshDepthMaterial({
        depthPacking: T.RGBADepthPacking,
        map: atlas,
        alphaTest: 0.46,
        side: T.DoubleSide,
    });

    for (const material of [mat, depth]) {
        const stock = material.onBeforeCompile;

        material.onBeforeCompile = (s, r) => {
            stock(s, r);

            s.vertexShader = `attribute vec4 detail;\n${s.vertexShader.replace(
                '#include <uv_vertex>',
                `#include <uv_vertex>\nvMapUv.x=(detail.x+.004+uv.x*.992)/${columns}.;`,
            )}`;

            // the willow trunk emerges on the left side of the crown
            s.vertexShader = s.vertexShader.replace(
                '#include <begin_vertex>',
                `
        #include <begin_vertex>
        if(abs(detail.x-7.)<.1)transformed.x+=.237;
      `,
            );

            if (material === mat) {
                if (world.quality) {
                    // keep a solid silhouette against the sky throughout the change of detail
                    s.vertexShader = `uniform vec4 chaseEye;\n${s.vertexShader.replace(
                        '#include <begin_vertex>',
                        `
            #include <begin_vertex>
            if(detail.y<-.1&&distance(chaseEye.xyz,cameraPosition)<.015){
              float d=distance(instanceMatrix[3].xz,cameraPosition.xz);
              transformed.x*=smoothstep(27.,56.,d);
            }
          `,
                    )}`;
                }

                s.vertexShader = `varying float crownBase,oblique,whiteLimit;\n${s.vertexShader.replace(
                    '#include <uv_vertex>',
                    `
          #include <uv_vertex>
          crownBase=detail.y;
          whiteLimit=detail.z-(position.y+.482)*length(instanceMatrix[1].xyz);
          vec3 center=instanceMatrix[3].xyz-cameraPosition;
          oblique=abs(dot(center,instanceMatrix[2].xyz));
        `,
                )}`;

                s.fragmentShader = `varying float crownBase,oblique,whiteLimit;\n${s.fragmentShader.replace(
                    '#include <alphatest_fragment>',
                    `
          #include <alphatest_fragment>
          if(whiteLimit>0.){
            diffuseColor.rgb=.75*vec3(.748,.761,.789)+diffuseColor.rgb*.297;
          }
          if(oblique<.113&&length(cameraPosition-vRoadWorld)<6.)discard;
          if(crownBase>0.&&distance(chaseEye.xyz,cameraPosition)<.015){
            float base=1.-smoothstep(24.,48.,distance(cameraPosition,vRoadWorld));
            float foliage=vMapUv.x*${columns}.;
            float trunk=abs(fract(foliage)-(floor(foliage)==7.?.263:.5));
            // inside a birch the fork of the mesh takes over from the trunk printed on the crown
            float birch=(1.-step(.5,abs(floor(foliage)-6.)))*step(.15,crownBase);
            float fork=(.184-.84*trunk)*birch;
            if(vMapUv.y<base*(crownBase+max(0.,fork))*(1.-smoothstep(.082,.151,trunk)))discard;
          }
        `,
                )}`;
            }
        };

        material.customProgramCacheKey = () =>
            material === mat ? 'boulevard-trees' : 'boulevard-depth';
    }

    return {mat, depth};
};

const treePool = world => {
    const {mat, depth} = greenery(world);

    const field = createInstances(
        world.decor,
        new T.PlaneGeometry(1, 1, 1, 3),
        mat,
        8192,
        true,
        true,
    );

    field.item.customDepthMaterial = depth;
    return field;
};

// wrought iron bays along Gagarina, with gold interlocking hoops
const parkRailings = world => {
    const map = createCanvasTexture(768, 448, (ctx, W, H) => {
        ctx.fillStyle = '#24282a';
        ctx.fillRect(0, 32, W, 12);
        ctx.fillRect(0, 82, W, 9);
        ctx.fillRect(0, H - 26, W, 10);
        ctx.fillRect(0, H - 59, W, 8);
        ctx.fillRect(0, 215, W, 9);
        ctx.fillStyle = '#373a39';

        for (let i = 0; i < 18; i++) {
            const u = ((i + 0.5) * W) / 18;
            ctx.fillRect(u - 3.52, 16, 7.04, H - 34);
            ctx.beginPath();
            ctx.moveTo(u - 7.9, 19);
            ctx.lineTo(u, 0);
            ctx.lineTo(u + 7.9, 19);
            ctx.lineTo(u, 29);
            ctx.fill();
        }

        ctx.strokeStyle = '#151a1d';
        ctx.lineWidth = 7.6;

        for (let i = 1; i < 18; i++) {
            ctx.beginPath();
            ctx.arc((i * W) / 18, 63, 18, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.strokeStyle = '#ffdc8c';
        ctx.lineWidth = 7.51;

        for (let i = -2; i <= 2; i++) {
            ctx.beginPath();
            ctx.arc(W * 0.5 + i * 54.3, 219 + (i % 2 ? 25 : -26), 51.5, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.fillStyle = '#f0c482';

        for (const s of [-1, 1]) {
            ctx.fillRect(W * 0.5 + 158 * s, 216, s * 201, 7);
        }
    });

    map.anisotropy = 8;
    map.colorSpace = T.SRGBColorSpace;

    const mat = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.325, 0.474, {map, side: T.DoubleSide, alphaTest: 0.27}),
        'ironwork',
    );

    return createInstances(
        world.decor,
        new T.PlaneGeometry(1, 1).rotateY(-Math.PI * 0.5),
        mat,
        256,
    );
};

const scrollwork = world => {
    // two pressed arcs between each pair of posts, one continuous steel section per instance
    const map = createCanvasTexture(1024, 256, (ctx, W, H) => {
        ctx.strokeStyle = '#ededed';
        ctx.lineWidth = 7.74;
        ctx.lineCap = 'round';
        ctx.beginPath();

        for (const y of [6, 40, H - 39, H - 6]) {
            ctx.moveTo(0, y);
            ctx.lineTo(W, y);
        }

        const width = W / 5;

        for (let i = 0; i < 5; i++) {
            const left = i * width,
                right = left + width;

            ctx.moveTo(left, 6);
            ctx.lineTo(left, H - 6);

            for (const sign of [-1, 1]) {
                const v = sign < 0 ? 40 : H - 39;
                ctx.moveTo(left, v);
                ctx.quadraticCurveTo(left + width * 0.5, v - sign * 41, right, v);
                const u = sign < 0 ? right : left;
                ctx.moveTo(u, 40);
                ctx.quadraticCurveTo(u + sign * 46, H * 0.5, u, H - 39);
            }
        }

        ctx.moveTo(W, 6);
        ctx.lineTo(W, H - 6);
        ctx.stroke();

        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(width * (i + 0.5), 9, 4, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    map.anisotropy = 8;

    const mat = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.258, 0.49, {map, side: T.DoubleSide, alphaTest: 0.274}),
        'ironwork',
    );

    const piece = new T.PlaneGeometry(1, 1).rotateY(-Math.PI * 0.5);
    return createInstances(world.decor, piece, mat, 256);
};

// a tubular outer frame with a second channel above the infill
const roadRailing = world => {
    const map = createCanvasTexture(512, 224, (ctx, W, H) => {
        ctx.fillStyle = '#fff';
        ctx.fillRect(2, 1, W - 4, 6);
        ctx.fillRect(2, 31, W - 4, 5);
        ctx.fillRect(2, H - 6, W - 4, 5);

        for (let i = 0; i < 17; i++) {
            const foot = ((W - 12) * i) / 16;
            const top = i % 4 ? 31 : 2;
            ctx.fillRect(4 + foot, top, i % 4 ? 4 : 6, H - 3 - top);
        }
    });

    map.anisotropy = 8;

    const mat = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.265, 0.527, {map, side: T.DoubleSide, alphaTest: 0.193}),
        'welded',
    );

    return createInstances(
        world.decor,
        new T.PlaneGeometry(1, 1).rotateY(-Math.PI * 0.5),
        mat,
        384,
    );
};

// welded garden mesh with two folded ribs along the width of each panel
const welded = world => {
    const map = createCanvasTexture(512, 384, (ctx, x, y) => {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1.617;
        ctx.beginPath();

        for (let i = 0; i < 42; i++) {
            const u = ((i + 0.5) * x) / 42;
            ctx.moveTo(u, 0);
            ctx.lineTo(u, y);
        }

        for (let i = 0; i < 11; i++) {
            const v = ((i + 0.5) * y) / 11;
            ctx.moveTo(0, v);
            ctx.lineTo(x, v);
        }

        ctx.stroke();
    });

    map.anisotropy = 4;

    const mat = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.243, 0.527, {map, side: T.DoubleSide, alphaTest: 0.184}),
        'welded',
    );

    return createInstances(
        world.decor,
        new T.PlaneGeometry(1, 1).rotateY(-Math.PI * 0.5),
        mat,
        384,
    );
};

const aoMap = () =>
    createCanvasTexture(128, 128, (c, width) => {
        const pixels = c.createImageData(width, width);

        for (let i = 0; i < width * width; i++) {
            const u = Math.abs((i % width) - 63.5) / 64,
                v = Math.abs(Math.trunc(i / width) - 63.5) / 64;

            const d = Math.hypot(Math.max(0, u - 0.74), Math.max(0, v - 0.67));
            pixels.data[i * 4 + 3] = Math.floor(153 * Math.exp(-52 * d * d));
        }

        c.putImageData(pixels, 0, 0);
    });

export const createSectorPools = (world, signMap) => {
    const windows = new T.PlaneGeometry();
    windows.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(12).fill(1), 3));

    const panes = basic(0xff_ff_ff, {
        transparent: true,
        opacity: 0.199,
        depthWrite: false,
        forceSinglePass: true,
    });

    panes.onBeforeCompile = shader => {
        shader.vertexShader = `varying vec2 pane;\n${shader.vertexShader.replace(
            '#include <uv_vertex>',
            '#include <uv_vertex>\npane=uv;',
        )}`;

        shader.fragmentShader = `varying vec2 pane;\n${shader.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
      vec2 edge=abs(pane-.5);
      float streak=.5+.5*cos(pane.x*5.+pane.y*9.);
      float stripe=sin(197.*pane.x+2.32*pane.y);
      float dust=smoothstep(.382,.491,max(edge.x,edge.y))*(.513+.392*stripe);
      diffuseColor.a*=.52+.67*streak+1.07*dust;
      outgoingLight*=.706+.55*pane.y+.093*dust;
      #include <opaque_fragment>
    `,
        )}`;
    };

    const matte = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.124, 0.697, {side: T.FrontSide}),
        'street-pieces',
    );

    const enamel = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.38, 0.42, {side: T.FrontSide}),
        'polished',
    );

    const lamps = basic(0xff_ff_ff, {side: T.FrontSide});
    const signMat = createAtlasMaterial(world, 'sign-led', signMap, 0.24, false);

    const shade = basic(0x0a_10_18, {
        map: aoMap(),
        transparent: true,
        depthWrite: false,
        opacity: 0.754,
    });

    const pool = {
        ...createBarrierPools(world),
        shutters: createGarageDoorPool(world),
        ironwork: scrollwork(world),
        parkRailings: parkRailings(world),
        meshwork: welded(world),
        pickets: roadRailing(world),
        ...buildCyclePathFurniture(world),
        bulk: createInstances(world.decor, unit(), matte, 7200, true),
        trim: createInstances(world.decor, unit(), matte, 11_500, false),
        steel: createInstances(world.decor, unit(), enamel, 9200, true),
        rod: createInstances(
            world.decor,
            new T.CylinderGeometry(0.5, 0.5, 1, 7, 1),
            matte,
            3900,
            true,
        ),
        bright: createInstances(world.decor, unit(), lamps, 6200),
        trees: treePool(world),
        crowns: buildTreeDetail(world, createInstances),
        grilles: treeRing(world),
        beds: undergrowth(world),
        panes: createInstances(world.decor, new T.PlaneGeometry(), panes, 816),
        posters: createInstances(
            world.decor,
            new T.PlaneGeometry(),
            getPosterMaterial(world),
            894,
            false,
            true,
        ),
        doors: createInstances(world.decor, windows, getStoreMaterial(world), 1024, false, true),
        brands: createInstances(
            world.decor,
            new T.PlaneGeometry(),
            getSignMaterial(world),
            1024,
            false,
            true,
        ),
        panels: createInstances(world.decor, new T.PlaneGeometry(), signMat, 3200, false, true),
        shade: createInstances(
            world.floor,
            new T.PlaneGeometry().rotateX(-Math.PI / 2),
            shade,
            3100,
        ),
    };

    pool.shade.item.renderOrder = 2;
    const sets = Object.values(pool);

    const tree = (
        x,
        z,
        h,
        type,
        y = 0,
        tint = 0xff_ff_ff,
        far = false,
        d = Infinity,
        washed = false,
        narrow = false,
        trim = 1,
    ) => {
        const scale = crownScale(x, z, narrow, trim);
        const width = crownWidth(type, h, scale);
        const angle = (x * 0.373 + z * 0.631) % Math.PI;
        // keep the limewash below the lowest leaves on short orchard trees
        const line = washed ? Math.min(h * 0.139, 1.092 + 0.127 * Math.sin(x * 5)) : -1024;
        const base = pool.crowns.plant(x, y, z, angle, h, type, tint, d, line, scale);
        pool.trees.put(tint, x, y + h * 0.482, z, width, h, 1, angle, type, base, line);

        if (!far || world.quality) {
            pool.trees.put(
                tint,
                x,
                y + h * 0.482,
                z,
                width,
                h,
                1,
                angle + Math.PI * 0.5,
                type,
                base,
                line,
            );
        }

        if (far) {
            return;
        }

        pool.shade.put(0xff_ff_ff, x, y - 0.024, z, h * 0.44 * scale, 1, h * 0.39 * scale, angle);

        if (washed) {
            return;
        }

        const green = world.lawn?.(x, z);
        const seed = Math.abs(Math.sin(x * 22.38 + z * 0.268) * 955.97) % 1;

        if (!green && type < 7) {
            pool.grilles.put(0xff_ff_ff, x, y - 0.062, z, 1.763, 1, 1.763);

            if (seed > 0.68) {
                pool.rod.put(0x79_74_70, x, y + 0.166, z, 1.621, 0.644, 1.621);
                pool.rod.put(0x56_49_3a, x, y + 0.49, z, 1.475, 0.045, 1.475);

                pool.beds.patch(
                    x,
                    y + 0.418,
                    z,
                    angle,
                    seed > 0.79 ? 1 : 0,
                    0.797,
                    0xe3_e1_d9,
                    2.1,
                );
            }
        } else {
            const k = seed < 0.187 ? 3 : 2;

            pool.beds.patch(
                x + 0.81,
                y - 0.107,
                z + 0.301,
                angle,
                k,
                0.73 + seed * 0.881,
                0xb7_bd_9c,
                2.312,
            );

            pool.beds.patch(
                x - 1.153,
                y - 0.079,
                z - 0.385,
                angle + 0.78,
                3,
                0.37 + seed * 0.44,
                0xd3_cd_a9,
                2.712,
            );
        }
    };

    return {
        ...pool,
        tree,
        begin() {
            for (const p of sets) {
                p.clear();
            }
        },
        end() {
            for (const p of sets) {
                p.flush();
            }
        },
    };
};
