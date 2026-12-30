import * as T from 'three';

import gloveData from '../../../assets/models/driver/glove.txt';
import distantGrip from '../../../assets/models/driver/grip.txt';
import {random, clamp} from '../../core/planar.js';
import {createCanvasTexture, standard, mesh} from '../../engine/geometry/primitives.js';

// the pattern uses millimetres on the back of the hand, with a separate palm area
const pattern = h => {
    const rand = random(9814);

    return createCanvasTexture(768, 768, ctx => {
        ctx.scale(4, 4);
        ctx.translate(96, 84);
        ctx.fillStyle = '#35383e';
        ctx.fillRect(-96, -84, 192, 192);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        const stroke = (path, color = '#1b1b20', width = 0.66, dashed = false) => {
            ctx.lineWidth = width;
            ctx.strokeStyle = color;

            if (dashed) {
                ctx.setLineDash([1.13, 1.36]);
            }

            ctx.stroke(path);
            ctx.setLineDash([]);
        };

        const fill = (path, c) => {
            ctx.fillStyle = c;
            ctx.fill(path);
        };

        const seam = (cmd, d = false) => {
            const p = new Path2D(cmd);
            stroke(p, '#1b1b20', 1.22);
            ctx.save();
            ctx.translate(0.55, 0.16);
            stroke(p, d ? '#929399' : '#5f6063', 0.49, d);
            ctx.restore();
        };

        const color = h ? '#3191ba' : '#c53e23';

        const panel = new Path2D(
            'M-16 65 Q-32 21 -10 -10 Q4 -31 17 -31 Q28 -26 38 -9 Q42 0 42 17 Q41 39 28 65Z',
        );

        fill(panel, '#26282e');
        ctx.save();
        ctx.clip(panel);

        for (let i = -16; i < 70; i++) {
            stroke(new Path2D(`M-28 ${i}l74 -32`), '#35383e', 0.32);
        }

        ctx.restore();
        stroke(panel, '#111419', 1.7);
        stroke(panel, '#67686a', 0.546, true);
        // stitched reinforcements below the knuckles taper towards the index
        seam('M-17 1Q7 -18 13 -15Q36 -10 42 18', true);
        const inset = new Path2D('M-20 11 Q-6 2 9 -3 Q24 -8 42 23 L41 29 Q22 -2 9 2 Q-6 7 -20 11');
        fill(inset, '#16191b');
        stroke(inset, '#424248', 0.6);
        const stripe = new Path2D('M-16 10 Q4 1 11 1 Q26 -1 41 29 Q29 3 16 -1 Q10 -4 -16 10');
        fill(stripe, color);
        stroke(new Path2D('M-16 13 Q13 -1 20 7 Q35 17 38 29'), '#c8c3b9', 0.728);
        seam('M-24 51 Q-28 25 -15 5 Q-8 -7 -12 -24');
        seam('M-38 -61 Q-46 -40 -37 -26 Q-32 -17 -31 4');
        seam('M-14 -64 Q-10 -26 1 -21');
        seam('M15 -43 Q11 -29 14 -21');
        seam('M30 -26 Q27 -14 30 -6');

        for (const [x, y] of [
            [-36, -34],
            [-36, -30],
            [3, -39],
            [22, -23],
            [37, -11],
            [46, 5],
        ]) {
            const l = x < 0 ? 6.6 : 5.7;
            const path = new Path2D(`M${x - l} ${y}q${l} 2 ${2 * l} 0`);
            stroke(path, '#222327', 0.71);
        }

        // perforated inserts and wrist fastening
        for (const [x, y, n] of [
            [0, -51, 3],
            [20, -34, 3],
            [38, -14, 2],
            [-34, -49, 3],
            [2, 21, 6],
        ]) {
            for (let j = 0; j < n; j++) {
                for (let i = -1; i <= 1; i++) {
                    ctx.beginPath();
                    ctx.arc(x + 2.9 * i + j * 0.35, y + j * 2.7, 0.555, 0, Math.PI * 2);
                    ctx.fillStyle = '#17191c';
                    ctx.fill();
                }
            }
        }

        const strap = new Path2D('M-32 45 Q-3 39 40 47 L42 66 L-30 65Z');
        fill(strap, '#141619');
        stroke(strap, '#4e4e53', 0.91);
        stroke(new Path2D('M-29 47 Q-3 41 40 49'), '#838186', 0.55, true);
        stroke(new Path2D('M-20 52 Q-2 48 32 53'), color, 1.7);
        const p = ctx.getImageData(0, 0, 768, 768);

        for (let i = 0; i < p.data.length; i += 4) {
            const n = (rand() - 0.5) * 15;
            p.data[i] += n;
            p.data[i + 1] += n;
            p.data[i + 2] += n;
        }

        ctx.putImageData(p, 0, 0);
    });
};

const geometry = full => {
    const bytes = Uint8Array.from(atob(full ? gloveData : distantGrip), c => c.codePointAt(0));
    const data = new DataView(bytes.buffer);
    const count = data.getUint32(0, true);
    const g = new T.BufferGeometry();
    const neutral = new T.BufferAttribute(new Float32Array(count * 3), 3);
    const loose = new T.BufferAttribute(new Float32Array(count * 3), 3);
    const uv = new T.BufferAttribute(new Float32Array(count * 2), 2);
    const color = new T.Uint8BufferAttribute(new Uint8Array(count * 3), 3, true);

    for (let i = 0, j = 4; i < count; i++, j += 8) {
        const x = data.getInt16(j, true) / 200,
            y = data.getInt16(j + 2, true) / 200,
            z = data.getInt16(j + 4, true) / 200;

        const weight = data.getInt8(j + 7) / 124;
        const shade = bytes[j + 6] / 255;
        neutral.setXYZ(i, x * 0.001, y * 0.001, z * 0.001);
        uv.setXY(i, (x + 96) / 192, (108 + y) / 192);
        color.setXYZ(i, shade, shade, shade);
        const finger = weight > 0;

        const dx = finger ? 28 : -26,
            dz = finger ? 31 : 37;

        const joint = clamp((52 - z) * 0.0417, 0, 1);
        const a = -(finger ? 0.741 : 0.559) * weight * joint * joint * (3 - 2 * joint);

        const c = Math.cos(a),
            s = Math.sin(a);

        loose.setXYZ(
            i,
            (dx + c * (x - dx) + s * (z - dz)) * 0.001,
            y * 0.001,
            (dz + c * (z - dz) - s * (x - dx)) * 0.001,
        );
    }

    g.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer, 4 + count * 8), 1));
    g.setAttribute('color', color);
    g.setAttribute('uv', uv);
    g.setAttribute('position', loose);
    g.computeVertexNormals();
    g.morphAttributes.position = [loose];
    g.morphAttributes.normal = [g.attributes.normal];
    g.deleteAttribute('normal');
    g.setAttribute('position', neutral);
    g.computeVertexNormals();
    return g;
};

export const buildDrivingGlove = (h, full) => {
    const group = new T.Group();
    const map = full ? pattern(h) : null;

    const material = standard(full ? 0xff_ff_ff : 0x29_2c_32, 0.022, 0.631, {
        map,
        bumpMap: map,
        bumpScale: 0.00129,
        vertexColors: true,
        side: T.FrontSide,
    });

    const shell = mesh(group, geometry(full), material);
    shell.name = 'glove';
    shell.receiveShadow = true;
    shell.castShadow = true;
    return group;
};
