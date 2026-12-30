import * as T from 'three';

import {createCanvasTexture, standard} from '../geometry/primitives.js';
import {applyCityLighting} from '../lighting/materials.js';

// the silhouettes are hammered brass inlays, with rounded corners along the shoreline
const plates = [
    [
        9, 37, 0, 36, -9, 36, -9, 43, -5, 44, -2, 43, -5, 48, -1, 48, 1, 51, 5, 52, 10, 54, 9, 57,
        12, 57, 13, 54, 19, 55, 24, 57, 24, 60, 21, 64, 17, 60, 13, 56, 11, 59, 6, 58, 5, 62, 15,
        68, 24, 71, 31, 70, 42, 67, 39, 66, 33, 66, 36, 64, 41, 64, 45, 68, 53, 68, 66, 71, 69, 67,
        72, 72, 80, 74, 95, 76, 103, 77, 111, 75, 107, 73, 118, 73, 128, 71, 134, 72, 148, 72, 154,
        70, 162, 69, 162, 66, 172, 69, 190, 66, 184, 63, 176, 65, 171, 60, 162, 60, 163, 56, 156,
        51, 157, 57, 160, 61, 148, 59, 138, 55, 141, 52, 140, 48, 132, 42, 129, 42, 129, 36, 126,
        35, 125, 39, 122, 40, 120, 38, 122, 36, 120, 33, 122, 30, 119, 25, 116, 22, 109, 21, 108,
        19, 106, 20, 107, 17, 109, 13, 108, 10, 105, 9, 104, 11, 102, 12, 101, 14, 100, 14, 99, 10,
        102, 5, 104, 2, 102, 1, 99, 6, 98, 11, 97, 16, 95, 15, 92, 22, 89, 22, 87, 21, 86, 20, 81,
        16, 80, 13, 78, 8, 76, 9, 74, 15, 73, 19, 71, 21, 69, 21, 68, 24, 66, 25, 59, 25, 56, 27,
        51, 28, 49, 30, 47, 30, 49, 27, 52, 24, 56, 25, 60, 22, 58, 17, 54, 16, 47, 14, 43, 13, 41,
        17, 40, 19, 38, 21, 35, 28, 34, 32, 31, 32, 28, 36, 26, 37, 25, 41, 23, 37, 20, 39, 16, 44,
        13, 45, 18, 40, 16, 38, 13, 41, 10, 44, 5, 43, 2, 41,
    ],
    [
        -17, 16, -14, 22, -9, 27, -6, 32, 0, 36, 10, 37, 12, 33, 19, 31, 21, 32, 26, 31, 32, 31, 37,
        21, 43, 12, 51, 12, 49, 6, 43, 1, 41, -2, 39, -7, 40, -11, 35, -19, 33, -26, 28, -33, 20,
        -35, 17, -32, 15, -26, 13, -21, 11, -16, 13, -9, 9, -2, 10, 4, 6, 5, 2, 6, -5, 5, -11, 7,
        -15, 11,
    ],
    [51, -12, 49, -24, 44, -25, 44, -18],
    [
        113, -23, 122, -17, 125, -14, 131, -12, 136, -13, 139, -17, 142, -11, 145, -15, 146, -20,
        153, -25, 151, -33, 146, -39, 140, -36, 135, -35, 130, -32, 124, -34, 117, -35, 114, -30,
    ],
    [
        -168, 66, -161, 69, -150, 71, -134, 70, -124, 68, -113, 68, -98, 69, -86, 68, -93, 64, -91,
        59, -82, 55, -78, 58, -77, 63, -68, 58, -60, 54, -58, 51, -66, 46, -71, 43, -74, 40, -75,
        36, -81, 31, -80, 25, -83, 27, -87, 30, -93, 29, -97, 26, -96, 20, -91, 19, -88, 22, -85,
        20, -83, 15, -82, 10, -79, 9, -77, 7, -82, 8, -89, 13, -93, 15, -101, 17, -108, 23, -110,
        28, -113, 30, -116, 33, -123, 39, -124, 48, -130, 53, -135, 58, -142, 60, -149, 60, -159,
        57, -165, 62,
    ],
    [
        -81, 8, -74, 11, -69, 11, -64, 10, -55, 5, -51, 3, -49, 0, -43, -2, -35, -6, -38, -14, -40,
        -20, -46, -26, -52, -32, -58, -35, -64, -43, -67, -53, -73, -55, -75, -48, -72, -40, -72,
        -33, -70, -19, -75, -15, -80, -7, -81, 0, -77, 4,
    ],
    [-46, 59, -54, 63, -54, 71, -67, 78, -52, 82, -23, 82, -18, 77, -23, 68, -41, 62],
    [-6, 50, -5, 56, -6, 59, 0, 58, 2, 52],
    [-11, 52, -9, 56, -6, 55, -6, 51],
    [131, 31, 135, 34, 140, 36, 142, 40, 140, 41, 137, 37, 133, 36],
    [95, 5, 101, 4, 106, -5, 110, -6, 115, -8, 107, -8, 101, -3],
    [109, 2, 113, 5, 119, 6, 118, 0, 115, -3, 111, -2],
    [130, -2, 142, -3, 150, -9, 144, -8, 137, -5],
];

