import * as T from 'three';

import {random} from '../../../../core/planar.js';
import {mesh} from '../../../../engine/geometry/primitives.js';
import {createPolishedSteel} from '../../../../engine/materials/polished-steel.js';

import {buildVictoryPillars, createCutStoneMaterial, buildStoneRelief} from './stone-carvings.js';

const {PI} = Math;

const glyphs = {
    1: [
        [
            [0, 1],
            [0.671, 1],
            [0.671, 0],
            [0.206, 0],
            [0.206, 0.737],
            [0, 0.737],
        ],
    ],
    9: [
        [
            [0, 1],
            [1.103, 1],
            [1.103, 0],
            [0, 0],
            [0, 0.257],
            [0.597, 0.257],
            [0.597, 0.384],
            [0, 0.384],
        ],
        [
            [0.39, 0.76],
            [0.39, 0.623],
            [0.607, 0.623],
            [0.607, 0.76],
        ],
    ],
    4: [
        [
            [0.609, 1],
            [1.107, 1],
            [1.107, 0],
            [0.674, 0],
            [0.674, 0.257],
            [0, 0.257],
            [0, 0.484],
        ],
        [
            [0.674, 0.75],
            [0.433, 0.511],
            [0.674, 0.511],
        ],
    ],
    5: [
        [
            [0, 1],
            [1.128, 1],
            [1.128, 0.746],
            [0.516, 0.746],
            [0.516, 0.612],
            [1.128, 0.612],
            [1.128, 0],
            [0, 0],
            [0, 0.264],
            [0.625, 0.264],
            [0.625, 0.399],
            [0, 0.399],
        ],
    ],
    0: [
        [
            [0, 0.384],
            [0.843, 0.384],
            [0.843, 0.619],
            [0, 0.619],
        ],
    ],
};

const years = (builder, m) => {
    const front = 11.481;
    builder.box(m, 0xee_ea_e3, 0, 1.083, 10.618, 10.944, 2.428, 1.666);

    for (const s of [-1, 1]) {
        builder.pose(s * 5.45, 0, 11.38, s * PI * 0.5, () => {
            buildStoneRelief(
                builder,
                m,
                0xdd_db_d7,
                [
                    [-0.418, -0.23],
                    [-0.418, 2.297],
                    [1.135, 2.301],
                    [3.139, 0.004],
                    [3.139, -0.161],
                ],
                -0.025,
                0.045,
            );
        });
    }

    for (const x of [-3.644, -1.827, 0, 1.827, 3.644]) {
        builder.box(m, 0xa7_a4_93, x, 1.136, 11.452, 0.008, 2.278, 0.009);
    }

    const metal = createPolishedSteel(builder.w);

    for (const [x, code] of [
        [-5.293, 1],
        [-4.391, 9],
        [-3.112, 4],
        [-1.85, 1],
        [-0.421, 0],
        [0.599, 1],
        [1.471, 9],
        [2.774, 4],
        [4.103, 5],
    ]) {
        const paths = glyphs[code].map(coords =>
            coords.map(([u, v]) => [x + u, 0.342 + 1.843 * v]),
        );

        buildStoneRelief(
            builder,
            builder.metal,
            0x57_41_2a,
            paths[0],
            front - 0.043,
            front + 0.022,
            0.011,
            paths.slice(1),
        );

        buildStoneRelief(
            builder,
            metal,
            0xff_cb_6e,
            paths[0],
            front + 0.024,
            front + 0.194,
            0.019,
            paths.slice(1),
        );
    }
};

const register = builder =>
    // rows of engraved strokes retain the texture of the inscriptions at driving distance
    builder.graphic('victory-stone', 1536, 256, (ctx, w, h) => {
        const rng = random(4631);
        ctx.fillStyle = '#653933';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 29_543; i++) {
            ctx.fillStyle = rng() > 0.537 ? '#f7d8c419' : '#2e11161c';
            ctx.fillRect(rng() * w, rng() * h, 1 + rng() * 2, rng() * 2);
        }

        for (let j = 0; j < 20; j++) {
            const left = (w * j) / 20;

            for (let i = 0; i < 23; i++) {
                const d = 19 + 9.484 * i;
                let l = left + 9;
                const n = 7 + Math.floor(rng() * 6);
                ctx.fillStyle = rng() > 0.21 ? '#ebd7bd' : '#d7c7ad';

                for (let k = 0; k < n; k++) {
                    ctx.fillRect(l, d, 1, 5);

                    if (rng() < 0.75) {
                        ctx.fillRect(l, d, 2.1, 1.77);
                    }

                    if (rng() < 0.67) {
                        ctx.fillRect(l, d + 4, 2.32, 1);
                    }

                    ctx.fillRect(l + 1.98, d + 1, 1, 4);
                    l += 3.478 + rng() * 1.269;
                }

                ctx.fillRect(l + 2, d, 3, 5);
                ctx.fillRect(l + 7.7, d + 1, 2.26, 4);
            }
        }
    });

