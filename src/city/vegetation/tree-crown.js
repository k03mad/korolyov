import * as T from 'three';

import {random, TAU} from '../../core/planar.js';
import {DRIVER_DETAIL} from '../../engine/camera/visibility.js';
import {createGeometryBuilder} from '../../engine/geometry/assembly.js';
import {standard, basic, createCanvasTexture} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';

import {buildConifers} from './conifers.js';

// the unused alpha plane carries the horizontal scars of birch bark at no extra texture bind
const lenticels = (ctx, w, h, rng) => {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = '#000';
    ctx.fillStyle = '#000';
    ctx.lineCap = 'butt';

    for (let i = 0; i < 1721; i++) {
        const x = rng() * w,
            y = rng() * h;

        const width = i < 157 ? 3.81 + rng() * 22.612 : 0.46 + rng() * 6.93;
        const large = i < 48;
        const crown = large ? 2.48 + rng() * 8.35 : rng() * 1.056;
        const k = large ? 2.24 : 1.027;
        const rise = (rng() - 0.5) * k;
        ctx.globalAlpha = large ? 0.854 : 0.13 + 0.57 * rng();
        ctx.lineWidth = k * rng() + 0.494;
        ctx.beginPath();
        ctx.moveTo(x - width * 0.521, y);
        ctx.lineTo(x - width * 0.182, y - 0.441 * rise);
        ctx.lineTo(x + 0.161 * width, y - 0.362 * crown);
        ctx.lineTo(x + 0.557 * width, y + rise);
        ctx.stroke();

        if (large) {
            for (const side of [-1, 1]) {
                ctx.beginPath();
                ctx.moveTo(x - 0.511 * width, y);

                for (let loopIndex = 0; loopIndex < 16; loopIndex++) {
                    const t = loopIndex / 16;

                    ctx.lineTo(
                        x + width * (t - 0.5),
                        y +
                            side * crown * (0.15 + 0.577 * rng()) * Math.sin(Math.PI * t) +
                            t * rise,
                    );
                }

                ctx.fill();
            }

            for (let j = 0; j < 21; j++) {
                ctx.globalAlpha = 0.212 + rng() * 0.539;

                ctx.fillRect(
                    x + width * (rng() - 0.82),
                    y + (rng() - 0.51) * crown * 2.15,
                    1.363 + rng() * 8.22,
                    rng() + 0.573,
                );
            }
        }
    }

    ctx.restore();
};

const ridges = birch => {
    const rng = random(247);

    const map = createCanvasTexture(256, 512, (ctx, w, h) => {
        ctx.fillStyle = '#b2a497';
        ctx.fillRect(0, 0, w, h);
        ctx.lineCap = 'round';

        for (let i = 0; i < 1370; i++) {
            const width = i < 227 ? 4.6 + rng() * 13 : 0.37 + rng() * 3.05;

            const x = rng() * w,
                y = rng() * (h + 154) - 154;

            const span = (i < 227 ? 81 : 11) + rng() * 126;

            const k = rng(),
                offset = rng() * 13 - 6;

            ctx.globalAlpha = 0.08 + rng() * 0.51;

            for (const side of [-1, 1]) {
                const a = x + side * 0.37 * width;
                ctx.beginPath();
                ctx.moveTo(a, y);

                ctx.bezierCurveTo(
                    a + offset,
                    y + span * 0.43,
                    a - offset * 0.62,
                    y + 0.72 * span,
                    a + offset * 0.433,
                    y + span,
                );

                if (k < 0.7 && side < 0) {
                    ctx.strokeStyle = '#372f29';
                } else {
                    ctx.strokeStyle = k > 0.78 ? '#7b816d' : '#faf2e2';
                }

                ctx.lineWidth = width * (side < 0 ? 0.745 : 0.52);
                ctx.stroke();
            }
        }

        if (birch) {
            lenticels(ctx, w, h, rng);
        }
    });

    map.wrapT = T.MirroredRepeatWrapping;
    map.wrapS = T.MirroredRepeatWrapping;
    return map;
};

const point = (y, r = 0, a = 0) => new T.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);

