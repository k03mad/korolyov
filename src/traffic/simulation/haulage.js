import * as T from 'three';

import {getTyreContact} from '../../engine/effects/driving.js';
import {createInstances} from '../../engine/geometry/instances.js';
import {standard, basic, createCanvasTexture} from '../../engine/geometry/primitives.js';
import {applyVehicleFinish} from '../../engine/materials/vehicle-paint.js';
import {buildRollingBody} from '../vehicles/body-parts.js';
import {buildLorry} from '../vehicles/lorries.js';
import {trafficPlates} from '../vehicles/passenger-cars.js';
import {buildCarrier, buildParcelVan} from '../vehicles/vans.js';

import {PEOPLE_CARRIER, BOX_TRUCK, DUMP_TRUCK, FUEL_TRUCK} from './fleet.js';

const {PI} = Math;

// spin the entire tyre, rim and wheel nuts as a unit. Only the front hubs steer
const finish = (w, glass = false) => {
    const window = glass
        ? {transparent: true, opacity: 0.552, depthWrite: false, envMapIntensity: 1.75}
        : {};

    const material = applyVehicleFinish(
        w,
        standard(0xff_ff_ff, glass ? 0.287 : 0.226, glass ? 0.138 : 0.341, {
            vertexColors: true,
            ...window,
        }),
        glass,
    );

    const stock = material.onBeforeCompile;
    const key = material.customProgramCacheKey();
    material.forceSinglePass = true;
    material.customProgramCacheKey = () => `${key}/work/${glass}`;

    material.onBeforeCompile = (shader, r) => {
        stock.call(material, shader, r);

        shader.vertexShader = `
      attribute vec4 hub;
      attribute vec4 detail;
      mat2 rotation2d(float a){
        float s=sin(a),c=cos(a);
        return mat2(c,s,-s,c);
      }
      vec3 rollPart(vec3 v){
        if(hub.w==0.){
          v.xy=rotation2d(detail.z)*v.xy;
        }else{
          v.yz=rotation2d(-detail.x)*v.yz;
          if(hub.w>0.)v.xz=rotation2d(detail.y)*v.xz;
        }
        return v;
      }
    ${shader.vertexShader
        .replace(
            '#include <beginnormal_vertex>',
            `
        #include <beginnormal_vertex>
        objectNormal=rollPart(objectNormal);
      `,
        )
        .replace(
            '#include <begin_vertex>',
            `
        vec3 transformed=rollPart(position-hub.xyz)+hub.xyz;
      `,
        )
        .replace(
            '#include <color_vertex>',
            `
        #include <color_vertex>
        #ifdef USE_INSTANCING_COLOR
          vColor.rgb=color.g<0.?instanceColor:color.rgb;
        #endif
      `,
        )}`;
    };

    return material;
};

