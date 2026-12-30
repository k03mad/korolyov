import * as T from 'three';

import {createInstances} from '../../engine/geometry/instances.js';
import {basic, createCanvasTexture} from '../../engine/geometry/primitives.js';

const {PI} = Math;
const body = 0x20_26_2c;
const paint = 0x53_5f_68;
const iron = 0x73_78_7c;

// positive seconds mean green, negative seconds count down red, zero means amber
// the same clock drives approach speeds and lamp faces
export const getSignalTime = (index, phase, time, pedestrian = false) => {
    if (index === 192 || index === 194 || index === 196 || index === 197) {
        // at Mozzhorin square the last eastbound cars have to clear a second stop line
        // both directions are held for the crossing by Pionerskaya 29
        const t = (time + (index < 196 ? 192 : 196) * 5.389) % 40;

        if (pedestrian) {
            if (t < 26.45) {
                return t - 26.45;
            }

            return t < 39.17 ? 39.17 - t : t - 66.45;
        }

        // right turns on the separate slip road have no crossing traffic
        const age =
            index === 194 || index === 197
                ? t
                : (t + 40 - phase * (index === 196 ? 12.874 : 13)) % 40;

        let go;

        if (index === 194) {
            go = 20.4;
        } else if (index === 197) {
            go = 22.78;
        } else if (index === 196) {
            go = phase ? 10.811 : 10.274;
        } else {
            go = 10.4;
        }

        if (age < go) {
            return go - age;
        }

        return age < go + 1.6 ? 0 : age - 40;
    }

    const t = (time + index * 5.389 + phase * 13) % 26;

    if (pedestrian) {
        const age = (t + 13.23) % 26;
        return age < 12.15 ? 12.15 - age : age - 26;
    }

    if (t < 10.4) {
        return 10.4 - t;
    }

    return t < 12 ? 0 : t - 26;
};

export const getSignalState = (index, phase, time) => {
    const next = getSignalTime(index, phase, time);

    if (next > 0) {
        return 2;
    }

    return next < 0 ? 0 : 1;
};

const face = (b, type, time) => {
    const next = getSignalTime(b.index, b.phase, time, type === 1);
    const n = Math.ceil(Math.abs(next));

    // reserve high values for the unlit half of the last three green flashes
    if (next < 0) {
        return -n;
    }

    return next > 0 && n <= 3 && n - next > 0.501 ? n + 64 : n;
};

const bars = [63, 6, 91, 79, 102, 109, 125, 7, 127, 111];

const digits = [
    [-7, -18, 7, -18],
    [9, -16, 9, -2],
    [9, 2, 9, 16],
    [-7, 18, 7, 18],
    [-9, 16, -9, 2],
    [-9, -2, -9, -16],
    [-7, 0, 7, 0],
];

const red = '#ff341b';
const amber = '#ffad25';
const green = '#16ff91';

const lightsMap = () =>
    createCanvasTexture(960, 768, ctx => {
        const dot = (x, y, r, col) => {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, 2 * PI);
            ctx.fillStyle = col;
            ctx.fill();
        };

        const line = (x, y, u, v) => {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(u, v);
            ctx.stroke();
        };

        const number = (y, count, hue) => {
            ctx.lineCap = 'round';
            ctx.lineWidth = 4.5;
            ctx.strokeStyle = hue;

            for (const [i, d] of [...String(count)].entries()) {
                const x = 48 + (count > 9 ? (i - 0.5) * 27 : 0);

                for (let j = 0; j < 7; j++) {
                    if (bars[d] & (1 << j)) {
                        const [a, b, u, v] = digits[j];
                        line(x + a, y + b, x + u, y + v);
                    }
                }
            }
        };

        const symbol = (y, go) => {
            ctx.lineCap = 'round';
            ctx.lineWidth = 6.5;
            ctx.strokeStyle = go ? green : red;

            if (go) {
                dot(52, y - 22, 5.5, green);
                line(51, y - 13, 44, y + 4);
                line(50, y - 13, 40, y - 10);
                line(40, y - 10, 32, y - 1);
                line(51, y - 12, 54, y - 4);
                line(54, y - 4, 63, y);
                line(44, y + 4, 32, y + 23);
                line(44, y + 4, 55, y + 12);
                line(55, y + 12, 57, y + 23);
            } else {
                dot(48, y - 22, 5.5, red);

                for (const s of [-1, 1]) {
                    line(48, y - 12, 48 + s * 11, y - 11);
                    line(48 + s * 11, y - 11, 48 + s * 12, y + 4);
                    line(48 + s * 3.4, y - 8, 48 + s * 3.4, y + 23);
                }
            }
        };

        const panel = (y, hue, full = false) => {
            ctx.fillStyle = '#1c2125';
            ctx.fillRect(1, y - 47, 94, 94);
            dot(48, y, 43, '#394149');
            dot(48, y - 1, 42, '#070a0c');
            const glass = ctx.createLinearGradient(0, y - 33, 0, y + 34);
            glass.addColorStop(0, '#1c252a');
            glass.addColorStop(0.58, '#101618');
            glass.addColorStop(1, '#080e10');
            dot(48, y, 37, glass);

            if (!hue) {
                return;
            }

            const inner = full ? 34 : 27;
            dot(48, y, 39, `${hue}2d`);
            dot(48, y, inner, hue + (full ? 'e4' : '16'));

            if (full) {
                ctx.beginPath();

                for (let j = -30; j <= 30; j += 5) {
                    for (let i = -30; i <= 30; i += 5) {
                        if (i * i + j * j < 1063) {
                            ctx.rect(47 + i, y - 1 + j, 2.45, 2.45);
                        }
                    }
                }

                ctx.fillStyle = hue;
                ctx.fill();
            }
        };

        // store the round modules once, sharing a numeral between drivers and pedestrians
        for (let i = 0; i < 80; i++) {
            ctx.save();
            ctx.translate((i % 10) * 96, Math.floor(i / 10) * 96);
            ctx.fillStyle = '#101619';
            ctx.fillRect(0, 0, 96, 96);

            if (i < 4) {
                panel(48, [null, green, amber, red][i], true);
            } else if (i < 6) {
                panel(48, i === 4 ? green : red);
                symbol(48, i === 4);
            } else if (i < 8) {
                panel(48, i === 7 ? green : null);
                ctx.lineJoin = 'round';
                ctx.lineCap = 'round';
                ctx.lineWidth = 7.6;
                ctx.strokeStyle = i === 7 ? green : '#293134';
                line(72, 48, 25, 48);
                line(42, 30, 24, 48);
                line(42, 66, 24, 48);
            } else {
                const lit = i < 44 ? green : red;
                panel(48, lit);
                number(48, ((i - 8) % 36) + 1, lit);
            }

            ctx.restore();
        }
    });

