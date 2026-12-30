import * as T from 'three';

import {streetPart} from '../../../../city/furniture/fixture-parts.js';
import {random} from '../../../../core/planar.js';
import {
    buildGagarinKorolyovBench,
    buildCosmonautMemorialDetails,
} from '../../parks/pokoriteley-kosmosa/memorial-bench.js';
import {kalininPalaceFrame, palaceMosaicFrame, cosmonautBenchFrame} from '../site-frames.js';

import {buildKalininCulturePalace} from './culture-palace.js';
import {buildMirrorPavilion} from './garden-pavilions.js';
import {buildCosmonautGardenArt} from './space-art.js';

const {PI} = Math;
const ivory = 0xff_ef_cf;
const white = 0xf9_f6_ec;
const iron = 0x34_38_3e;
const slate = 0x41_49_51;

// original tessellated city panorama, from the forest to the first orbital flight
const mural = (ctx, w, h) => {
    const rnd = random(1957);
    const blue = '#284654';
    const dark = '#17282e';
    const muralWhite = '#e1d4b8';
    const red = '#a4452f';
    const tan = '#ae9061';
    const gold = '#e6ac50';

    const poly = (colour, ...points) => {
        ctx.beginPath();

        for (let i = 0; i < points.length; i += 2) {
            ctx.lineTo(points[i], points[i + 1]);
        }

        ctx.closePath();
        ctx.fillStyle = colour;
        ctx.fill();
    };

    const ellipse = (x, y, a, b, r, colour, t = 0) => {
        ctx.beginPath();
        ctx.ellipse(x, y, a, b, r, 0, 2 * PI);

        if (t) {
            ctx.strokeStyle = colour;
            ctx.lineWidth = t;
            ctx.stroke();
        } else {
            ctx.fillStyle = colour;
            ctx.fill();
        }
    };

    ctx.save();
    ctx.scale(w / 1536, h / 180);
    ctx.fillStyle = blue;
    ctx.fillRect(0, 0, 1536, 180);
    poly(tan, 0, 136, 283, 50, 536, 93, 483, 150, 0, 179);
    poly(muralWhite, 68, 0, 329, 0, 524, 105);
    poly(red, 0, 19, 0, 0, 473, 86);
    ellipse(181, 61, 44, 44, 0, gold);

    for (let i = 0; i < 22; i++) {
        const x = rnd() * 239,
            y = 83 + rnd() * 72;

        poly(i % 2 ? blue : dark, x, 180, x + 13, y - 48, x + 27, 180);
    }

    const arr = [84, 98, 101, 63, 105, 73, 71, 55, 69, 101, 103];

    for (let i = 0; i < arr.length; i++) {
        const x = 246 + 29 * i,
            y = arr[i];

        poly(i % 2 ? blue : dark, x, 180, x, y, x + 33, y, x + 33, 180);

        for (let b = y + 7; b < 167; b += 10) {
            ctx.fillStyle = rnd() > 0.5 ? tan : muralWhite;
            ctx.fillRect(x + 6, b, 4, 6);
            ctx.fillRect(x + 16, b, 4, 6);
        }
    }

    poly(red, 465, 180, 1026, -21, 1120, 0, 623, 180);
    poly(gold, 491, 180, 963, 33, 589, 180);
    poly(muralWhite, 659, 127, 749, 71, 886, 49, 781, 117);
    poly(tan, 692, 127, 879, 54, 781, 119);
    poly(muralWhite, 704, 104, 729, 56, 759, 52, 751, 90);
    poly(muralWhite, 729, 125, 730, 146, 747, 146, 793, 97);
    poly(blue, 878, 180, 1215, 0, 1334, 0, 1073, 180);

    for (let i = 0; i < 92; i++) {
        const x = 794 + rnd() * 742,
            y = rnd() * 180;

        ellipse(x, y, 1 + rnd() * 2, 1.8, 0, muralWhite);
    }

    for (const a of [-0.54, -0.284, 0.093]) {
        ellipse(1112, 88, 231, 55, a, gold, 2);
    }

    ellipse(1138, 82, 32, 32, 0, dark);

    for (let i = 0; i < 4; i++) {
        poly(muralWhite, 1118, 71 + i * 7, 952 + i * 18, 53 + i * 34, 1124, 74 + i * 7);
    }

    ellipse(1138, 80, 30, 30, 0, tan);
    ellipse(1146, 69, 21, 17, 0.489, muralWhite);
    ellipse(1493, 239, 265, 215, 0, muralWhite);
    ellipse(1495, 250, 265, 214, 0, red);
    ellipse(1499, 264, 261, 218, 0, dark);

    for (let i = 0; i < 6; i++) {
        ellipse(1507, 258, 37 + i * 37, 212, 0, tan, 2);
    }

    for (let i = 0; i < 4; i++) {
        ellipse(1504, 238, 257, 76 + 35 * i, 0, tan, 2);
    }

    ctx.restore();
    const bitmap = ctx.getImageData(0, 0, w, h).data;
    ctx.fillStyle = '#48483b';
    ctx.fillRect(0, 0, w, h);

    for (let y = 0; y < h; y += 4) {
        for (let x = 0; x < w; x += 5) {
            const d = (y * w + x) * 4,
                k = 0.824 + rnd() * 0.438;

            ctx.fillStyle = `rgb(${bitmap[d] * k} ${bitmap[d + 1] * k} ${bitmap[d + 2] * k})`;
            ctx.fillRect(x + rnd() * 0.566, y + rnd() * 0.35, 4.76, 3.717);
        }
    }
};