// share a single sheet for the registration plates, van graphics and fuel labels
const stickers = () => {
    const registration = trafficPlates();
    const {image} = registration.map;

    const map = createCanvasTexture(1536, 768, ctx => {
        ctx.drawImage(image, 0, 0);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#cc2923';
        ctx.fillRect(0, 336, 768, 112);
        ctx.fillStyle = '#fffef5';
        ctx.font = '900 88px Arial';
        ctx.fillText('ОГНЕОПАСНО', 384, 397, 726);
        ctx.fillStyle = '#131416';
        ctx.fillRect(786, 342, 216, 164);
        ctx.fillStyle = '#f8901c';
        ctx.fillRect(794, 350, 200, 70);
        ctx.fillRect(794, 428, 200, 70);
        ctx.fillStyle = '#15171a';
        ctx.font = 'bold 69px Arial';
        ctx.fillText('33', 894, 391);
        ctx.fillText('1203', 894, 468);
        ctx.save();
        ctx.translate(1145, 449);
        ctx.rotate(PI * 0.25);
        ctx.fillStyle = '#f7f4e3';
        ctx.fillRect(-75, -75, 150, 150);
        ctx.fillStyle = '#c92620';
        ctx.fillRect(-70, -70, 140, 140);
        ctx.restore();
        ctx.fillStyle = '#fffee2';
        ctx.font = 'bold 42px Arial';
        ctx.fillText('3', 1145, 506);
        ctx.beginPath();
        ctx.moveTo(1126, 467);
        ctx.bezierCurveTo(1091, 451, 1128, 425, 1124, 401);
        ctx.lineTo(1142, 425);
        ctx.lineTo(1159, 385);
        ctx.bezierCurveTo(1151, 413, 1205, 447, 1160, 467);
        ctx.fill();

        const marks = [
            ['ГРУЗОВОЕ ТАКСИ', '#254657', '#e28d1c'],
            ['ХЛЕБ', '#884425', '#e2ac45'],
            ['ДОСТАВКА', '#1d4d40', '#91c751'],
        ];

        for (let i = 0; i < marks.length; i++) {
            const [text, blue, orange] = marks[i];
            ctx.save();
            ctx.translate(i * 512, 558);
            ctx.fillStyle = i === 1 ? '#fff5d5' : '#ececea';
            ctx.fillRect(0, 0, 512, 210);
            ctx.fillStyle = blue;
            ctx.fillRect(0, 184, 512, 26);
            ctx.fillStyle = orange;
            ctx.fillRect(0, 170, 512, 14);
            ctx.beginPath();
            ctx.arc(69, 92, 49, 0, PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#fffcde';
            ctx.lineWidth = 7;

            for (let j = 0; j < 3; j++) {
                ctx.beginPath();
                ctx.moveTo(42 + j * 17, 111);
                ctx.lineTo(61 + j * 18, 72);
                ctx.stroke();
            }

            ctx.fillStyle = blue;
            ctx.font = '900 73px Arial';
            ctx.fillText(text, 309, 94, 336);
            ctx.restore();
        }
    });

    registration.map.dispose();
    registration.dispose();
    const material = standard(0xff_ff_ff, 0.127, 0.452, {map, alphaTest: 0.47, side: T.FrontSide});
    material.customProgramCacheKey = () => 'road-markings';

    material.onBeforeCompile = shader => {
        shader.vertexShader = `attribute vec4 detail;\n${shader.vertexShader.replace(
            '#include <uv_vertex>',
            `
      #include <uv_vertex>
      vMapUv=(detail.xy+vec2(.5)+(detail.zw-1.)*vec2(uv.x,1.-uv.y))/vec2(1536.,768.);
      vMapUv.y=1.-vMapUv.y;
    `,
        )}`;
    };

    return material;
};

// the hose follows the local ground level from the manifold to the recessed hatch
const transferLine = world => {
    const n = 48,
        sides = 8;

    const tube = new T.Mesh(
        new T.BufferGeometry(),
        standard(0xff_ff_ff, 0.205, 0.536, {vertexColors: true}),
    );

    tube.receiveShadow = true;
    tube.castShadow = true;
    tube.visible = false;
    world.decor.add(tube);
    let dock = null;

    const pose = p => {
        const {recipe} = p.delivery;
        tube.visible = true;
        tube.position.set(p.x, p.y, p.z);
        tube.rotation.y = -p.a;

        if (dock !== recipe) {
            dock = recipe;

            const dir = -recipe.side,
                forward = 4.23;

            const ground = (u, v) =>
                world.land(p.x + p.c * u - p.s * v, p.z + p.s * u + p.c * v) - p.y;

            const point = (x, y, z) => new T.Vector3(x * dir, ground(x * dir, z) + y, z);

            const curve = new T.CatmullRomCurve3([
                new T.Vector3(dir * 0.303, 0.993 - forward * (p.slope || 0), forward - 0.096),
                new T.Vector3(dir * 0.303, 0.993 - forward * (p.slope || 0), forward + 0.092),
                point(0.371, 0.892, 4.716),
                point(0.476, 0.301, 4.946),
                point(0.836, 0.107, 5.171),
                point(1.403, 0.069, 5.331),
                point(2.073, 0.089, 5.232),
                point(2.591, 0.146, 4.907),
                point(2.573, 0.311, 4.447),
                point(2.58, 0.306, 4.245),
                point(2.58, 0.171, 4.23),
            ]);

            const geometry = new T.TubeGeometry(curve, n, 0.067, sides, false);

            const color = new T.Color(),
                cols = [];

            for (let i = 0; i <= n; i++) {
                const end = i < 3 || i >= n - 2;

                let paintColor;

                if (end) {
                    paintColor = 0xa9_ad_b1;
                } else if (i === 3 || i === n - 3) {
                    paintColor = 0xd0_79_18;
                } else {
                    paintColor = i % 2 ? 0x33_37_3a : 0x15_17_19;
                }

                color.setHex(paintColor);

                for (let j = 0; j <= sides; j++) {
                    cols.push(color.r, color.g, color.b);
                }
            }

            geometry.setAttribute('color', new T.Float32BufferAttribute(cols, 3));
            tube.geometry.dispose();
            tube.geometry = geometry;
        }

        tube.geometry.setDrawRange(0, Math.round(p.hose * n) * 6 * sides);
    };

    return {
        pose,
        clear() {
            tube.visible = false;
        },
    };
};

export const createRoadHaulage = world => {
    const sets = [];
    const hose = transferLine(world);

    const batch = (geometry, material, n = 52, cast = false, detail = true) => {
        const group = createInstances(world.decor, geometry, material, n, cast, detail);
        group.item.frustumCulled = true;
        sets.push(group);
        return group;
    };

    const shade = batch(
        new T.PlaneGeometry().rotateX(-PI * 0.5),
        basic(0xff_ff_ff, {
            map: getTyreContact(1.481),
            transparent: true,
            opacity: 0.923,
            depthWrite: false,
        }),
        66,
        false,
        false,
    );

    shade.item.renderOrder = 3;
    const atlas = batch(new T.PlaneGeometry(), stickers(), 261);
    const m = {solid: finish(world), window: finish(world, true)};
    const models = {};
    const full = [47, 69, 87][world.quality];

    for (const [kind, draw] of [
        [PEOPLE_CARRIER, buildCarrier],
        [BOX_TRUCK, buildParcelVan],
        [DUMP_TRUCK, buildLorry],
        [FUEL_TRUCK, buildLorry],
    ]) {
        models[kind] = [false, true].map(near =>
            buildRollingBody(kind, m, near, draw).map(({geometry, material}) =>
                batch(geometry, material, 52, near && material === m.solid),
            ),
        );
    }

    const add = (p, d) => {
        if (p.unloading && p.hose && !p.motion && d < 93 ** 2) {
            hose.pose(p);
        }

        const slope = p.slope || 0;
        const lean = p.lean || 0;
        const near = d < (full + (p.spec.tandem ? 17 : 0)) ** 2;
        const h = p.y || 0;

        for (const group of models[p.kind][Number(near)]) {
            group.put(p.col, p.x, h, p.z, 1, 1, 1, p.a, p.spin || 0, p.steer || 0, lean, 0, slope);
        }

        const e = p.l * 0.5;

        shade.put(
            0xff_ff_ff,
            p.x,
            h + 0.052,
            p.z,
            p.w * 1.668,
            1,
            p.l * 1.267,
            p.a,
            0,
            0,
            0,
            0,
            slope,
        );

        if (d > 87 ** 2) {
            return;
        }

        const plate = (p.id * 11 + p.kind * 7) & 63,
            px = (plate % 8) * 192,
            py = Math.floor(plate / 8) * 42;

        const van = p.kind === PEOPLE_CARRIER;
        const parcel = p.kind === BOX_TRUCK;

        const label = (x, y, z, a, width, height, u, v, s, t) => {
            const offset = x - y * lean;
            const depth = z + y * slope;

            let slopeAngle;

            if (a === PI) {
                slopeAngle = -slope;
            } else {
                slopeAngle = a ? 0 : slope;
            }

            atlas.put(
                0xff_ff_ff,
                p.x + offset * p.c - depth * p.s,
                h + y + x * lean - z * slope,
                p.z + offset * p.s + depth * p.c,
                width,
                height,
                1,
                p.a + a,
                u,
                v,
                s,
                t,
                slopeAngle,
            );
        };

        let labelRear;

        if (van) {
            labelRear = -2.49;
        } else {
            labelRear = parcel ? -2.843 : -e - 0.043;
        }

        let labelHeight;

        if (van) {
            labelHeight = 0.573;
        } else {
            labelHeight = parcel ? 0.511 : 0.704;
        }

        label(0, labelHeight, labelRear, PI, 0.518, 0.111, px, py, 192, 42);

        let labelFront;

        if (van) {
            labelFront = 2.459;
        } else {
            labelFront = parcel ? e - 0.024 : e + 0.017;
        }

        let labelWidth;

        if (van) {
            labelWidth = 0.808;
        } else {
            labelWidth = parcel ? 0.673 : 0.836;
        }

        label(0, labelWidth, labelFront, 0, 0.518, 0.111, px, py, 192, 42);

        if (parcel && p.id % 5 < 3) {
            for (const s of [-1, 1]) {
                label(
                    s * 1.07,
                    1.926,
                    1.248,
                    -s * PI * 0.5,
                    2.77,
                    1.124,
                    (p.id % 5) * 512,
                    558,
                    512,
                    210,
                );
            }
        } else if (p.kind === FUEL_TRUCK) {
            label(-0.549, 1.522, -e - 0.047, PI, 0.384, 0.286, 786, 342, 216, 164);
            label(-0.61, 1.812, 3.951, 0, 0.376, 0.283, 786, 342, 216, 164);
            label(-0.313, 2.6, 3.84, 0, 1.149, 0.164, 0, 336, 768, 112);

            for (const s of [-1, 1]) {
                const a = -s * PI * 0.5;
                label(s * 1.239, 2.296, 0.86, a, 1.756, 0.239, 0, 336, 768, 112);
                label(s * 1.24, 2.286, -0.842, a, 0.497, 0.497, 1034, 338, 222, 219);
                label(s * 1.24, 2.295, 2.859, a, 0.484, 0.369, 786, 342, 216, 164);
            }
        }
    };

    return {
        add,
        begin() {
            hose.clear();

            for (const b of sets) {
                b.clear();
            }
        },
        flush() {
            for (const b of sets) {
                b.flush();

                if (b.item.visible) {
                    b.item.computeBoundingSphere();
                }
            }
        },
    };
};