// a shared branching structure sits within the distant photographic canopy
const model = (bark, leaves) => {
    const g = new T.Group();
    const builder = createGeometryBuilder(g);
    const rng = random(23_711);

    const branch = (path, radii, sides, tone) => {
        const rows = [];
        let along = 0;
        const radial = new T.Vector3();
        const normal = new T.Vector3();
        const tangent = new T.Vector3();

        for (let i = 0; i < path.length; i++) {
            const q = path[i];
            const a = path[Math.max(0, i - 1)];
            const b = path[Math.min(path.length - 1, i + 1)];
            tangent.subVectors(b, a).normalize();
            radial.set(tangent.y, -tangent.x, 0).normalize();
            normal.crossVectors(radial, tangent);

            if (i) {
                along += q.distanceTo(a);
            }

            const row = [];

            for (let j = 0; j <= sides; j++) {
                const angle = (j * TAU) / sides + 0.06 * i,
                    r = radii[i] * (1 + 0.085 * Math.cos(5 * angle + i * 0.75));

                const x = r * Math.cos(angle),
                    z = r * Math.sin(angle);

                row.push([
                    q.x + x * radial.x + z * normal.x,
                    q.y + x * radial.y + z * normal.y,
                    q.z + x * radial.z + z * normal.z,
                    j / sides,
                    along * 0.646,
                ]);
            }

            rows.push(row);
        }

        builder.skin(bark, tone, rows);
    };

    const stem = [
        point(-0.183),
        point(0.11),
        point(0.587, 0.018, 1),
        point(1.984, 0.078, 0.565),
        point(2.816, 0.141, 0.87),
        point(3.964, 0.145, 1.916),
        point(5.831, 0.337, 1.153),
    ];

    branch(stem, [0.338, 0.265, 0.208, 0.184, 0.146, 0.119, 0.047], 9, 0xc9_c1_b6);

    for (let i = 0; i < 4; i++) {
        const a = (TAU * i) / 4 + rng() * 0.381;

        branch(
            [point(-0.254, 0.568, a), point(0.074, 0.236, a), point(0.451, 0.104, a)],
            [0.081, 0.122, 0.079],
            4,
            0x89_7f_74,
        );
    }

    const twig = (base, centre, a, length, lean) => {
        const c = Math.cos(a),
            s = Math.sin(a);

        const tilt = (rng() - 0.5) * 0.81;
        const rows = [];
        // put the first few pixels of the stem inside the wood
        const root = centre.clone().lerp(base, 0.093);

        for (const t of [0, 0.48, 1]) {
            const row = [];

            for (const v of [-1, 0, 1]) {
                const u = v * 0.531 * length;
                const d = t * length * lean - 0.173 * Math.abs(v);

                row.push([
                    root.x + c * d - s * u,
                    root.y +
                        length * t * (0.959 - lean * 0.562) +
                        0.141 * Math.sin(3 * t) +
                        u * tilt,
                    root.z + s * d + c * u,
                    0.5 + v * 0.49,
                    t * 0.984 + 0.008,
                ]);
            }

            rows.push(row);
        }

        const tone = new T.Color().setScalar(0.534 + centre.y * 0.078 + rng() * 0.16);
        builder.skin(leaves, tone, rows);
    };

    for (let i = 0; i < 7; i++) {
        const a = i * 2.39,
            y = 1.745 + i * 0.366;

        const foot = point(y, 0.056, 0.78);
        const elbow = point(y + 0.472 + rng() * 0.232, 0.447 + rng() * 0.154, a);
        const tip = point(y + 1.032 + rng() * 0.769, 1.213 + rng() * 0.698, a + 0.154);
        const fork = point(y + 1.131 + rng() * 0.571, 1.396 + rng() * 0.431, a - 0.546);

        const middle = elbow
            .clone()
            .lerp(tip, 0.679)
            .add(point(-0.024, 0.103, a + 1));

        branch(
            [foot, elbow, middle, tip],
            [0.139 - i * 0.009, 0.078 - i * 0.005, 0.043, 0.012],
            5,
            0xab_a3_95,
        );

        branch([elbow, fork], [0.061 - i * 0.005, 0.015], 4, 0x9b_90_82);

        // fold the branch cards around the fork to give them depth from side-on
        for (let k = 0; k < 3; k++) {
            const centre = k === 0 ? fork : tip;
            let rotation;

            if (k === 0) {
                rotation = -0.761;
            } else {
                rotation = k === 1 ? 0.036 : 1.027;
            }

            const angle = a + rotation + rng() * 0.186;
            const length = 0.94 + rng() * 0.505;
            const lean = 0.536 + rng() * 0.319;
            twig(k === 0 ? elbow : middle, centre, angle, length, lean);
        }
    }

    builder.finish();
    const geo = material => g.children[0].children.find(o => o.material === material).geometry;
    return [geo(bark), geo(leaves)];
};

