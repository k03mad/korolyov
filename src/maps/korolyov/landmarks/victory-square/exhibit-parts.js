import {standard} from '../../../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../../../engine/lighting/materials.js';

const {PI} = Math;
const tyre = 0x23_23_27;
const coal = 0x34_33_38;
const side = 0x27_28_2a;

export const enamel = (p, patches = false) => {
    const key = patches ? 'museumCamo' : 'museumEnamel';

    if (p.w[key]) {
        return p.w[key];
    }

    const material = applyCityLighting(
        p.w,
        standard(0xff_ff_ff, 0.387, 0.552, {vertexColors: true}),
        'landmark',
    );

    const base = material.onBeforeCompile;
    material.customProgramCacheKey = () => `museum/${patches}`;

    material.onBeforeCompile = (s, r) => {
        base(s, r);

        s.fragmentShader = `
      float roughIron(vec3 pos){
        vec3 p=fract(pos*.1031);
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
    ${s.fragmentShader.replace(
        '#include <color_fragment>',
        `
      #include <color_fragment>
      vec3 grainPos=mod(vRoadWorld,256.);
      float rust=roughIron(floor(grainPos*83.));
      float pepper=roughIron(floor(grainPos*237.));
      float rustMark=smoothstep(.839,.967,.67*pepper+.33*rust);
      float mask=1.-smoothstep(8.,34.,length(cameraPosition-vRoadWorld));
      ${
          patches
              ? `
        vec3 tex=grainPos*vec3(3.2,3.8,4.1);
        float mark=sin(dot(tex,vec3(-1.78,-1.444,1.173))+
          .673*sin(dot(tex,vec3(1.839,-.485,2.1))))+.559*cos(dot(tex,vec3(-.2,.931,.726)));
        float mark2=sin(dot(tex,vec3(1.672,1.89,-.825)))+.43*sin(dot(tex,vec3(-1.126,.351,1.719)));
        float paint=mark+.186*sin(dot(tex,vec3(2.612,-4.194,3.921)))+.07*rust;
        float blur=clamp(fwidth(paint),.022,.567);
        vec3 olive=mix(vec3(.157,.162,.083),vec3(.474,.385,.196),smoothstep(.72-blur,.72+blur,paint));
        vec3 dye=mix(olive,vec3(.025,.027,.022),1.-smoothstep(-.756-blur,-.756+blur,paint+.492*mark2));
        diffuseColor.rgb*=dye;
      `
              : ''
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.334,.263,.139),rustMark*.54*mask);
      diffuseColor.rgb*=1.+mask*(.41*(pepper-.5)+.27*(rust-.5));
    `,
    )}`;
    };

    p.w[key] = material;
    return material;
};

// rectangular cross sections, with optional clipped corners and a sloping top
export const hull = (builder, m, tint, sections, cap = true) => {
    const rows = sections.map(([y, w, d, z = 0, slope = 0, chamfer = 0.021]) => {
        const a = chamfer,
            b = Math.min(d * 0.7, chamfer * 1.234);

        return [
            [-w + a, d],
            [w - a, d],
            [w, d - b],
            [w, b - d],
            [w - a, -d],
            [a - w, -d],
            [-w, b - d],
            [-w, d - b],
            [-w + a, d],
        ].map(([x, v]) => [x, y + v * slope, z + v, x * 0.37, v * 0.37]);
    });

    for (let j = 1; j < rows.length; j++) {
        const u = rows[j - 1],
            v = rows[j];

        for (let i = 1; i < u.length; i++) {
            builder.skin(m, tint, [u.slice(i - 1, i + 1), v.slice(i - 1, i + 1)]);
        }
    }

    if (cap) {
        for (const m0 of [0, sections.length - 1]) {
            const {0: y, 3: z = 0} = sections[m0];
            builder.skin(m, tint, [rows[m0], rows[m0].map(() => [0, y, z, 0, 0])], m0 === 0);
        }
    }
};