// one instance per casing, with two or three round modules or a single arrow
const headGeometry = () => {
    const geometry = new T.BufferGeometry();
    const pos = [];
    const uv = [];
    const row = [];
    const idx = [];

    for (let i = 0; i < 3; i++) {
        const a = 4 * i;

        for (const q of [-1, 1]) {
            for (const x of [-1, 1]) {
                pos.push(x * 0.5, q * 0.5, 0);
                uv.push(0.5 + 0.473 * x, 0.5 + 0.473 * q);
                row.push(i);
            }
        }

        idx.push(a, a + 1, a + 3, a, a + 3, a + 2);
    }

    geometry.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geometry.setAttribute('row', new T.Float32BufferAttribute(row, 1));
    geometry.setIndex(idx);
    return geometry;
};

export const buildCrossingLights = (world, {orient, part, panel}) => {
    const material = basic(0xff_ff_ff, {map: lightsMap(), side: T.FrontSide});

    material.onBeforeCompile = shader => {
        shader.vertexShader = `attribute vec4 detail;\nattribute float row;\n${shader.vertexShader
            .replace(
                '#include <uv_vertex>',
                `
        #include <uv_vertex>
        float face=detail.y;
        float secs=abs(detail.x);
        bool green=detail.x>0.;
        bool lit=green&&secs<64.;
        float clock=mod(secs,64.);
        float digit=(green?7.:43.)+clock;
        float tile=0.;
        if(face<.5){
          if(row<.5)tile=detail.x<0.?3.:0.;
          else if(row<1.5)tile=secs==0.?2.:digit;
          else tile=lit?1.:0.;
        }else if(face<1.5){
          tile=row>.5?digit:green?4.:5.;
        }else tile=lit?7.:6.;
        vec2 st=vec2(face>2.5?1.-uv.x:uv.x,uv.y);
        vec2 cell=vec2(mod(tile,10.),7.-floor(tile/10.));
        vMapUv=(cell+st)/vec2(10.,8.);
      `,
            )
            .replace(
                '#include <begin_vertex>',
                `
        #include <begin_vertex>
        float count=detail.y<.5?3.:detail.y<1.5?2.:1.;
        transformed.y=row<count?(position.y+.5*(count-1.)-row)/count:0.;
      `,
            )}`;
    };

    const pool = createInstances(world.decor, headGeometry(), material, 428, false, true);
    const detail = pool.item.geometry.getAttribute('detail');
    const sources = [];
    const led = new T.Color(3.96, 3.35, 3.12);
    let time = 0;

    const lights = t => {
        time = t;
        let dirty = false;

        for (let i = 0; i < sources.length; i++) {
            const {b, type} = sources[i];
            const tile = face(b, type, t);

            if (detail.getX(i) === tile) {
                continue;
            }

            detail.setX(i, tile);
            dirty = true;
        }

        if (dirty) {
            detail.needsUpdate = true;
        }
    };

    const signal = b => {
        const a = b.a + (b.side > 0 ? 0 : PI);
        const s = Math.sin(a);
        const c = Math.cos(a);
        orient(b, a);

        const display = (x, y, z, type = 0) => {
            if (pool.full()) {
                return;
            }

            sources.push({b, type});
            const tile = face(b, type, time);
            let width;

            if (type === 1) {
                width = 0.354;
            } else {
                width = type ? 0.422 : 0.452;
            }

            let height;

            if (type === 1) {
                height = 0.715;
            } else {
                height = type ? 0.422 : 1.324;
            }

            pool.put(
                led,
                b.x + x * c - z * s,
                (b.y || 0) + y,
                b.z + x * s + z * c,
                width,
                height,
                1,
                a + (type === 1 ? PI * 0.5 : 0),
                tile,
                type,
            );
        };

        const casing = (x, y, back = false) => {
            part('steel', body, x, y, 0.048, 0.478, 1.36, 0.391);

            for (let i = -1; i <= 1; i++) {
                part('trim', body, x, y + 0.212 + i * 0.432, 0.349, 0.442, 0.047, 0.326, 0, 0.118);
            }

            if (back) {
                part('trim', 0x35_3c_42, x, y, -0.151, 0.214, 1.174, 0.044);
                part('trim', iron, x, y + 0.381, -0.181, 0.383, 0.059, 0.059);
                part('trim', iron, x, y - 0.381, -0.181, 0.383, 0.059, 0.059);
            }

            display(x, y, 0.249);
        };

        if (b.arm || b.priority || b.index === 197) {
            const high = 8.562,
                low = 2.698;

            const h = b.arm ? high : 4.937;
            part('rod', paint, 0, h * 0.5, 0, 0.158, h, 0.158);
            part('rod', paint, 0, 1.081, 0, 0.224, 2.271, 0.224);

            if (b.arm) {
                part('steel', paint, -b.arm * 0.5, high, 0, b.arm + 0.133, 0.141, 0.138);

                part(
                    'steel',
                    paint,
                    -0.724,
                    high - 0.608,
                    0,
                    0.087,
                    0.089,
                    1.908,
                    PI * 0.5,
                    -0.695,
                );

                part('rod', paint, -b.arm, high - 0.204, 0, 0.087, 0.443, 0.087);
                casing(-b.arm, high - 0.975, true);
            }

            part('trim', iron, 0, 2.321, 0, 0.541, 0.067, 0.088);
            part('trim', iron, 0, 3.136, 0, 0.539, 0.061, 0.084);
            casing(0.328, low, true);
            part('steel', 0x75_79_7c, 0, 3.769, 0, 0.949, 0.951, 0.184);
            panel('cross', 0, 3.769, 0.096, 0.956, 0.957);
            panel('cross', 0, 3.769, -0.096, -0.956, 0.957, PI);
            part('steel', body, -0.263, low, 0.022, 0.319, 0.746, 0.375);
            display(-0.43, low, 0.022, 1);

            if (b.priority) {
                panel('priority', 0, 4.821, 0.101, 1.022, 1.022);
                part('steel', 0x6a_6e_71, 0.168, 1.759, 0, 1.066, 0.374, 0.215);
                panel('line', 0.168, 1.759, 0.112, 1.064, 0.372);
            }

            return;
        }

        const marked = b.crosswalk && !b.independent;
        const arrow = b.large;
        let top;

        if (marked && b.yieldSign) {
            top = 5.751;
        } else {
            top = marked || arrow || b.yieldSign ? 5.03 : 4.123;
        }

        part('rod', iron, 0, top * 0.5, 0, 0.137, top, 0.137);
        casing(-0.339, 3.25, true);

        for (const dy of [-0.411, 0.411]) {
            part('trim', iron, -0.212, 3.25 + dy, -0.092, 0.514, 0.074, 0.073);
        }

        if (b.crosswalk) {
            part('steel', body, -0.056, 2.119, 0, 0.321, 0.746, 0.375);
            display(-0.224, 2.119, 0, 1);
        }

        if (marked) {
            part('steel', 0x75_79_7c, 0, 4.525, 0, 0.888, 0.888, 0.084);
            panel('cross', 0, 4.525, 0.052, 0.884, 0.884);
            panel('cross', 0, 4.525, -0.052, -0.884, 0.884, PI);
        }

        if (b.yieldSign) {
            const level = marked ? 5.421 : 4.448;
            panel('giveWay', 0, level, 0.095, 1.083, 1.083);
            panel('triangleBack', 0, level, -0.084, 1.083, 1.083, PI);
        }

        if (b.independent || b.mounted) {
            part('steel', iron, 0, 1.481, 0, 1.073, 0.386, 0.168);
            panel('line', 0, 1.481, 0.089, 1.066, 0.378);
        }

        if (arrow) {
            part('steel', iron, -2.337, 5.94, 0, 4.8, 0.115, 0.126);
            part('steel', 0x32_38_45, -3.69, 5.64, 0, 4.77, 1.147, 0.151);
            part('steel', iron, 0, 5.32, 0, 0.16, 1.43, 0.16);
            panel(b.sign, -3.69, 5.64, 0.083, 4.71, 1.108);
            panel('road', -1, 5.57, 0.1, 0.745, 0.775);
        }
    };

    return {
        signal,
        lights,
        begin() {
            pool.clear();
            sources.length = 0;
        },
        end: pool.flush,
    };
};
