import * as T from 'three';

import {DISTANT_SCENERY, DRIVER_DETAIL, MIRROR_DETAIL} from '../camera/visibility.js';
import {applyCityLighting} from '../lighting/materials.js';

import {mesh, vec, standard, basic, createCanvasTexture} from './primitives.js';

// bake a whole site into indexed buffers, one draw per finish and detail level
const cube = new T.BoxGeometry(1, 1, 1);
const plane = new T.PlaneGeometry();
const shapes = new Map();

const shape = (key, create) => {
    if (!shapes.has(key)) {
        shapes.set(key, create());
    }

    return shapes.get(key);
};

const white = new T.Color(0xff_ff_ff);

export const createGeometryBuilder = parent => {
    const layers = new Map();
    const transform = new T.Matrix4();
    const normal = new T.Matrix3();
    const pos = vec();
    const axis = vec();
    const unit = vec(0, 1, 0);
    const scale = vec();
    const quat = new T.Quaternion();
    const euler = new T.Euler(0, 0, 0, 'YXZ');

    const rgb = new T.Color(),
        v = vec();

    const sets = new Set();
    let range = 0;
    let parentBasis = null;
    let record = null;

    // bake local fixtures into their parent's batches without extra scene nodes
    const pose = (x, y, z, a, draw, size = 1, tilt = 0, roll = 0) => {
        const previous = parentBasis;
        const basis = new T.Matrix4().makeRotationFromEuler(euler.set(tilt, -a, roll, 'YXZ'));
        basis.scale(vec(size, size, size));
        basis.setPosition(x, y, z);
        parentBasis = previous ? basis.premultiply(previous) : basis;
        draw();
        parentBasis = previous;
    };

    const bucket = material => {
        if (!layers.has(range)) {
            layers.set(range, new Map());
        }

        const layer = layers.get(range);

        if (!layer.has(material)) {
            layer.set(material, {p: [], uv: [], col: [], n: [], idx: []});
        }

        const target = layer.get(material);

        if (record && !record.has(target)) {
            record.set(target, target.p.length);
        }

        return target;
    };

    const apply = (mat, color, geo, shade) => {
        const target = bucket(mat);

        if (typeof color === 'number') {
            rgb.setHex(color);
        } else {
            rgb.copy(color || white);
        }

        const {position, normal: ns, uv} = geo.attributes;

        const base = target.p.length / 3,
            {repeat} = mat.userData;

        transform.compose(pos, quat, scale);

        if (parentBasis) {
            transform.premultiply(parentBasis);
        }

        normal.getNormalMatrix(transform);

        for (let i = 0; i < position.count; i++) {
            v.fromBufferAttribute(position, i).applyMatrix4(transform);
            target.p.push(v.x, v.y, v.z);
            v.fromBufferAttribute(ns, i).applyNormalMatrix(normal);
            target.n.push(v.x, v.y, v.z);

            if (repeat) {
                const width = Math.abs(ns.getX(i)) > 0.45 ? scale.z : scale.x;
                const height = Math.abs(ns.getY(i)) > 0.45 ? scale.z : scale.y;
                target.uv.push((uv.getX(i) * width) / repeat, (uv.getY(i) * height) / repeat);
            } else {
                target.uv.push(uv.getX(i), uv.getY(i));
            }

            if (shade) {
                const k = shade[i];
                target.col.push(rgb.r * k, rgb.g * k, rgb.b * k);
            } else {
                target.col.push(rgb.r, rgb.g, rgb.b);
            }
        }

        const idx = geo.index;

        if (idx) {
            for (let i = 0; i < idx.count; i++) {
                target.idx.push(base + idx.array[i]);
            }
        } else {
            for (let i = 0; i < position.count; i++) {
                target.idx.push(base + i);
            }
        }
    };

    const orient = (x, y, z, w, h, d, a = 0, tilt = 0, roll = 0) => {
        pos.set(x, y, z);
        scale.set(w, h, d);
        euler.set(tilt, -a, roll, 'YXZ');
        quat.setFromEuler(euler);
    };

    const box = (mat, col, x, y, z, w, h, d, a = 0, tilt = 0, roll = 0) => {
        orient(x, y, z, w, h, d, a, tilt, roll);
        apply(mat, col, cube);
    };

    const panel = (mat, col, x, y, z, w, h, a = 0, tilt = 0) => {
        orient(x, y, z, w, h, 1, a, tilt);
        apply(mat, col, plane);
    };

    const drum = (mat, col, x, y, z, r, h, top = r, sides = 12, a = 0, factor = 1) => {
        const k = top / r;

        const cylinder = shape(
            `c${sides}:${k.toFixed(3)}`,
            () => new T.CylinderGeometry(k, 1, 1, sides),
        );

        orient(x, y, z, r, h, r * factor, a);
        apply(mat, col, cylinder);
    };

    const orb = (mat, col, x, y, z, rx, ry, rz, sides = 12, a = 0) => {
        const ball = shape(
            `s${sides}`,
            () => new T.SphereGeometry(1, sides, Math.ceil(sides * 0.667)),
        );

        orient(x, y, z, rx, ry, rz, a);
        apply(mat, col, ball);
    };

    const rod = (mat, col, p, q, width, depth = width, sides = 0) => {
        axis.set(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
        const length = axis.length();

        if (length < 0.0005) {
            return;
        }

        pos.set((q[0] + p[0]) * 0.5, (q[1] + p[1]) * 0.5, (q[2] + p[2]) * 0.5);
        quat.setFromUnitVectors(unit, axis.multiplyScalar(1 / length));
        scale.set(width, length, depth);

        apply(
            mat,
            col,
            sides
                ? shape(`t${sides}`, () => new T.CylinderGeometry(0.5, 0.5, 1, sides, 1, true))
                : cube,
        );
    };

    const line = (mat, col, list, width, depth = width, sides = 0) => {
        for (let i = 1; i < list.length; i++) {
            rod(mat, col, list[i - 1], list[i], width, depth, sides);
        }
    };

    const geometry = (
        mat,
        col,
        geo,
        x = 0,
        y = 0,
        z = 0,
        w = 1,
        h = 1,
        d = 1,
        a = 0,
        tilt = 0,
        roll = 0,
    ) => {
        orient(x, y, z, w, h, d, a, tilt, roll);
        apply(mat, col, geo);
    };

    // ordered quad strips with optional custom texture coordinates
    const skin = (mat, col, rows, flip = false, occlusion = null) => {
        const n = rows.length;
        const m = rows[0].length;
        const skinGeometry = new T.BufferGeometry();
        const p = [];
        const uv = [];
        const idx = [];

        for (let i = 0; i < n; i++) {
            for (let j = 0; j < m; j++) {
                const point = rows[i][j];
                p.push(point[0], point[1], point[2]);
                uv.push(point[3] ?? j / (m - 1), point[4] ?? i / (n - 1));
                const b = i * m + j;

                if (i && j) {
                    idx.push(b - m - 1, b - m, b, b - m - 1, b, b - 1);
                }
            }
        }

        skinGeometry.setAttribute('position', new T.Float32BufferAttribute(p, 3));
        skinGeometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));

        if (flip) {
            idx.reverse();
        }

        skinGeometry.setIndex(idx);
        skinGeometry.computeVertexNormals();
        orient(0, 0, 0, 1, 1, 1);

        apply(
            mat,
            col,
            skinGeometry,
            occlusion ? rows.flatMap(row => row.map(point => occlusion(point))) : null,
        );
    };

    // tag a range of vertices for a moving part without splitting its draw call
    const part = (mat, key, value, build) => {
        const target = bucket(mat);
        const start = target.p.length / 3;
        build();
        target.channels ??= new Map();
        const {channels} = target;

        if (!channels.has(key)) {
            channels.set(key, []);
        }

        channels.get(key).push([start, target.p.length / 3, value]);
    };

    // a removable object can span several materials and levels of detail
    const socket = (bind, build) => {
        const previous = record;
        record = new Map();
        build();

        for (const [target, first] of record) {
            if (first !== target.p.length) {
                (target.sockets ??= []).push([bind, first, target.p.length]);
            }
        }

        record = previous;
    };

    const finish = () => {
        for (const [limit, layer] of layers) {
            const group = new T.Group();
            parent.add(group);
            group.userData.range = limit;

            for (const [material, {p, uv, col, n, idx, channels, sockets}] of layer) {
                const g = new T.BufferGeometry();
                g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
                g.setAttribute('normal', new T.Float32BufferAttribute(n, 3));
                g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
                g.setAttribute('color', new T.Float32BufferAttribute(col, 3));

                if (channels) {
                    for (const [key, ranges] of channels) {
                        const width = Array.isArray(ranges[0][2]) ? ranges[0][2].length : 1;
                        const field = new Float32Array((p.length / 3) * width);

                        for (const [a, b, value] of ranges) {
                            if (width === 1) {
                                field.fill(value, a, b);
                            } else {
                                for (let j = a; j < b; j++) {
                                    field.set(value, j * width);
                                }
                            }
                        }

                        g.setAttribute(key, new T.BufferAttribute(field, width));
                    }
                }

                if (sockets) {
                    for (const [bind, start, end] of sockets) {
                        bind(g, start, end, material);
                    }
                }

                g.setIndex(idx);
                g.computeBoundingSphere();
                const item = mesh(group, g, material);

                item.castShadow =
                    !material.transparent &&
                    material.isMeshStandardMaterial &&
                    material.userData.shadow !== false;

                item.receiveShadow = true;
            }

            sets.add(group);
        }

        layers.clear();
    };

    const show = (distance, edge, limitReflections = false) => {
        for (const g of sets) {
            const limit = g.userData.range;
            g.visible = !limit || distance < limit;

            if (!g.visible || edge === undefined) {
                continue;
            }

            // use the nearest edge of the site so a large building drops out as a whole
            let layer = 0;

            if (limit && edge >= limit * 0.392) {
                layer = DRIVER_DETAIL;
            } else if (limitReflections && edge > 480) {
                layer = DISTANT_SCENERY;
            } else if ((limit && edge >= limit * 0.171) || (limitReflections && edge > 220)) {
                layer = MIRROR_DETAIL;
            }

            if ((g.userData.current ?? 0) === layer) {
                continue;
            }

            for (const item of g.children) {
                item.layers.set(layer);
            }

            g.userData.current = layer;
        }
    };

    return {
        box,
        rod,
        line,
        panel,
        orb,
        drum,
        geometry,
        skin,
        part,
        pose,
        socket,
        finish,
        show,
        level(metres = 0) {
            range = metres;
        },
    };
};