// a fine mineral pattern follows the inclined slab on all four sides
export const dressed = p => {
    if (p.w.museumGranite) {
        return p.w.museumGranite;
    }

    const material = applyCityLighting(
        p.w,
        standard(0xff_ff_ff, 0.083, 0.46, {vertexColors: true}),
        'landmark',
    );

    const base = material.onBeforeCompile;
    material.customProgramCacheKey = () => 'flamed-granite';

    material.onBeforeCompile = (s, r) => {
        base(s, r);

        s.fragmentShader = s.fragmentShader.replace(
            '#include <color_fragment>',
            `
      #include <color_fragment>
      vec3 chip=mod(vRoadWorld,131.);
      vec3 gr=fract(floor(chip*111.)*vec3(.1031,.103,.0973));
      gr+=dot(gr,gr.yzx+33.33);
      float fleck=fract((gr.x+gr.y)*gr.z);
      float coarse=fract(sin(dot(floor(chip*40.),vec3(6.1427,9.748,17.386)))*999.);
      float lod=1.-smoothstep(5.,33.,distance(vRoadWorld,cameraPosition));
      vec3 norm=normalize(abs(cross(dFdx(vRoadWorld),dFdy(vRoadWorld))));
      vec3 facing=abs(vec3(.946099*norm.x+.323878*norm.z,norm.y,.946099*norm.z-.323878*norm.x));
      vec2 pave=mat2(-.946099,-.323878,.323878,-.946099)*(vRoadWorld.xz+vec2(2194.424,318.44));
      float coord=facing.x>facing.z?pave.y:pave.x;
      float edge=abs(fract(coord*.706)-.5);
      float seam=(1.-smoothstep(.0,.005+fwidth(coord)*.228,edge))*(1.-smoothstep(.019,.087,fwidth(coord)));
      diffuseColor.rgb*=1.+lod*(.743*(fleck-.5)+.39*(coarse-.5)-.38*seam);
    `,
        );
    };

    p.w.museumGranite = material;
    return material;
};

export const plinth = (builder, scout = false) => {
    const m = dressed(builder);

    if (scout) {
        hull(builder, m, 0x93_95_9b, [
            [-0.374, 2.296, 4.085],
            [0.392, 2.092, 3.904],
        ]);

        builder.box(m, 0x3c_41_43, 0, 0.427, 0, 4.225, 0.083, 7.867);

        hull(builder, m, 0x93_98_9b, [
            [0.466, 1.984, 3.836],
            [0.913, 1.779, 3.545],
        ]);

        builder.box(builder.metal, 0x31_33_36, 0, 0.928, 0, 3.558, 0.04, 7.14);

        const panel = builder.graphic('service-plaque', 592, 128, (ctx, w, h) => {
            ctx.fillStyle = '#484849';
            ctx.fillRect(0, 0, w, h);
            ctx.textAlign = 'center';
            ctx.fillStyle = '#faf8eb';
            ctx.font = '600 25px Arial';
            ctx.fillText('Воинам — интернационалистам', w * 0.5, 36);
            ctx.fillText('ПОГИБШИМ В ЛОКАЛЬНЫХ ВОЙНАХ', w * 0.5, 72);
            ctx.fillText('И ВОЕННЫХ КОНФЛИКТАХ', w * 0.5, 108);
        });

        builder.panel(panel, 0xff_ff_ff, 0, 0.698, 3.695, 1.973, 0.421, 0, -0.58);
        return;
    }

    hull(builder, m, 0xb6_b7_b9, [
        [-0.224, 2.132, 4.496],
        [0.426, 1.925, 4.047, 0, 0.048],
    ]);

    hull(builder, m, 0xbc_bf_c0, [
        [0.428, 1.863, 3.924, 0, 0.048],
        [0.905, 1.606, 3.516, 0, 0.107],
    ]);

    builder.box(builder.metal, 0x7c_76_69, 0, 0.898, 0, 3.231, 0.043, 7.081, 0, -0.1066);

    for (const [z, y, w, h, ang, c, text] of [
        [4.275, 0.329, 0.808, 0.274, -0.58, 0xb2_93_50, '1941 — 1945'],
        [3.759, 0.917, 1.034, 0.353, -0.687, 0x68_68_65, 'Т-34-85'],
    ]) {
        builder.box(builder.metal, c, 0, y, z, w, h, 0.032, 0, ang);

        builder.panel(
            builder.letters(text),
            0xee_ea_d6,
            0,
            y + 0.016,
            z + 0.021,
            w * 0.72,
            h * 0.437,
            0,
            ang,
        );
    }
};

