import {random} from '../../../../core/planar.js';
import {drawPath} from '../../../../engine/canvas.js';

// paint in facade metres so the drawing fits around real openings
const {PI} = Math;
const red = '#ca4130';
const navy = '#3e485f';
const ochre = '#e49b41';
const charcoal = '#323d50';
const sea = '#2b948e';
const denim = '#3b6792';
const orange = '#e76930';
const cream = '#fff0c7';
const green = '#508443';
const mint = '#84ab74';

export const createBrickMuralMaterial = (builder, name, span, height, paint, grain = 47_293) => {
    const k = builder.w.quality === 0 ? 36 : 55;
    const pixels = Math.round((span * k) / 4) * 4;

    const m = builder.graphic(
        `painted-brick-${name}`,
        pixels,
        Math.round(height * k),
        (ctx, w, h) => {
            const rand = random(grain);
            ctx.save();
            ctx.scale(w / span, h / height);
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            paint(ctx, span, height, rand);
            ctx.restore();
            // tint from the underlying brick shows through the limewash and the paint
            const tile = document.createElement('canvas');
            tile.width = 28 * Math.round(0.27 * k);
            tile.height = 40 * Math.round(0.084 * k);
            const u = tile.getContext('2d');

            const dx = tile.width / 28,
                dy = tile.height / 40;

            for (let i = 0; i < 40; i++) {
                const y = i * dy;

                for (let j = -1; j < 28; j++) {
                    const x = (j + (i % 2) * 0.5) * dx;
                    const shade = rand();
                    u.fillStyle = shade > 0.53 ? 'rgba(246,242,219,.091)' : 'rgba(59,42,37,.104)';
                    u.globalAlpha = 0.333 + 0.667 * rand();
                    u.fillRect(x, y, dx, dy);
                    u.fillStyle = 'rgba(69,53,48,.396)';
                    u.fillRect(x, y, dx, 0.952);
                    u.fillRect(x, y, 0.887, dy);
                    u.fillStyle = 'rgba(255,239,197,.313)';
                    u.fillRect(x + 0.74, y + 1.079, dx - 0.93, 0.704);
                }
            }

            for (let i = 0; i < 1806; i++) {
                u.fillStyle = i % 2 ? 'rgba(255,248,213,.173)' : 'rgba(70,50,43,.123)';

                u.fillRect(
                    rand() * tile.width,
                    rand() * tile.height,
                    0.47 + rand() * 1.7,
                    0.34 + rand() * 2.13,
                );
            }

            ctx.fillStyle = ctx.createPattern(tile, 'repeat');
            ctx.fillRect(0, 0, w, h);
            const patina = ctx.createLinearGradient(0, 0, 0, h);
            patina.addColorStop(0, 'rgba(63,45,36,.333)');
            patina.addColorStop(0.139, 'rgba(201,184,147,.051)');
            patina.addColorStop(0.81, 'rgba(232,208,156,.079)');
            patina.addColorStop(1, 'rgba(82,61,44,.286)');
            ctx.fillStyle = patina;
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = 'rgba(103,71,43,.141)';

            for (let i = 0; i < w / 6; i++) {
                ctx.fillRect(rand() * w, 0, rand() * 1.784, rand() ** 3 * h * 0.69);
            }
        },
    );

    m.emissiveIntensity = 0;
    return m;
};