const memorialWall = builder => {
    const {box, drum, rod, line, level, light, panel, cream, granite, metal, lamp, glass, graphic} =
        builder;

    const scene = graphic('flight', 1536, 180, mural);
    box(granite, 0xb7_b5_b1, 0, 0.331, 0, 53.62, 1.238, 2.447);
    box(cream, 0xe2_d6_c6, 0, 2.924, -0.319, 53.296, 5.08, 0.757);
    box(metal, 0x93_92_84, 0, 5.473, -0.319, 53.489, 0.186, 1.074);
    panel(scene, white, -6.038, 3.194, 0.118, 40.377, 4.067);
    box(granite, 0x80_77_6e, 19.768, 3.748, 0, 14.18, 7.912, 1.38);
    const warm = light(0xff_bb_60, 1.745);

    for (let i = 0; i < 21; i++) {
        const x = 13.086 + 0.666 * i;
        box(glass, i % 2 ? 0x80_85_84 : 0x92_98_97, x, 4.159, 0.563, 0.636, 7, 0.368);
    }

    level(335);

    const ring = (r, k, a) => {
        const row = [];

        for (let i = 0; i <= 36; i++) {
            const u = (i * PI) / 18;

            row.push([
                22.287 + r * Math.cos(u) + Math.sin(a) * k * Math.sin(u),
                3.833 + Math.cos(a) * k * Math.sin(u),
                0.969,
            ]);
        }

        line(lamp, ivory, row, 0.045);
    };

    ring(2.567, 2.567, 0);
    ring(3.887, 1.098, -0.942);
    ring(3.319, 0.713, 0.887);

    for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * 9.19;
        box(metal, slate, x, 0.991, 0.844, 0.849, 0.107, 0.296);
    }

    for (const x of [-24.84, -15.27, -4.86, 5.48, 15.107, 24.778]) {
        drum(metal, iron, x, 6.178, -0.121, 0.056, 1.77, 0.061, 6);
        rod(metal, iron, [x, 7.01, -0.121], [x, 7.01, 0.961], 0.124);
        box(metal, slate, x, 6.987, 0.931, 0.537, 0.165, 0.391);
        box(lamp, warm, x, 6.896, 0.931, 0.389, 0.038, 0.245);
    }
};

const getPanelWidth = q => {
    if (q.kind === 1) {
        return 1.545;
    }

    return q.kind === 2 ? 5 : 1.961;
};

const seating = builder => {
    const {box, orb, drum, metal, lamp, granite, matte, f, y, data, level} = builder;
    const warm = white;

    for (const q of data.fixtures) {
        if (q.f !== f) {
            continue;
        }

        level(q.kind === 1 ? 401 : 239);
        const {u: x, v: z, a} = q;
        const base = q.y - y;

        const b = (m, t, u, h, v, l, localB, d) =>
            box(
                m,
                t,
                x + u * Math.cos(a) - v * Math.sin(a),
                base + h,
                z + u * Math.sin(a) + v * Math.cos(a),
                l,
                localB,
                d,
                a,
            );

        builder.panel(
            builder.shadow,
            0x21_1e_21,
            x,
            base - 0.023,
            z,
            q.kind === 1 ? 2 : 6,
            getPanelWidth(q),
            a,
            -PI * 0.5,
        );

        if (q.kind === 1) {
            drum(metal, slate, x, base + 0.186, z, 0.18, 0.59, 0.133, 8);
            drum(metal, 0x65_64_67, x, base + 2.301, z, 0.084, 4.16, 0.061, 7);
            drum(metal, 0x37_3f_43, x, base + 4.239, z, 0.098, 0.205, 0.226, 8);
            orb(lamp, warm, x, base + 4.512, z, 0.285, 0.282, 0.285, 8);
        } else if (q.kind === 2) {
            b(granite, 0x84_79_74, 0, 0.24, 0, 1.938, 0.667, 1.89);
            b(matte, 0x17_1b_1c, 0, 0.574, 0, 1.719, 0.071, 1.663);

            for (let j = 0; j < 5; j++) {
                drum(
                    matte,
                    j % 2 ? 0x34_58_2c : 0x47_70_2e,
                    x,
                    base + 0.859 + 0.318 * j,
                    z,
                    0.852 - j * 0.135,
                    0.763,
                    0.21,
                    9,
                    j,
                );
            }
        } else {
            streetPart(
                builder,
                x,
                z,
                'bench',
                () => {
                    for (const s of [-1, 1]) {
                        b(granite, 0xbc_b4_a8, s * 1.554, 0.162, 0, 0.284, 0.56, 0.715);
                    }

                    for (let j = 0; j < 5; j++) {
                        b(matte, 0x93_5e_3e, 0, 0.494, (j - 2) * 0.141, 3.759, 0.119, 0.122);
                    }
                },
                base,
                q.body,
            );
        }
    }
};