const limewash = material => {
    const base = material.onBeforeCompile;

    material.onBeforeCompile = (p, r) => {
        base(p, r);

        p.vertexShader = `attribute vec4 detail; varying vec4 trunkZone;\n${p.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\ntrunkZone=detail;\ntrunkZone.z+=position.y*length(instanceMatrix[1].xyz);',
        )}`;

        p.vertexShader = p.vertexShader.replace(
            '#include <uv_vertex>',
            `
      #include <uv_vertex>
      #ifdef USE_BUMPMAP
        if(detail.y>.5)vBumpMapUv=vBumpMapUv.yx*vec2(1.22,.679);
      #endif
    `,
        );

        p.fragmentShader = `varying vec4 trunkZone;\n${p.fragmentShader.replace(
            '#include <color_fragment>',
            `
      #include <color_fragment>
      float whiteLimit=trunkZone.x;
      if(trunkZone.y>.5){
        float above=trunkZone.z;
        vec2 uv=vec2(vMapUv.x+.183*trunkZone.w,above*.531+trunkZone.w);
        float fleck=texture2D(map,uv).a;
        float split=texture2D(map,vec2(uv.y*1.331,uv.x*.694+.018*fleck)).g;
        float pale=smoothstep(.262,.841,fleck);
        float knot=texture2D(map,vec2(uv.x*2.13,uv.y*.735)).r;
        float worn=smoothstep(.073,.37,knot+.046*sin(uv.y*8.01));
        float peel=smoothstep(.118,1.837,above+.57*worn-.346*split);
        float paper=mix(.94+.117*split,.706+.321*knot,worn*peel);
        float grain=smoothstep(.068,.28,split);
        vec3 silver=vec3(.883,.938,.977)*(.831+.427*split)*paper;
        vec3 wood=.019+vec3(.084,.082,.079)*split;
        vec3 dark=wood+diffuseColor.rgb*(.348+grain*.351);
        vec3 bark=mix(wood,silver,pale*(.736+.264*grain));
        diffuseColor.rgb=mix(dark,bark,clamp(.163*grain+.926*peel-.06*worn,.0,1.));
      }
      if(whiteLimit> -102.){
        float bark=texture2D(map,vMapUv).g;
        float dab=smoothstep(-.009,.033,whiteLimit-trunkZone.z+.087*bark);
        vec3 pigment=vec3(.732,.749,.744)*(.611+.937*bark);
        pigment*=.554+.446*smoothstep(-1.096,-.817,trunkZone.z-whiteLimit);
        diffuseColor.rgb=mix(diffuseColor.rgb,pigment,dab*.959);
      }
    `,
        )}`;
    };

    return material;
};