export const createAtlasTile = (image, col, row, nx = 2, ny = 2, pixels = 576) => {
    const map = createCanvasTexture(pixels, pixels, (ctx, w, h) => {
        const dx = image.width / nx,
            dy = image.height / ny;

        if (dx <= 4 || dy <= 4 || col < 0 || col >= nx || row < 0 || row >= ny) {
            throw new Error(`Invalid texture tile ${[col, row, nx, ny]}`);
        }

        ctx.drawImage(image, dx * col + 2, dy * row + 2, dx - 4, dy - 4, 0, 0, w, h);
    });

    map.wrapT = T.RepeatWrapping;
    map.wrapS = T.RepeatWrapping;
    map.anisotropy = 6;
    return map;
};

const light = (hex, n = 1) => new T.Color(hex).multiplyScalar(0.86 * n);

export const getBuildingMaterials = world => {
    if (world.materialKit) {
        return world.materialKit;
    }

    const ambient = 0.032;

    const solid = (metal, rough, tint, glow = ambient, more = {}) =>
        applyCityLighting(
            world,
            standard(0xff_ff_ff, metal, rough, {
                vertexColors: true,
                emissive: tint,
                emissiveIntensity: glow,
                side: T.DoubleSide,
                ...more,
            }),
            'landmark',
        );

    const rock = (i, repeat, col) => {
        const map = createAtlasTile(world.materialSheets, i % 2, Math.floor(i / 2));

        const m = solid(0.035, 0.831, col, ambient, {
            map,
            bumpMap: map,
            bumpScale: 0.067,
            emissiveMap: map,
        });

        m.userData.repeat = repeat;
        return m;
    };

    const lamp = basic(0xff_ff_ff, {vertexColors: true});
    const matte = solid(0.041, 0.81, 0x29_30_3c);
    const metal = solid(0.471, 0.324, 0x16_1b_22);
    const gold = solid(0.672, 0.251, 0xff_9e_12, 0.022);
    const glass = solid(0.62, 0.126, 0x28_40_61);
    const porcelain = solid(0.113, 0.64, 0xff_dc_b3, 0.018);

    const brick = rock(0, 3.8, 0xff_9f_65),
        cream = rock(1, 6.1, 0xff_d6_9e);

    const granite = rock(2, 4.1, 0xb4_be_c6);

    for (const [i, material] of [brick, cream, porcelain, granite, gold].entries()) {
        const compose = material.onBeforeCompile;

        material.onBeforeCompile = (s, r) => {
            compose(s, r);
            const glow = 0.054;

            s.fragmentShader = s.fragmentShader.replace(
                '#include <opaque_fragment>',
                `
        vec3 wn=inverseTransformDirection(normal,viewMatrix);
        vec2 st=vRoadWorld.xz;
        float h=max(.0,vRoadWorld.y-townHeight(vRoadWorld.xz));
        float lateral=mix(st.x,st.y,smoothstep(.35,.76,abs(wn.x)));
        float vertical=abs(wn.y);
        float stepSize=${material === brick ? '11.4' : '5.42'};
        float distanceFromLight=abs(fract(lateral/stepSize)-.5)*stepSize;
        float spread=1.04+max(.0,h)*.234;
        float glow=exp(-pow(distanceFromLight/spread,2.))*exp(-abs(h-2.)*.108);
        float wash=glow*.862+.132*(.5+.5*wn.x)*(1.-vertical);
        float uplights=max(.0,.68*wn.x-.34*wn.z+.38);
        float relief=.81+.19*sin(lateral*.918);
        float bands=mix(.72,1.,smoothstep(.15,.43,fract(h*.211)));
        float rays=wash+uplights*relief*.227;
        float bounce=max(.0,.24+.14*wn.z-.23*wn.y);
        float lightAtBase=smoothstep(.0,.358,h);
        vec3 flood=diffuseColor.rgb*vec3(1.,.674,.398)*(rays+bounce*.34)*bands;
        ${
            material === gold
                ? `
          float direction=clamp(dot(wn,normalize(vec3(.924,.5,-.4)))*.5+.5,0.,1.);
          vec3 sky=reflect(-normalize(cameraPosition-vRoadWorld),wn);
          vec3 polar=vec3(.185,.073,.004)+.743*pow(direction,3.)*vec3(1.,.61,.086);
          polar+=vec3(.898,.584,.261)*pow(1.-abs(.023-sky.y),5.);
          polar+=vec3(1.,.77,.441)*pow(max(.0,dot(sky,normalize(vec3(.16,.33,-.74)))),19.);
          polar+=vec3(.784,.323,.037)*abs(sin(sky.x*8.6+sky.z*13.8))*.123;
          outgoingLight=mix(outgoingLight,polar,.555);
        `
                : `
          outgoingLight+=flood*${glow.toFixed(3)};
          outgoingLight*=.62+.38*lightAtBase;
        `
        }
        #include <opaque_fragment>
      `,
            );
        };

        material.customProgramCacheKey = () => `uplight/${i}`;
    }

    const shadow = basic(0xff_ff_ff, {
        map: world.lamp,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
        vertexColors: true,
    });

    world.materialKit = {
        matte,
        metal,
        lamp,
        gold,
        glass,
        porcelain,
        brick,
        cream,
        granite,
        light,
        shadow,
    };

    if (world.facing) {
        const map = createAtlasTile(world.facing, 1, 1, 3, 3, 432);
        map.wrapT = T.MirroredRepeatWrapping;
        map.wrapS = T.MirroredRepeatWrapping;

        const corrugated = solid(0.161, 0.586, 0x29_33_42, ambient, {
            map,
            bumpMap: map,
            bumpScale: 0.117,
        });

        corrugated.userData.repeat = 1.871;
        world.materialKit.corrugated = corrugated;
        const brickMap = createAtlasTile(world.facing, 2, 0, 3, 3, 384);
        brickMap.repeat.set(1, 1.421);

        const limeBrick = solid(0.033, 0.846, 0x3e_37_31, ambient, {
            map: brickMap,
            bumpMap: brickMap,
            bumpScale: 0.036,
        });

        limeBrick.userData.repeat = 1.957;
        world.materialKit.limeBrick = limeBrick;
    }

    if (world.aggregate) {
        {
            const map = world.streetMap(2);

            const paving = solid(0.014, 0.902, 0x24_30_3a, ambient, {
                map,
                bumpMap: map,
                bumpScale: 0.061,
            });

            paving.userData.repeat = 1.923;
            world.materialKit.pavers = paving;
        }

        for (const [name, i, k] of [
            ['rubble', 0, 3.813],
            ['gravel', 1, 4.431],
            ['concrete', 2, 4.094],
            ['plaster', 3, 2.824],
        ]) {
            const map = createAtlasTile(world.aggregate, i % 2, Math.floor(i / 2));
            map.wrapT = T.MirroredRepeatWrapping;
            map.wrapS = T.MirroredRepeatWrapping;

            const m = solid(0.017, 0.908, 0x20_28_38, ambient, {
                map,
                bumpMap: map,
                bumpScale: i < 2 ? 0.132 : 0.041,
            });

            m.userData.repeat = k;
            world.materialKit[name] = m;
        }
    }

    return world.materialKit;
};