const stones = (builder, m, table, s) => {
    const left = 5.413;
    const right = 27.55;
    const n = 20;
    const w = (right - left) / n;
    const incline = PI * 0.268;

    const wall = (count, width) => {
        for (let j = 0; j < count; j++) {
            const x = (j + 0.5 - count * 0.5) * width;

            builder.pose(x, 0, 0, PI * 0.5, () => {
                buildStoneRelief(
                    builder,
                    m,
                    0xe6_e5_e1,
                    [
                        [-1.183, -0.179],
                        [1.06, -0.179],
                        [1.06, 0.067],
                        [-0.257, 1.545],
                        [-1.15, 1.545],
                    ],
                    -0.5 * width + 0.012,
                    0.5 * width - 0.012,
                    0.009,
                );
            });
        }
    };

    builder.pose(s * (left + right) * 0.5, builder.ground(s * 16.52, 10.469), 10.515, 0, () => {
        builder.box(m, 0xbb_ba_b3, 0, 0.574, -0.694, n * w, 1.435, 0.821);
        wall(n, w);

        for (let j = 0; j < 4; j++) {
            const x = (j - 1.5) * w * 5;
            builder.box(m, 0x70_39_31, x, 0.807, 0.454, w * 5 - 0.009, 1.293, 0.065, 0, -incline);
            builder.panel(table, 0xf9_f6_f1, x, 0.831, 0.476, w * 5 - 0.014, 1.277, 0, -incline);
        }

        builder.level(186);

        for (let j = 0; j < n; j++) {
            const x = (j + 0.5 - n * 0.5) * w;
            builder.box(m, 0x88_86_82, x, 0.269, 0.948, w - 0.012, 0.139, 0.104, 0, -incline);

            if (j % 2) {
                builder.box(m, 0xb6_b1_aa, x, 0.101, 1.044, w - 0.096, 0.143, 0.051, 0, -incline);
            }
        }

        builder.level();
    });

    builder.pose(s * 21.73, builder.ground(s * 21.73, 52.132), 52.132, PI, () => {
        wall(8, 1.101);
        builder.box(m, 0xbe_b9_b1, 0, 0.572, -0.614, 8.802, 1.419, 0.686);
    });
};

const ring = (r, k, y) =>
    Array.from({length: 11}, (_, i) => {
        const a = i * PI * 0.2,
            d = i % 2 ? k : r;

        return [Math.sin(a) * d, y, -Math.cos(a) * d];
    });

const honour = (builder, m) => {
    const {box, rod, orb, metal, matte} = builder;
    const base = builder.ground(0, 15.047);
    const brass = 0xcb_8d_5f;
    const z = 15.047;

    builder.pose(0, base, z, 0, () => {
        box(metal, 0x33_33_33, 0, -0.093, 0, 7.372, 0.237, 4.474);
        box(metal, 0x25_29_28, 0, 0.092, 0, 4.671, 0.193, 3.939);
        box(metal, 0x43_40_3f, 0, 0.178, 0, 4.749, 0.069, 4.008);

        const outer = ring(1.645, 0.941, 0.317);
        const edge = ring(1.645, 0.941, 0.203);
        const centre = ring(0.373, 0.373, 0.338);
        const rim = ring(0.351, 0.351, 0.313);
        const brassTint = 0xb1_77_4d;
        builder.skin(metal, 0x79_49_28, [edge, outer], true);

        for (let i = 1; i <= 10; i++) {
            const tri = [outer.slice(i - 1, i + 1), centre.slice(i - 1, i + 1)];
            builder.skin(metal, i % 2 ? brassTint : brass, tri, true);
            rod(metal, 0xde_ac_7c, outer[i - 1], outer[i], 0.017, 0.017, 5);
        }

        builder.skin(metal, 0xe4_c1_96, [centre, rim]);
        builder.drum(matte, 0x18_11_0d, 0, 0.27, 0, 0.37, 0.11, 0.364, 28);

        builder.drum(
            builder.lamp,
            builder.light(0xf2_65_13, 1.32),
            0,
            0.329,
            0,
            0.089,
            0.009,
            0.087,
            12,
        );

        builder.level(113);
        // fresh carnations on the dark sill
        const rng = random(819);

        for (let i = 0; i < 21; i++) {
            const s = i % 2 ? -1 : 1;
            const x = (1.433 + 0.548 * rng()) * s;
            const t = 0.729 + 0.933 * rng();
            const y = 0.257 + rng() * 0.027;
            const fresh = i % 5 !== 1;
            rod(matte, 0x43_60_34, [x, y, t], [x + 0.343 * s, 0.224, t + 0.383], 0.011, 0.011);

            rod(
                matte,
                0x58_67_30,
                [x + 0.278 * s, y, t + 0.313],
                [x + 0.05 * s, y + 0.047, t + 0.133],
                0.089,
                0.018,
            );

            orb(matte, fresh ? 0xc0_10_12 : 0xf2_e5_cf, x, y, t, 0.068, 0.051, 0.056, 6);

            orb(
                matte,
                fresh ? 0xe8_1d_1d : 0xef_bc_af,
                x + 0.02 * s,
                y + 0.03,
                t - 0.039,
                0.044,
                0.036,
                0.031,
                5,
            );
        }

        builder.level();
    });

    for (const s of [-1, 1]) {
        const light = 0x9c_a1_9f;

        for (const a of [1.762, 3.956, 7.813, 12.681, 17.74, 22.228, 26.318]) {
            const x = a * s;
            const honourZ = 12.427;
            const y = builder.ground(x, honourZ);
            builder.drum(metal, 0x38_34_35, x, y - 0.016, honourZ, 0.141, 0.067, 0.153, 12);
            builder.drum(m, light, x, y + 0.019, honourZ, 0.11, 0.014, 0.11, 12);
        }
    }
};

