import * as T from 'three';

import {random} from '../../core/planar.js';
import {createCanvasTexture, standard, basic} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';
import {applyVehicleFinish} from '../../engine/materials/vehicle-paint.js';

const {PI} = Math;

const strip = 88,
    wide = 2256;

// every train has two ends displaying the same destination and inventory number
const routeBoards = sets => {
    const count = sets.length;

    const map = createCanvasTexture(wide, strip * count, ctx => {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (const [i, t] of sets.entries()) {
            t.signRow = (i + 0.001) / count;

            const {
                model: {type, series},
                label,
                serial,
            } = t;

            const old = type === 'ed';
            const iv = type === 'ivolga';
            ctx.save();
            ctx.translate(0, i * strip);
            ctx.fillStyle = old ? '#242a23' : '#172128';
            ctx.fillRect(0, 0, 636, strip);
            const title = type === 'ep' && label === 'МОСКВА' ? 'МОСКВА ЯРОСЛАВСКАЯ' : label;

            if (old) {
                ctx.fillStyle = '#d8dc9c';
            } else {
                ctx.fillStyle = iv ? '#dff1ed' : '#fff8e4';
            }

            ctx.font = old ? '700 62px Arial' : '700 66px Arial';
            ctx.fillText(title, 318, 48, 574);
            ctx.fillStyle = '#24282f95';

            for (let x = 0; x < 633; x += 5) {
                ctx.fillRect(x, 0, 1.121, strip);
            }

            for (let y = 0; y < strip; y += 5) {
                ctx.fillRect(0, y, 636, 1.234);
            }

            ctx.fillStyle = '#e3ded4';
            ctx.font = '900 83px Arial';
            ctx.fillText(serial, 768, 48, 218);
            ctx.fillText(series, 1021, 47, 247);
            ctx.fillStyle = old ? '#e4e0da' : '#152030';
            ctx.font = '700 63px Arial';
            ctx.fillText(`${series}-${serial}`, 1390, 46, 449);
            ctx.fillStyle = old ? '#242a23' : '#172128';
            ctx.fillRect(1639, 0, 617, 88);
            ctx.font = '700 63px Arial';
            ctx.fillStyle = old ? '#d8dc9c' : '#f6eddc';
            const origin = t.route === 3 ? 'ПУШКИНО' : 'МОСКВА';
            ctx.fillText(t.route === 1 ? 'БОЛШЕВО' : origin, 1946, 47, 572);
            ctx.fillStyle = '#24282f95';

            for (let y = 1; y < 88; y += 5) {
                ctx.fillRect(1639, y, 617, 1.31);
            }

            ctx.restore();
        }
    });

    const material = basic(0xff_ff_ff, {
        vertexColors: true,
        map,
        alphaTest: 0.427,
        side: T.DoubleSide,
    });

    material.onBeforeCompile = shader => {
        shader.vertexShader = `attribute float railSign;\n${shader.vertexShader.replace(
            '#include <uv_vertex>',
            `
      #include <uv_vertex>
      vMapUv.y-=railSign;
    `,
        )}`;
    };

    material.customProgramCacheKey = () => 'rail-destination';

    material.userData.areas = [
        [8, 4, 620, 80],
        [646, 3, 242, 82],
        [892, 3, 259, 82],
        [1156, 4, 474, 80],
        [1648, 4, 601, 80],
    ];

    return material;
};