const painter = ctx => {
    const shape = (fill, d, edge, width = 0.057) => drawPath(ctx, d, fill, edge, width);

    const line = (color, width, ...points) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(points[0], points[1]);

        for (let i = 2; i < points.length; i += 2) {
            ctx.lineTo(points[i], points[i + 1]);
        }

        ctx.stroke();
    };

    const rect = (fill, x, y, w, h) => {
        ctx.fillStyle = fill;
        ctx.fillRect(x, y, w, h);
    };

    const oval = (fill, x, y, w, h = w, a = 0) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.ellipse(x, y, w, h, a, 0, 2 * PI);
        ctx.fill();
    };

    const at = (x, y, size, draw, flip = false, angle = 0) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.scale(flip ? -size : size, size);
        draw();
        ctx.restore();
    };

    const rails = (ax, ay, bx, by, height = 0.31, spacing = 0.268) => {
        const length = Math.hypot(ax - bx, ay - by);

        at(
            ax,
            ay,
            1,
            () => {
                const n = Math.max(2, Math.round(length / spacing));

                for (let i = 0; i < n; i++) {
                    rect('#884e37', (length * i) / n, -height * 0.76, 0.093, height * 1.52);
                }

                for (const s of [-1, 1]) {
                    rect(charcoal, 0, s * height * 0.5 - 0.031, length, 0.074);
                    rect('#c77755', 0, s * height * 0.5 - 0.026, length, 0.022);
                }
            },
            false,
            Math.atan2(by - ay, bx - ax),
        );
    };

    const wheel = (x, y, r) => {
        oval(navy, x, y, r);
        oval(cream, x, y, r * 0.746);

        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * PI;

            const u = Math.cos(a) * r * 0.788,
                v = Math.sin(a) * r * 0.788;

            line(denim, 0.043, x - u, y - v, x + u, y + v);
        }

        oval(red, x, y, r * 0.331);
    };

    const puff = (x, y, r) => {
        oval('#eee9ca', x, y, r * 1.75, r * 0.521);
        oval('#efe9cb', x - r * 0.843, y - r * 0.345, r * 0.496);
        oval('#faf3db', x, y - r * 0.477, r * 0.729);
        oval('#f5efd7', x + r * 0.628, y - r * 0.128, r * 0.623);
    };

    const sun = (x, y, r) => {
        for (let i = 0; i < 17; i++) {
            at(
                x,
                y,
                r,
                () => {
                    shape(i % 3 ? '#edb445' : '#f7ce55', 'M-.24 -.94 L.06 -1.73 L.24 -.89Z');
                },
                false,
                (i * 2 * PI) / 17,
            );
        }

        oval('#ffce4d', x, y, r);

        shape(
            null,
            `M${x - 0.433 * r} ${y + 0.291 * r} q${0.597 * r} ${0.522 * r} ${0.994 * r} -.18`,
            red,
            0.083,
        );

        for (const s of [-1, 1]) {
            oval(navy, x + s * r * 0.363, y - 0.14 * r, 0.052, 0.098);
        }
    };

    const carrot = () => {
        shape(
            orange,
            'M-.529 .36 C-.584 -.277 .373 -.317 .489 .16 Q.73 1.08 -.091 2.98 Q-.747 1.14 -.529 .36Z',
            red,
            0.052,
        );

        shape(
            '#e78c43',
            'M-.465 .421 Q-.393 -.058 .273 .094 Q-.291 .324 -.026 2.36 Q-.371 1.972 -.465 .421Z',
        );

        for (let i = 0; i < 5; i++) {
            const x = (i % 2 ? 1 : -1) * (0.51 - 0.049 * i),
                y = 0.48 + i * 0.397;

            line('#ac4d2a', 0.038, x, y, x * 0.433, y + 0.036);
        }

        for (let i = 0; i < 5; i++) {
            at(
                0,
                0.026,
                1 - (i % 2) * 0.292,
                () => {
                    shape(
                        i % 2 ? green : '#298154',
                        'M0 .055 Q-.258 -.331 -.13 -1.466 Q.172 -1.087 0 .055Z',
                        '#196653',
                        0.034,
                    );
                },
                false,
                (i - 1.752) * 0.198,
            );
        }
    };

    const signal = () => {
        rect(denim, -0.097, -2.636, 0.191, 2.669);
        rect(navy, -0.389, -0.131, 0.769, 0.182);
        oval(charcoal, 0, -2.672, 0.357, 0.816);

        for (let j = 0; j < 3; j++) {
            oval('#d4d7b6', -0.064, -3.117 + 0.432 * j, 0.133);
            oval([red, ochre, sea][j], 0.033, -3.189 + 0.432 * j, 0.134);
        }

        shape('#355875', 'M-.45 -3.622 Q.071 -3.917 .416 -3.604 L.367 -3.321 L-.36 -3.322Z');
    };

    const train = (tint = red) => {
        for (let i = 0; i < 4; i++) {
            puff(-1.637 + i * 0.69, -2.213 - i * 0.294, 0.163 + i * 0.072);
        }

        shape(
            tint,
            'M-2.293 -.57 Q-2.443 -1.173 -2.104 -1.341 L.195 -1.412 L.199 -2.246 L1.713 -2.236 L1.746 -.36 L-2.021 -.334Z',
            navy,
            0.093,
        );

        rect('#efbe7e', 0.488, -1.993, 0.932, 0.822);
        rect('#4a6777', 0.565, -1.894, 0.786, 0.712);

        shape(
            tint,
            'M.011 -2.177 L.19 -2.483 Q.896 -2.756 1.912 -2.393 L1.967 -2.181Z',
            navy,
            0.081,
        );

        rect(ochre, -2.352, -0.657, 4.211, 0.139);
        rect(navy, -1.69, -1.93, 0.422, 0.574);
        shape('#455e6d', 'M-1.745 -1.718 L-1.928 -2.187 H-1.109 L-1.248 -1.723Z', navy, 0.083);
        oval('#516685', -2.126, -0.956, 0.291, 0.549);
        oval(cream, -2.318, -1.167, 0.106, 0.133);

        for (let i = 0; i < 4; i++) {
            rect('#702d32', -1.067 + i * 0.217, -1.217, 0.073, 0.416);
        }

        shape(red, 'M-2.059 -.603 L-2.153 -.027 L-2.824 -.027 L-2.354 -.6Z', navy, 0.057);

        for (const x of [-1.7, -1.08, -0.318, 0.524, 1.377]) {
            wheel(x, -0.337, x < -1 ? 0.213 : 0.338);
        }

        line(cream, 0.104, -0.331, -0.23, 1.383, -0.411);
        oval(ochre, -0.216, -1.659, 0.185);
        rect(denim, -0.408, -1.684, 0.378, 0.281);
    };

    const wagons = n => {
        for (let i = 0; i < n; i++) {
            at(i * 2.35, 0, 1, () => {
                rect(navy, -0.218, -0.451, 2.426, 0.121);
                const tint = [denim, sea, orange, red][i % 4];
                rect(tint, 0, -1.462, 2.081, 1.019);
                rect(cream, 0, -0.685, 2.073, 0.092);
                rect(charcoal, -0.044, -1.539, 2.186, 0.16);

                for (let j = 0; j < 4; j++) {
                    rect('#f3d9a1', 0.154 + j * 0.48, -1.274, 0.317, 0.353);
                }

                for (const x of [0.337, 1.665]) {
                    wheel(x, -0.219, 0.208);
                }
            });
        }
    };

    const castle = (x, y, w) => {
        rect('#ddb26d', x, y - 1.311, w, 1.354);

        for (let i = 0; i < w / 0.461; i++) {
            rect('#b56044', x + 0.463 * i, y - 1.537, 0.274, 0.379);
        }

        for (let i = 0; i < 3; i++) {
            at(x + (w * i) / 2, y, 1 - 0.261 * (i % 2), () => {
                rect('#d56048', -0.396, -2.455, 0.797, 2.46);
                shape('#42928e', 'M-.616 -2.314 L.043 -3.609 L.628 -2.314Z', denim);

                for (const a of [-1.812, -1.233]) {
                    rect(cream, -0.115, a, 0.233, 0.296);
                }

                line(navy, 0.051, 0, -3.414, 0, -4.263);
                shape(red, 'M0 -4.246 L.754 -4.09 L0 -3.847Z');
            });
        }
    };

    const mountains = (width, level) => {
        for (let i = 0; i <= width / 4; i++) {
            const x = i * 4;
            const t = level - (i % 3) * 0.863;
            ctx.beginPath();
            ctx.moveTo(x - 3, t + 3.921);
            ctx.lineTo(x + 0.438, t);
            ctx.lineTo(x + 4.978, t + 3.983);
            ctx.lineTo(x + 5.057, 8.75);
            ctx.lineTo(x - 3.356, 8.75);
            ctx.fillStyle = i % 2 ? '#80a7a5' : '#81aca6';
            ctx.fill();

            at(x + 0.438, t, 0.748, () => {
                shape(
                    '#d9e8d4',
                    'M0 0 L1.34 1.176 L.775 1.022 L.614 1.283 L.076 .689 L-.381 1.294 L-.578 .906 L-1.332 1.496Z',
                );
            });
        }
    };

    return {
        at,
        rect,
        line,
        shape,
        oval,
        puff,
        rails,
        sun,
        train,
        wagons,
        carrot,
        signal,
        castle,
        mountains,
    };
};

