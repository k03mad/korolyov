import {random} from '../../core/planar.js';
import {standard, createCanvasTexture} from '../../engine/geometry/primitives.js';

export const carLengths = [4.59, 4.14, 4.61];

// each instance reads a separate patch of the shared number plate texture
export const trafficPlates = (indexed = false) => {
    const codes = [77, 197, 799, 97, 50, 777, 750, 99];
    const rand = random(5723);

    const map = createCanvasTexture(1536, 336, ctx => {
        const letters = 'АВЕКМНОРСТУХ';
        const letter = () => letters[Math.floor(rand() * letters.length)];

        for (let i = 0; i < 64; i++) {
            ctx.save();
            ctx.translate((i % 8) * 192, Math.floor(i / 8) * 42);
            ctx.fillStyle = '#11151c';
            ctx.fillRect(0, 0, 192, 42);
            ctx.fillStyle = '#fbfbfa';
            ctx.fillRect(3, 3, 186, 36);
            const n = String(Math.floor(1 + rand() * 999)).padStart(3, '0');
            ctx.fillStyle = '#121721';
            ctx.fillRect(140, 2, 2, 38);
            ctx.font = 'bold 27px Arial';
            ctx.fillText(letter(), 9, 34);
            ctx.fillText(letter() + letter(), 96, 34);
            ctx.font = 'bold 33px Arial';
            ctx.fillText(n, 33, 34);
            ctx.font = 'bold 21px Arial';
            const code = String(codes[i % 8]);
            ctx.fillText(code, code.length === 2 ? 154 : 149, 23);
            ctx.font = 'bold 10px Arial';
            ctx.fillText('RUS', 147, 35);
            ctx.fillStyle = '#143490';
            ctx.fillRect(171, 29, 14, 3);
            ctx.fillStyle = '#be1627';
            ctx.fillRect(171, 32, 14, 3);
            ctx.restore();
        }
    });

    const material = standard(0xf3_f4_f5, 0.05, 0.44, {map});

    material.onBeforeCompile = shader => {
        shader.vertexShader =
            (indexed ? 'attribute float plateIndex;\n' : '') +
            shader.vertexShader.replace(
                '#include <uv_vertex>',
                `
      #include <uv_vertex>
      int id=${indexed ? 'int(plateIndex)' : 'gl_InstanceID'}%64;
      vMapUv=(vMapUv*.982+.009+vec2(float(id%8),float(id/8)))/8.;
    `,
            );
    };

    return material;
};

export const alloy = type => {
    const map = createCanvasTexture(256, 256, (ctx, w, h) => {
        ctx.translate(w * 0.5, h * 0.5);

        const circle = (r, color) => {
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(0, 0, r, 0, Math.PI * 2);
            ctx.fill();
        };

        circle(129, '#1a1b1f');
        circle(125, '#d7d8d8');
        circle(119, '#98989a');
        circle(112, '#34393e');
        circle(96, '#606269');
        circle(72, '#3b3e40');
        const n = [10, 5, 7, 18, 6, 9][type];

        for (let i = 0; i < n; i++) {
            ctx.rotate((Math.PI * 2) / n);

            for (const s of [-1, 1]) {
                ctx.fillStyle = s < 0 ? '#aaaeb5' : '#e2e4e6';
                ctx.beginPath();
                ctx.moveTo(-2, 20);
                ctx.lineTo(s * (type === 1 ? 21 : 10), 22);
                ctx.lineTo(s * (type === 1 ? 33 : 15), 116);
                ctx.lineTo(s * (type === 1 ? 8 : 4), 116);
                ctx.closePath();
                ctx.fill();
            }
        }

        if (type === 3) {
            circle(78, '#b3b4ba');
            circle(73, '#69747a');
            circle(64, '#a3bcc9');
        }

        if (type === 4) {
            circle(101, '#393944');

            for (let i = 0; i < 6; i++) {
                ctx.rotate(Math.PI / 3);
                ctx.fillStyle = '#cecfd1';
                ctx.beginPath();
                ctx.moveTo(-26, 65);
                ctx.lineTo(1, 111);
                ctx.lineTo(22, 109);
                ctx.lineTo(-16, 21);
                ctx.closePath();
                ctx.fill();
            }
        }

        if (type === 5) {
            circle(51, '#555863');
            circle(45, '#34393e');
        }

        circle(36, '#9b9ba0');
        circle(18, '#32383c');
        circle(14, '#dde3e8');

        for (let i = 0; i < 5; i++) {
            ctx.rotate(Math.PI * 0.4);
            ctx.translate(0, 26);
            circle(4, '#282933');
            ctx.translate(0, -26);
        }
    });

    const rim = standard(0xf2_f2_f2, 0.45, 0.28, {map});

    rim.onBeforeCompile = shader => {
        shader.vertexShader = `attribute float spin;\n${shader.vertexShader.replace(
            '#include <uv_vertex>',
            `
      #include <uv_vertex>
      float a=spin*sign(normal.x);
      vMapUv=mat2(cos(a),sin(a),-sin(a),cos(a))*(vMapUv-.5)+.5;
    `,
        )}`;
    };

    return rim;
};