export const buildTreeDetail = (world, instances) => {
    const bark = ridges(true);

    const barkMat = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.013, 0.913, {
            map: bark,
            bumpMap: bark,
            bumpScale: 0.061,
            vertexColors: Boolean(world.quality),
        }),
        'trunk',
    );

    const stem = instances(
        world.decor,
        new T.CylinderGeometry(0.314, 0.51, 1, 7, 1, true),
        limewash(
            world.quality
                ? applyCityLighting(world, standard(0xff_ff_ff, 0, 0.92, {map: bark}), 'trunk')
                : barkMat,
        ),
        488,
        false,
        true,
    );

    let limbs;
    let leaves;

    if (world.quality) {
        const map = new T.Texture(world.crown);
        map.colorSpace = T.SRGBColorSpace;
        map.anisotropy = 4;
        map.needsUpdate = true;

        const leafMat = applyCityLighting(
            world,
            basic(0xff_ff_ff, {map, alphaTest: 0.869, vertexColors: true}),
            'tree',
        );

        const augment = leafMat.onBeforeCompile;

        leafMat.onBeforeCompile = (shader, renderer) => {
            augment(shader, renderer);

            shader.fragmentShader = shader.fragmentShader.replace(
                '#include <map_fragment>',
                `
        vec4 tip=texture2D(map,vMapUv);
        if(tip.b>.246||tip.r>.352)discard;
        diffuseColor*=tip;
      `,
            );

            shader.vertexShader = `attribute vec4 detail;\n${shader.vertexShader.replace(
                '#include <uv_vertex>',
                `
        #include <uv_vertex>
        vMapUv=.5*(uv+vec2(mod(detail.x,2.),1.-floor(detail.x*.5)));
      `,
            )}`;
        };

        leafMat.customProgramCacheKey = () => 'close-leaves';
        const [trunk, stems] = model(barkMat, leafMat);
        limbs = instances(world.decor, trunk, limewash(barkMat), 292, false, true);
        leaves = instances(world.decor, stems, leafMat, 292, false, true);

        // distant reflection and shadow passes already have the full tree silhouette
        for (const pool of [limbs, leaves]) {
            pool.item.layers.set(DRIVER_DETAIL);
        }
    }

    const sets = world.quality ? [stem, limbs, leaves] : [stem];
    const forest = world.quality ? buildConifers(world, world.decor, 142) : null;

    if (forest) {
        sets.push(forest);
    }

    const close = (world.quality === 2 ? 81 : 63) ** 2;

    const plant = (x, y, z, a, h, type, tint, d, line, scale = 1) => {
        if (
            forest &&
            (type === 4 || type === 5) &&
            d < 98 ** 2 &&
            forest.tree(x, y, z, a, h, tint, type - 4, scale)
        ) {
            return -1;
        }

        if (d > close) {
            return 0;
        }

        const birch = type === 6,
            tone = birch ? 0xee_db_c9 : 0x73_5f_51;

        const streak = birch ? (x * 0.774 + z * 0.237) % 1 : 0;

        if (!leaves || type === 4 || type === 5 || limbs.full()) {
            const width = Math.max(0.194, h * 0.028 * scale);

            stem.put(
                tone,
                x,
                y + h * 0.161,
                z,
                width,
                h * 0.356,
                width,
                a,
                line,
                birch ? 1 : 0,
                h * 0.161,
                streak,
            );

            return 0.105;
        }

        const ratio = h * 0.093;
        let spread;

        if (type === 7) {
            spread = 1.194;
        } else if (type === 1) {
            spread = 0.541;
        } else if (type === 2) {
            spread = 0.781;
        } else {
            spread = birch ? 0.702 : 0.993;
        }

        const span = spread * scale * (0.88 + 0.187 * Math.cos(x * 7.31 - z * 3.2)) * ratio;
        let form;

        if (birch || type === 1 || type === 7) {
            form = 1;
        } else {
            form = type === 2 || type === 3 ? 2 : 0;
        }

        limbs.put(
            birch ? 0xff_fd_fd : 0x8e_75_61,
            x,
            y,
            z,
            span,
            ratio,
            span,
            a,
            line,
            birch ? 1 : 0,
            0,
            streak,
        );

        leaves.put(tint, x, y, z, span, ratio, span, a, form);
        return birch ? 0.207 : 0.23;
    };

    const parts = () => sets.flatMap(s => (s === forest ? s.parts() : [s]));

    return {
        plant,
        parts,
        flush() {
            for (const b of sets) {
                b.flush();
            }
        },
        clear() {
            for (const b of sets) {
                b.clear();
            }
        },
    };
};