// from the high machine hall to the lower workshop doors along Kommunalnaya
export const paintRailwayMural = (ctx, w, h, rnd) => {
    const {at, rect, line, shape, oval, puff, rails, sun, train, wagons, carrot, signal} =
        painter(ctx);

    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#53b6ca');
    sky.addColorStop(0.265, '#8dcacc');
    sky.addColorStop(0.317, '#e4d7a2');
    sky.addColorStop(1, '#ecd59a');
    rect(sky, 0, 0, w, h);

    for (let i = 0; i < 16; i++) {
        puff((i * w) / 15, 0.067 + rnd() * 0.816, 0.153 + rnd() * 0.459);
    }

    at(4.204, 6.852, 1.193, signal);
    at(8.421, 4.561, 0.856, carrot, false, -0.086);
    at(12.654, 4.631, 0.836, carrot, true, 0.074);
    at(16.83, 6.314, 0.683, signal);
    at(21.033, 4.318, 0.944, carrot, false, -0.031);

    at(25.26, 0.621, 0.962, () => {
        shape(
            '#d75830',
            'M-.094 0 H.077 Q.088 1.693 .734 2.567 L.49 2.56 Q0 1.789 -.55 2.58 L-.794 2.535 Q-.204 1.807 -.094 0Z',
        );

        for (let i = 0; i < 5; i++) {
            const dx = 0.094 + 0.078 * i,
                y = 0.637 + i * 0.384;

            line(orange, 0.053, -dx, y, dx, y + 0.323);
            line('#eea66b', 0.061, dx, y, -dx, y + 0.323);
        }

        line(red, 0.111, -0.461, 1.791, 0.476, 1.791);
        line(red, 0.083, -0.314, 1.255, 0.304, 1.255);
    });

    let last = [24.317, 2.717];

    for (let j = 1; j <= 16; j++) {
        const next = [25.205 + 0.588 * Math.sin(j * 0.434 - 1.42), 2.71 + j * 0.302];
        rails(...last, ...next, 0.46, 0.206);
        last = next;
    }

    rails(0, 7.429, 23.387, 7.429, 0.278, 0.268);
    rails(24.227, 7.578, 37.837, 7.578, 0.267, 0.218);
    at(29.458, 6.817, 0.851, signal);
    at(31.311, 7.424, 0.664, () => train(denim));
    at(32.614, 7.425, 0.662, () => wagons(4));
    sun(36.011, 2.836, 1.282);

    // the second train rises onto a bridge between the two rows of low windows
    for (let i = 0; i < 5; i++) {
        const op = 37.344 + i * 1.013;

        line(
            '#698d9a',
            0.109,
            op,
            6.823 - i * 0.492,
            op + 0.879,
            5.059 - i * 0.486,
            op + 1.084,
            6.336 - i * 0.476,
        );
    }

    rails(37.608, 6.927, 42.496, 4.303, 0.383, 0.276);
    rails(42.504, 4.296, 65.156, 4.296, 0.365, 0.255);
    at(43.124, 4.134, 0.779, () => train('#dc4033'));
    at(44.438, 4.115, 0.789, () => wagons(6));

    at(55.547, 4.071, 0.887, () => {
        shape('#d64c34', 'M0 0 L-.133 -1.196 L1.428 -1.917 L3.756 -1.239 L3.655 0Z', navy);
        rect(denim, -0.085, -0.802, 3.8, 0.602);

        for (let i = 0; i < 5; i++) {
            rect(cream, 0.241 + i * 0.673, -0.612, 0.335, 0.329);
        }

        for (const x of [0.46, 3.227]) {
            oval(navy, x, 0.003, 0.218);
        }
    });

    for (let j = 0; j < 6; j++) {
        const x = 38.341 + j * 4.299;

        at(x, 6.143, 0.661, () => {
            for (let i = 0; i < 3; i++) {
                oval([red, denim, sea][i], -0.464 + i * 0.512, -0.048 + i * 0.349, 0.342);
            }
        });
    }

    at(52.514, 1.741, 0.854, () => {
        line(denim, 0.16, -1.621, -0.483, 2.712, -0.58, 2.669, 0.114);
        line(denim, 0.174, -0.456, 1.106, -0.442, -1.483, -0.761, -1.53);
        line(navy, 0.064, -1.672, -0.456, -0.37, -1.484, 2.695, -0.557);
        shape('#cdb147', 'M-.95 .711 L-.197 .721 L.196 1.279 L-.67 1.291Z', denim, 0.064);
        line(denim, 0.085, 2.707, -0.477, 2.699, 0.39);
        oval(denim, 2.709, 0.445, 0.152);
    });

    rect('#938664', 49.339, 6.201, 3.529, 0.846);

    for (let i = 0; i < 7; i++) {
        oval(
            [red, sea, orange, green][i % 4],
            49.655 + 0.478 * i,
            6.093 - rnd() * 0.329,
            0.316,
            0.291,
        );
    }
};