const badges = w => {
    const map = createCanvasTexture(1024, 512, ctx => {
        ctx.fillStyle = '#fff';
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 7;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        for (let i = 0; i < 3; i++) {
            const radius = 60 - 14 * i;
            ctx.beginPath();
            ctx.arc(87, 71, radius, PI * 0.903, PI * 2.235);
            ctx.lineTo(59 + 16 * (2 - i), 149);
            ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(87, 71, 16, 0, 2 * PI);
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'italic 900 126px Arial';
        ctx.fillText('РЖД', 373, 94, 334);
        ctx.font = '900 101px Arial';
        ctx.fillText('МЦД', 789, 94, 397);
        ctx.font = 'bold 54px Arial';
        ctx.fillText('Иволга 4.0', 204, 222, 364);
        // bicycle and accessible entrance decals
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(497, 267, 32, 0, PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(603, 267, 32, 0, PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(497, 267);
        ctx.lineTo(528, 213);
        ctx.lineTo(577, 213);
        ctx.lineTo(548, 267);
        ctx.closePath();
        ctx.moveTo(548, 267);
        ctx.lineTo(520, 197);
        ctx.moveTo(508, 197);
        ctx.lineTo(535, 197);
        ctx.moveTo(603, 267);
        ctx.lineTo(569, 183);
        ctx.lineTo(550, 183);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(725, 263, 38, 0.22, 4.36);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(708, 190, 10, 0, PI * 2);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(712, 210);
        ctx.lineTo(723, 252);
        ctx.lineTo(762, 252);
        ctx.lineTo(782, 292);
        ctx.lineTo(797, 284);
        ctx.moveTo(718, 229);
        ctx.lineTo(752, 229);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(911, 243, 65, 0, 2 * PI);
        ctx.stroke();

        for (const k of [-1, 0, 1]) {
            ctx.beginPath();
            ctx.moveTo(845, 239 + k * 15);
            ctx.lineTo(905, 239 + k * 15);
            ctx.lineTo(927, 218 + k * 15);
            ctx.lineTo(968, 218 + k * 15);
            ctx.stroke();
        }

        ctx.save();
        ctx.translate(65, 412);
        ctx.rotate(-0.015);
        ctx.lineWidth = 15;

        for (let i = 0; i < 8; i++) {
            const x = i * 120;
            ctx.beginPath();
            ctx.moveTo(x - 71, 6);
            ctx.lineTo(x - 26, -39);
            ctx.bezierCurveTo(x + 2, -67, x + 21, -32, x + 11, -18);
            ctx.lineTo(x - 17, 16);
            ctx.bezierCurveTo(x - 36, 46, x, 61, x + 21, 37);
            ctx.lineTo(x + 57, 0);
            ctx.stroke();
        }

        ctx.restore();
    });

    const m = applyCityLighting(
        w,
        standard(0xff_ff_ff, 0.083, 0.452, {map, alphaTest: 0.427, vertexColors: true}),
        'landmark',
    );

    m.userData.areas = [
        [4, 2, 163, 162],
        [184, 18, 376, 138],
        [572, 18, 440, 132],
        [9, 177, 391, 85],
        [445, 167, 367, 151],
        [833, 166, 172, 154],
        [4, 341, 958, 137],
    ];

    return m;
};

// use one set of window inserts for seats, door recesses and the driver's instruments
const windows = w => {
    const sx = 312,
        sy = 184;

    const map = createCanvasTexture(4 * sx, 4 * sy, ctx => {
        const seed = random(1669);

        for (let k = 0; k < 16; k++) {
            ctx.save();
            ctx.translate((k % 4) * sx, Math.floor(k / 4) * sy);
            ctx.beginPath();
            ctx.rect(0, 0, sx, sy);
            ctx.clip();
            const modern = k < 4;
            const entrance = k >= 12;
            const h = sy;
            const ceiling = ctx.createLinearGradient(0, 0, 0, h);
            ceiling.addColorStop(0, modern ? '#95acbd' : '#c3ba9a');
            ceiling.addColorStop(0.293, modern ? '#596172' : '#7b776c');
            ceiling.addColorStop(0.728, '#494c4f');
            ceiling.addColorStop(1, '#151921');
            ctx.fillStyle = ceiling;
            ctx.fillRect(0, 0, sx, h);

            for (let j = 0; j < 3; j++) {
                const x = -51 + 137 * j + seed() * 29;
                ctx.fillStyle = '#343b3c';
                ctx.fillRect(x, 41, 108, 103);
                ctx.fillStyle = '#7f949d';
                ctx.fillRect(x + 6, 47, 96, 81);
                ctx.fillStyle = '#363e40';
                ctx.fillRect(x + 7, 68, 97, 5);
            }

            ctx.fillStyle = '#e0ebd9';
            ctx.fillRect(0, 14, sx, 10);
            ctx.fillRect(0, 32, sx, 4);
            ctx.fillStyle = '#505053';

            for (let j = 0; j < 3; j++) {
                ctx.fillRect(16 + j * 127, 11, 3, 14);
            }

            ctx.fillRect(0, 49, sx, 6);
            let upholstery;

            if (modern) {
                upholstery = '#584560';
            } else {
                upholstery = k < 8 ? '#43606f' : '#474843';
            }

            for (let j = 0; j < 6; j++) {
                if (entrance && j && j < 5) {
                    continue;
                }

                const x = 9 + j * 53 + seed() * 12,
                    y = 92 + seed() * 43;

                if (seed() > 0.425) {
                    ctx.fillStyle = ['#342e2c', '#191d27', '#433332', '#353d44'][
                        Math.floor(seed() * 4)
                    ];

                    ctx.beginPath();
                    ctx.ellipse(x, y - 20, 14, 18, 0, 0, PI * 2);
                    ctx.fill();
                    ctx.beginPath();
                    ctx.ellipse(x, y + 21, 28, 30, 0, 0, PI * 2);
                    ctx.fill();
                }

                ctx.beginPath();
                ctx.roundRect(x - 25, y + 15, 46, 87, 9);
                ctx.fillStyle = upholstery;
                ctx.fill();
                ctx.strokeStyle = '#8c8a83';
                ctx.lineWidth = 2;
                ctx.stroke();
                ctx.fillStyle = '#9e9893';
                ctx.fillRect(x - 17, y + 18, 26, 4);
            }

            ctx.fillStyle = modern ? '#b8b2b7' : '#ceab51';

            for (const x of [25, 221 + seed() * 62]) {
                ctx.fillRect(x, 0, 5, h);
            }

            if (entrance) {
                ctx.fillStyle = '#4b4c50';
                ctx.fillRect(0, 138, sx, 46);
                ctx.fillStyle = '#252a2c';
                ctx.fillRect(0, 138, sx, 8);
                ctx.fillStyle = '#aba484';
                ctx.fillRect(0, 177, sx, 7);
            }

            ctx.restore();
        }
    });

    const pane = standard(0xff_ff_ff, 0.19, 0.367, {
        map,
        vertexColors: true,
        emissive: 0xff_f0_da,
        emissiveMap: map,
        emissiveIntensity: 0.076,
    });

    pane.userData.areas = Array.from({length: 16}, (_, i) => [
        (i % 4) * sx + 3,
        Math.floor(i / 4) * sy + 3,
        sx - 6,
        sy - 6,
    ]);

    return applyVehicleFinish(w, applyCityLighting(w, pane, 'landmark'), true);
};

export const drawTrainMarkings = (
    builder,
    mat,
    i,
    x,
    y,
    z,
    width,
    height,
    a = 0,
    tint = 0xff_ff_ff,
    tilt = 0,
) => {
    const [u, v, w, h] = mat.userData.areas[i];
    const {width: W, height: H} = mat.map.image;

    builder.pose(
        x,
        y,
        z,
        a,
        () => {
            builder.skin(
                mat,
                tint,
                [-1, 1].map(s =>
                    [-1, 1].map(t => [
                        width * t * 0.5,
                        height * s * 0.5,
                        0,
                        (u + (t > 0 ? w : 0)) / W,
                        1 - (v + (s < 0 ? h : 0)) / H,
                    ]),
                ),
            );
        },
        1,
        tilt,
    );
};

// soft layers inside the driver's desk with the window rails still in the reflected environment
const cabGlass = w => {
    const map = createCanvasTexture(1024, 512, (ctx, W, H) => {
        const gradient = ctx.createLinearGradient(0, 0, 0, H);
        gradient.addColorStop(0, '#1b2430');
        gradient.addColorStop(0.24, '#2d3843');
        gradient.addColorStop(0.73, '#455663');
        gradient.addColorStop(1, '#7892a7');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, W, H);

        for (const s of [-1, 1]) {
            const x = 512 + 471 * s;
            ctx.fillStyle = '#192533';
            ctx.fillRect(x - 98, 120, 196, 267);
            ctx.fillStyle = '#728497';
            ctx.fillRect(x - 79, 149, 158, 218);
            ctx.fillStyle = '#35404e';
            ctx.fillRect(x + 27, 142, 8, 232);
            const u = 512 + 285 * s;
            ctx.fillStyle = '#20262e';
            ctx.beginPath();
            ctx.roundRect(u - 85, 244, 170, 208, 34);
            ctx.fill();
            ctx.beginPath();
            ctx.roundRect(u - 63, 218, 126, 56, 14);
            ctx.fill();
            ctx.fillStyle = '#353f48';
            ctx.fillRect(u - 47, 252, 95, 16);
        }

        ctx.fillStyle = '#171d27';
        ctx.fillRect(419, 84, 184, 329);
        ctx.fillStyle = '#43515e';
        ctx.fillRect(431, 143, 161, 263);
        ctx.fillStyle = '#232b34';
        ctx.fillRect(458, 172, 111, 137);
        ctx.fillStyle = '#34404a';
        ctx.fillRect(0, 148, W, 11);
        ctx.fillStyle = '#798a93';
        ctx.fillRect(0, 139, W, 7);
        ctx.fillStyle = '#263444';
        ctx.fillRect(0, 93, W, 39);
        ctx.fillStyle = '#111c29';
        ctx.fillRect(0, 93, W, 4);

        for (let i = 0; i < 18; i++) {
            ctx.fillStyle = '#475667';
            ctx.fillRect(i * 64 + 3, 89, 37, 5);
        }

        ctx.fillStyle = '#7c8c9a';
        ctx.beginPath();
        ctx.moveTo(0, 333);
        ctx.lineTo(329, 361);
        ctx.lineTo(722, 361);
        ctx.lineTo(1024, 329);
        ctx.lineTo(1024, 512);
        ctx.lineTo(0, 512);
        ctx.closePath();
        ctx.fill();

        for (const u of [172, 389, 704, 874]) {
            ctx.fillStyle = '#485564';
            ctx.beginPath();
            ctx.roundRect(u - 72, 317, 144, 82, 9);
            ctx.fill();
            ctx.fillStyle = '#364251';
            ctx.fillRect(u - 65, 323, 130, 68);
            ctx.fillStyle = '#838f93';
            ctx.fillRect(u - 47, 352, 94, 5);
        }

        ctx.fillStyle = '#475665';
        ctx.fillRect(0, 397, W, 4);
        ctx.fillStyle = '#88a6bf';
        ctx.fillRect(0, 411, W, 6);
        ctx.fillStyle = '#39485a';
        ctx.fillRect(0, 425, W, 87);
        ctx.fillStyle = '#afc5d342';
        ctx.beginPath();
        ctx.moveTo(792, 0);
        ctx.lineTo(925, 0);
        ctx.lineTo(591, 512);
        ctx.lineTo(532, 512);
        ctx.fill();
        ctx.fillStyle = '#d5ecff20';
        ctx.fillRect(0, 212, W, 2);
    });

    const m = standard(0xff_ff_ff, 0.244, 0.191, {
        map,
        vertexColors: true,
        emissive: 0xa7_c1_d9,
        emissiveMap: map,
        emissiveIntensity: 0.138,
    });

    return applyVehicleFinish(w, applyCityLighting(w, m, 'train-window'), true);
};

// road grime and subtle rain streaks stay fixed to the coach as it moves through the landscape
const weathering = material => {
    const before = material.onBeforeCompile,
        key = material.customProgramCacheKey();

    material.customProgramCacheKey = () => `${key}/train`;

    material.onBeforeCompile = (shader, r) => {
        before.call(material, shader, r);

        shader.vertexShader = `varying vec3 vPaint;\n${shader.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\n vPaint=position;',
        )}`;

        shader.fragmentShader = `varying vec3 vPaint;\n${shader.fragmentShader.replace(
            '#include <color_fragment>',
            `
      #include <color_fragment>
      float mark=abs(vPaint.x)*1.12+vPaint.z;
      float grit=fract(sin(floor(mark*38.)*17.833)*3053.17);
      float runoff=fract(sin(floor(mark*5.31)*8.547)*1092.611);
      float trackDust=(1.-smoothstep(.612,1.725+.244*runoff,vPaint.y))*(.192+.211*grit);
      diffuseColor.rgb*=1.-.025*grit-.054*runoff*runoff;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.118,.089,.073),trackDust);
    `,
        )}`;
    };

    return material;
};

export const createTrainMaterials = (world, services) => {
    const solid = (metal, rough, tint, extra = {}) =>
        applyCityLighting(
            world,
            standard(0xff_ff_ff, metal, rough, {
                vertexColors: true,
                emissive: tint,
                emissiveIntensity: 0.029,
                ...extra,
            }),
            'landmark',
        );

    return {
        paint: weathering(applyVehicleFinish(world, solid(0.236, 0.374, 0x26_32_44))),
        cabin: cabGlass(world),
        window: applyVehicleFinish(world, solid(0.528, 0.139, 0x1d_32_42), true),
        saloon: windows(world),
        screen: routeBoards(services),
        symbols: badges(world),
        marker: basic(0xff_ff_ff),
        beam: basic(0xff_ff_ff),
    };
};
