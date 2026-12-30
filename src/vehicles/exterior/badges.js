import * as T from 'three';

import {mesh, standard} from '../../engine/geometry/primitives.js';

// stamped, bevelled strokes follow the curvature of the surrounding panel
const strokes = {
    'A': ['0 0 42 100 59 100 100 0 79 0 50 76 21 0', '24 24 31 40 69 40 76 24'],
    'C': ['100 100 100 81 27 81 20 74 20 26 27 19 100 19 100 0 20 0 0 19 0 81 20 100'],
    'D': ['0 0 0 100 74 100 100 79 100 21 74 0 20 0 20 19 66 19 81 30 81 70 66 81 19 81 19 0'],
    'G': [
        '100 100 100 81 27 81 20 74 20 26 27 19 81 19 81 39 47 39 47 56 100 56 100 0 20 0 0 19 0 81 20 100',
    ],
    'H': ['0 0 0 100 20 100 20 60 80 60 80 100 100 100 100 0 80 0 80 41 20 41 20 0'],
    'I': ['0 0 0 100 100 100 100 0'],
    'L': ['0 100 19 100 19 19 100 19 100 0 0 0'],
    'M': ['0 0 0 100 21 100 50 43 79 100 100 100 100 0 81 0 81 65 54 15 46 15 19 65 19 0'],
    'N': ['0 0 0 100 20 100 81 31 81 100 100 100 100 0 80 0 19 69 19 0'],
    'S': [
        '100 100 100 81 25 81 19 76 19 65 25 60 83 60 100 45 100 17 83 0 0 0 0 19 76 19 81 24 81 36 76 41 17 41 0 56 0 84 17 100',
    ],
    'U': ['0 100 19 100 19 26 26 19 74 19 81 26 81 100 100 100 100 19 81 0 19 0 0 19'],
    'V': ['0 100 21 100 50 24 79 100 100 100 59 0 41 0'],
    'W': ['0 100 20 100 31 31 42 97 58 97 69 31 80 100 100 100 80 0 62 0 50 59 38 0 20 0'],
    '4': ['0 41 59 100 68 100 68 81 27 41 100 41 100 24 0 24', '61 0 61 100 81 100 81 0'],
    '3': [
        '0 100 81 100 100 84 100 61 88 50 100 39 100 17 81 0 0 0 0 19 76 19 80 24 80 36 75 41 32 41 32 60 75 60 80 65 80 76 76 81 0 81',
    ],
    '-': ['0 41 0 60 100 60 100 41'],
};

const polishedNickel = () => {
    const material = standard(0xe4_e5_e3, 0.83, 0.188, {
        envMapIntensity: 2.22,
        emissive: 0x15_16_19,
    });

    material.customProgramCacheKey = () => 'chrome-script';

    material.onBeforeCompile = shader => {
        shader.vertexShader = `varying vec2 mark;\n${shader.vertexShader.replace(
            '#include <uv_vertex>',
            `
      #include <uv_vertex>
      mark=uv;
    `,
        )}`;

        shader.fragmentShader = `varying vec2 mark;\n${shader.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
      vec3 dir=normalize(vViewPosition);
      vec3 ray=reflect(-dir,normal);
      float y=mark.y+ray.y*.111+ray.x*.07*(.5-mark.x);
      float split=smoothstep(.467,.533,y);
      float shine=exp(-abs(y-.712)*11.);
      float lip=exp(-abs(y-.111)*12.);
      float ambient=clamp(dot(outgoingLight,vec3(.29,.635,.075)),.036,.67);
      outgoingLight*=.106+.71*split+1.23*shine+.319*lip;
      outgoingLight+=vec3(.85,.902,1.)*ambient*shine;
      #include <opaque_fragment>
    `,
        )}`;
    };

    return material;
};

export const drawVehicleBadge = (
    c,
    label,
    place,
    width,
    height,
    spacing = 0.22,
    flip = false,
    lean = 0,
) => {
    c.nickel ??= polishedNickel();
    const parts = [...label];

    const advance = parts.map(ch => {
        if (ch === 'I') {
            return 0.216;
        }

        if (ch === '-') {
            return 0.583;
        }

        if (ch === 'A' || ch === 'V') {
            return 1.061;
        }

        return ch === 'M' || ch === 'W' ? 1.163 : 1;
    });

    const scale = width / (advance.reduce((a, b) => a + b) + spacing * (parts.length - 1));
    let x = -width * 0.5;

    for (const [i, ch] of parts.entries()) {
        const step = advance[i] * scale;

        for (const shape of strokes[ch]) {
            const points = shape.split(' ').map(Number);
            const outline = [];

            for (let j = 0; j < points.length; j += 2) {
                const y = points[j + 1] * 0.01 - 0.5;

                outline.push(
                    new T.Vector2(
                        (x + step * points[j] * 0.01 + y * height * lean) * (flip ? -1 : 1),
                        y * height,
                    ),
                );
            }

            const geometry = new T.ExtrudeGeometry(new T.Shape(outline), {
                depth: 0.0034,
                bevelSegments: 1,
                bevelSize: 0.00041,
                bevelThickness: 0.00058,
            });

            const {position: p, uv} = geometry.attributes;

            for (let j = 0; j < p.count; j++) {
                uv.setXY(j, p.getX(j) / width + 0.5, p.getY(j) / height + 0.5);
                p.setXYZ(j, ...place(p.getX(j), p.getY(j), p.getZ(j)));
            }

            geometry.computeVertexNormals();
            mesh(c.body, geometry, c.nickel);
        }

        x += step + scale * spacing;
    }
};