export const buildGloryMemorial = p => {
    const m = createCutStoneMaterial(p.w);
    buildVictoryPillars(p, m);
    years(p, m);
    const table = register(p);

    for (const s of [-1, 1]) {
        stones(p, m, table, s);
    }

    honour(p, m);
};

// an upright sheet follows the view while the three tongues of fire curl in the wind
export const buildMemorialFlame = (builder, z, y) => {
    const {w: world} = builder;

    const fire = new T.ShaderMaterial({
        uniforms: {clock: world.uniforms.windT},
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
        vertexShader: `
      varying vec2 at;
      void main(){
        at=uv;
        vec4 centre=modelViewMatrix*vec4(0.,0.,0.,1.);
        vec3 up=normalize(modelViewMatrix[1].xyz);
        vec3 right=normalize(vec3(up.y,-up.x,.0001));
        vec3 turn=mix(up,vec3(0.,1.,0.),smoothstep(.72,1.,abs(up.z))*.72);
        centre.xyz+=right*position.x+turn*(position.y+.689);
        gl_Position=projectionMatrix*centre;
      }
    `,
        fragmentShader: `
      varying vec2 at;
      uniform float clock;
      float hash(vec2 p){
        vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p);
        vec2 b=fract(p);
        b=b*b*(3.-2.*b);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),b.x),
          mix(hash(i+vec2(0.,1.)),hash(i+1.),b.x),b.y);
      }
      void main(){
        float t=clock*3.4;
        float y=at.y;
        vec2 q=vec2(at.x-.5,y);
        float drift=sin(.48*t)*.102+.022*cos(t*2.7)+.037;
        float wind=y*(drift+.204*(noise(vec2(y*5.2-t,t*.37))-.5));
        float amp=.723+.213*noise(vec2(t*.724,1.53))+.075*sin(t*2.71);
        float centre=q.x-wind;
        vec2 position=vec2(centre*9.+.27*cos(y*14.-t),y*6.-t);
        float lick=noise(position)+.47*noise(position*2.079+.72)+.21*noise(position*4.371);
        float shear=centre*4.48+.38*(lick-.86);
        float body=1.-length(vec2(shear,y/amp));
        float gas=body-.39+.31*lick-.18*y+(1.-smoothstep(.03,.219,y))*.53;
        float heat=clamp(gas,0.,1.);
        vec3 col=mix(vec3(2.36,.129,.009),vec3(3.21,1.175,.107),smoothstep(.04,.489,heat));
        col=mix(col,vec3(3.83,2.344,1.223),smoothstep(.397,.975,heat));
        float halo=exp(-6.23*length(vec2(q.x*1.243,q.y-.167)));
        float alpha=smoothstep(.031,.248,gas)+halo*.427;
        alpha*=smoothstep(0.,.057,y)*(1.-smoothstep(.76,.966,y));
        gl_FragColor=vec4(col,clamp(alpha,0.,1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    });

    const item = mesh(builder.g, new T.PlaneGeometry(1.146, 1.461), fire, 0, y, z);

    item.renderOrder = 4;
    item.frustumCulled = false;
};

export const buildEternalFlame = builder =>
    buildMemorialFlame(builder, 15.047, builder.ground(0, 15.047) + 0.312);