const globeSurface = () => {
    const map = createCanvasTexture(1024, 512, (ctx, w, h) => {
        ctx.fillStyle = '#cecac5';
        ctx.fillRect(0, 0, w, h);
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        for (const offset of [2, 362]) {
            ctx.setTransform(w / 360, 0, 0, -h / 180, (w * offset) / 360, h * 0.5);

            for (const path of plates) {
                ctx.beginPath();

                for (let i = 0; i < path.length; i += 2) {
                    ctx.lineTo(path[i], path[i + 1]);
                }

                ctx.closePath();
                ctx.strokeStyle = '#49321b';
                ctx.lineWidth = 0.71;
                ctx.stroke();
                ctx.fillStyle = '#b88746';
                ctx.fill();
                ctx.strokeStyle = '#f6c982';
                ctx.lineWidth = 0.239;
                ctx.stroke();
            }

            ctx.strokeStyle = '#74604170';
            ctx.lineWidth = 0.229;

            for (const [x, y, a, b] of [
                [48, 59, 145, 59],
                [136, 19, 136, 68],
                [143, -32, 145, -16],
            ]) {
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(a, b);
                ctx.stroke();
            }
        }
    });

    map.wrapS = T.RepeatWrapping;
    return map;
};

// broad dents on the globe, finer brushing on the folded metal
export const createPolishedSteel = (world, globe = false) => {
    const material = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.941, globe ? 0.268 : 0.338, {
            vertexColors: true,
            map: globe ? globeSurface() : null,
        }),
        'polished',
    );

    material.envMapIntensity = globe ? 0.693 : 0.576;
    const base = material.onBeforeCompile;
    material.customProgramCacheKey = () => `alloy/${globe}`;

    material.onBeforeCompile = (shader, r) => {
        base(shader, r);

        shader.fragmentShader = shader.fragmentShader
            .replace(
                '#include <normal_fragment_maps>',
                `
        float forged=${globe ? '1.-smoothstep(.056,.416,diffuseColor.r-diffuseColor.b)' : '0.'};
        float distToEye=length(vRoadWorld-cameraPosition);
        vec3 surface=mod(vRoadWorld,259.);
        float dent=sin(dot(surface,vec3(19.25,28.239,-37.936)))+.423*sin(dot(surface,vec3(12.397,28.23,7.598)));
        vec3 hammered=vec3(
          sin(dot(surface,vec3(77.39,51.25,28.39))+1.68*dent),
          sin(dot(surface,vec3(-45.33,91.81,-61.36))+2.6*dent),
          cos(dot(surface,vec3(-54.18,-43.857,88.36))-.21*dent));
        float marks=1.-smoothstep(8.,67.,distToEye);
        roughnessFactor+=.016*dent-.073*(1.-forged);
        normal=normalize(normal+mat3(viewMatrix)*hammered*marks*(.0068+.0296*forged));
        #include <normal_fragment_maps>
      `,
            )
            .replace(
                '#include <opaque_fragment>',
                `
        vec3 surfaceUp=inverseTransformDirection(normal,viewMatrix);
        vec3 direction=reflect(normalize(vRoadWorld-cameraPosition),surfaceUp);
        float sky=direction.y;
        float crown=.163+.079*sin(direction.x*16.)+.058*sin(direction.z*35.819);
        float skyMask=smoothstep(crown-.036,crown+.065,sky);
        float gleam=exp(-19.*abs(sky+.041));
        float treeline=smoothstep(-.075,.061,sky)*(1.-skyMask);
        float deck=smoothstep(.03,.84,max(0.,-surfaceUp.y));
        float pavement=smoothstep(0.,.39,-sky);
        vec3 ground=mix(vec3(.021,.017,.011),vec3(.11,.097,.083),pavement);
        vec3 skyColour=vec3(.166,.255,.368);
        vec3 light=mix(ground,skyColour,skyMask)+gleam*vec3(.146,.125,.11);
        float facing=clamp(dot(surfaceUp,normalize(cameraPosition-vRoadWorld)),0.,1.);
        float rimSpec=pow(1.-facing,4.);
        float canopy=1.-.747*treeline-.343*deck;
        outgoingLight=outgoingLight*(.578+.4*rimSpec)*canopy+light*diffuseColor.rgb*(.371+.257*forged);
        #include <opaque_fragment>
      `,
            );
    };

    return material;
};