const garden = builder => {
    buildGagarinKorolyovBench(builder);
    buildCosmonautMemorialDetails(builder);
};

// each droplet follows a vertical arc with a falling veil of spray
const fountain = ({w: world, g, ground, level, drum, metal, lamp}) => {
    const pos = [];
    const flow = [];
    const rnd = random(5883);
    const size = new T.Vector4();
    const n = world.quality === 0 ? 32 : 61;
    level(276);

    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 5; j++) {
            const x = -35.18 + 3.478 * (i - 3.5);
            const z = 12.52 + 3.478 * (j - 2);
            const y = ground(x, z) + 0.038;
            const radius = Math.hypot(i - 3.5, j - 2);
            drum(metal, 0x44_48_4c, x, y - 0.075, z, 0.419, 0.146, 0.414, 10);
            drum(lamp, 0x60_b5_cc, x, y, z, 0.191, 0.013, 0.191, 8);

            for (let k = 0; k < n; k++) {
                const a = PI * 2 * rnd(),
                    r = 0.063 + 0.347 * rnd() ** 3;

                pos.push(x, y, z);
                flow.push((k + rnd()) / n, radius, r * Math.cos(a), r * Math.sin(a));
            }
        }
    }

    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geometry.setAttribute('jet', new T.Float32BufferAttribute(flow, 4));
    geometry.computeBoundingSphere();
    geometry.boundingSphere.radius += 5;

    const spray = new T.Points(
        geometry,
        new T.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            blending: T.NormalBlending,
            uniforms: {time: world.uniforms.windT, pixel: {value: 1}},
            vertexShader: `
      attribute vec4 jet;
      uniform float time,pixel;
      varying vec4 hue;
      void main(){
        float wave=sin(time*2.027-jet.y*1.173);
        float speed=.923+.065*jet.y;
        float age=fract(time*speed+jet.x);
        vec3 p=position;
        float apex=.197+2.737*(.533+.451*wave)+.314*sin(time+position.x*.092);
        float extent=age*age*1.638;
        p.y+=4.*age*(1.-age)*apex;
        p.xz+=jet.zw*(.25+extent)+vec2(.21*extent,.0);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        float z=max(.4,-mv.z);
        gl_PointSize=clamp((92.+age*64.)*pixel/z,1.453,29.);
        float d=1.-smoothstep(102.,258.,z);
        vec3 tone=vec3(.821,.924,1.);
        hue=vec4(tone,d*(.769-.283*age));
      }
    `,
            fragmentShader: `
      varying vec4 hue;
      void main(){
        float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(hue.rgb,hue.a*(1.-smoothstep(.067,.5,r)));
        #include <colorspace_fragment>
      }
    `,
        }),
    );

    spray.renderOrder = 5;

    spray.onBeforeRender = (renderer, scene, cam) => {
        renderer.getCurrentViewport(size);

        spray.material.uniforms.pixel.value =
            (size.w * Math.abs(cam.projectionMatrix.elements[5])) / 1586;
    };

    g.add(spray);
};

const plaza = p => {
    seating(p);

    for (let j = 0; j < 12; j++) {
        const a = (PI * j) / 6;

        const [x, z] = kalininPalaceFrame.at(
            -35.178 + Math.cos(a) * 15.614,
            12.51 + Math.sin(a) * 10.418,
        );

        p.w.outdoors.add('visitor', {
            x,
            z,
            y: p.data.land(x, z) - 0.059,
            k: 712 + j,
            a: p.f.a + PI * 0.5 + a,
        });
    }

    fountain(p);
};

export const buildKalininPalaceSquare = (site, data) => {
    for (const f of data.seating) {
        site(f, seating, 413);
    }

    site(kalininPalaceFrame, buildKalininCulturePalace);
    site(kalininPalaceFrame, plaza, 537);
    site(palaceMosaicFrame, memorialWall, 664);
    site(cosmonautBenchFrame, garden, 408, 51);
    site(data.cosmonautGarden.shade, buildMirrorPavilion, 466, 18);
    site(data.cosmonautGarden.frame, buildCosmonautGardenArt, 363, 29);
};