export const paintFairytaleMural = (c, w, h, rnd) => {
    const {
        at,
        rect,
        line,
        shape,
        oval,
        puff,
        rails,
        sun,
        train,
        wagons,
        carrot,
        castle,
        mountains,
    } = painter(c);

    rect('#84c2c3', 0, 0, w, h);
    sun(6.498, 2.038, 1.139);
    mountains(w, 4.758);

    for (let i = 0; i < 18; i++) {
        puff((i * w) / 17, 0.331 + rnd() * 1.269, 0.23 + rnd() * 0.515);
    }

    rect('#d9b670', 0, 6.2, w, 2);
    castle(1.151, 6.657, 8.459);
    castle(56.508, 6.354, 8.7);
    rails(0, 7.267, 38.85, 7.267, 0.32, 0.28);
    at(12.301, 7.116, 1.663, () => train(denim));
    at(15.618, 7.063, 1.547, () => wagons(5));

    for (let i = 0; i < 7; i++) {
        at(
            28.338 + i * 1.646,
            3.277,
            0.743 + Math.sin(i) * 0.138,
            carrot,
            i % 2,
            Math.sin(i * 12.096) * 0.225,
        );
    }

    at(40.386, 3.241, 1.417, () => {
        for (let j = 0; j < 21; j++) {
            const x = 8.391 - j * 0.37,
                y = 0.645 + Math.cos(j * 0.449) * 0.715;

            const r = 0.186 + j * 0.026;
            shape(mint, `M${x - 0.352} ${y - 0.218}l.25 -1.045 l.625 .91Z`, green, 0.053);
            oval('#3b7956', x, y, r * 1.133, r * 1.161);
            oval(mint, x, y, r, r);
            oval('#44815c', x + 0.051, y - 0.226, 0.082);
        }

        shape(
            '#c5563a',
            'M1.167 .43 Q2.88 -1.841 4.938 -1.574 Q3.446 -.827 3.532 .31 Q2.673 -.154 2.181 1.463Z',
            green,
            0.082,
        );

        shape(
            mint,
            'M1.612 -.551 Q1.446 -2.296 .568 -1.109 Q-.77 -1.965 -.424 -.478 Q-2.154 -.456 -2.103 .336 Q-2.073 1.477 -.632 1.098 Q.286 .943 .459 1.608 L1.674 1.289Z',
            green,
            0.101,
        );

        oval(cream, 0.344, -0.212, 0.327, 0.4);
        oval(navy, 0.223, -0.183, 0.154, 0.213);
        oval(green, -1.636, 0.006, 0.149, 0.112);
        shape(null, 'M-1.938 .71 Q-1.121 1.032 -.423 .366', green, 0.062);
        line(ochre, 0.112, 0.813, -1.27, 1.063, -1.872);
        oval(orange, 1.081, -1.952, 0.217);
    });

    rails(38.85, 7.267, 48.115, 6.199, 0.32, 0.28);
    rails(48.115, 6.199, w, 7.635, 0.32, 0.28);

    for (let i = 0; i < 3; i++) {
        at(55.478 + i * 1.968, 4.135, 0.738, carrot, false, 0.202 * i - 0.388);
    }
};