export const buildExhibitInsignia = (builder, x, y, z, s, r, tilt = 0) => {
    const crest = builder.graphic(
        'alley roundel',
        128,
        128,
        (ctx, w, h) => {
            ctx.translate(w * 0.5, h * 0.5);
            ctx.beginPath();
            ctx.arc(0, 0, 64, 0, 2 * PI);
            ctx.fillStyle = '#ead183';
            ctx.fill();
            ctx.save();
            ctx.beginPath();
            ctx.arc(0, 0, 54, 0, 2 * PI);
            ctx.clip();
            ctx.fillStyle = '#b83220';
            ctx.fillRect(-57, -57, 114, 52);
            ctx.fillStyle = '#eadfb4';
            ctx.fillRect(-57, -5, 114, 62);
            ctx.fillStyle = '#493931';
            ctx.fillRect(-62, -6, 132, 27);

            for (const i of [-32, -5, 24]) {
                ctx.fillStyle = '#f8b827';
                ctx.fillRect(i, -6, 9, 27);
            }

            ctx.restore();
            ctx.fillStyle = '#b4221e';
            ctx.beginPath();

            for (let i = 0; i < 10; i++) {
                const a = i * PI * 0.2,
                    d = i % 2 ? 14 : 32;

                ctx.lineTo(Math.sin(a) * d, -Math.cos(a) * d);
            }

            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = '#ffcc62';
            ctx.lineWidth = 3;
            ctx.stroke();
        },
        true,
    );

    builder.panel(crest, 0xff_f9_f2, x, y, z, r, r, -s * PI * 0.5, tilt);
};

export const rubber = (builder, x, y, z, r, d, s, tint, detail = 163, split = false) => {
    const m = builder.matte,
        steel = enamel(builder);

    const scale = r / 0.498;

    builder.pose(
        x,
        y,
        z,
        0,
        () => {
            builder.drum(m, tyre, 0, 0, 0, r, d, r, 24);
            builder.drum(m, side, 0, 0, 0, r * 0.962, d + 0.043, r * 0.962, 26);
            builder.drum(m, coal, 0, 0, 0, r * 0.86, d + 0.064, r * 0.86, 27);
            builder.drum(m, tyre, 0, 0, 0, r * 0.636, d + 0.071, r * 0.636, 23);
            builder.drum(steel, tint, 0, 0, 0, r * 0.57, d + 0.084, r * 0.57, 21);

            builder.drum(
                m,
                0x33_33_33,
                0,
                s * (d * 0.5 + 0.047),
                0,
                r * 0.476,
                0.021,
                r * 0.486,
                21,
            );

            builder.drum(steel, tint, 0, s * (d * 0.5 + 0.068), 0, r * 0.362, 0.073, r * 0.331, 18);
            builder.drum(steel, tint, 0, s * (d * 0.5 + 0.111), 0, r * 0.217, 0.063, r * 0.188, 13);
            builder.level(detail);

            for (let i = 0; i < 8; i++) {
                const a = i * PI * 0.25;

                builder.drum(
                    m,
                    0xa5_99_73,
                    0.273 * r * Math.sin(a),
                    s * (d * 0.5 + 0.111),
                    0.273 * r * Math.cos(a),
                    0.018 * scale,
                    0.033,
                    0.014 * scale,
                    5,
                );
            }

            for (let i = 0, n = split ? 24 : 29; i < n; i++) {
                const a = (i * 2 * PI) / n;

                builder.pose(0, 0, 0, a, () => {
                    if (split) {
                        builder.box(m, side, 0, 0, r, 0.051 * scale, d * 0.989, 0.045, 0, 0, 0.293);
                    } else {
                        for (const k of [-1, 1]) {
                            builder.box(
                                m,
                                side,
                                0,
                                k * d * 0.244,
                                r,
                                0.058 * scale,
                                d * 0.62,
                                0.049,
                                -0.108,
                                0,
                                k * 0.475,
                            );
                        }
                    }
                });
            }

            builder.level();
        },
        1,
        0,
        -PI * 0.5,
    );
};
