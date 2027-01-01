const black = '#26242c';
const red = '#a72c2f';
const paper = '#e5e3df';
const ochre = '#b37748';

const paintWall = (ctx, w, h, side) => {
    const arch = (x, y, rx, ry, shade) => {
        ctx.fillStyle = shade;
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, 0, Math.PI, 2 * Math.PI);
        ctx.lineTo(x + rx, h);
        ctx.lineTo(x - rx, h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    };

    const oval = (x, y, rx, ry, shade) => {
        ctx.fillStyle = shade;
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
    };

    const field = (x, y, u, v, shade) => {
        ctx.fillStyle = shade;
        ctx.fillRect(x, y, u - x, v - y);
        ctx.strokeRect(x, y, u - x, v - y);
    };

    const tree = (x, y, rx, ry) => {
        field(x - 0.576, y, x + 0.576, h, black);
        const gradient = ctx.createRadialGradient(x - 3, y - ry * 0.49, 0, x, y, ry);
        gradient.addColorStop(0, '#889a1b');
        gradient.addColorStop(1, '#324416');
        oval(x, y, rx, ry, gradient);
    };

    const window = (x, y, a, b) => {
        const shade = ctx.createLinearGradient(x, y - b, x, y + b);
        shade.addColorStop(0, '#20264f');
        shade.addColorStop(0.65, '#4872b2');
        shade.addColorStop(1, '#9b93b7');
        oval(x, y, a, b, shade);
        ctx.beginPath();
        ctx.moveTo(x - a, y);
        ctx.lineTo(x + a, y);
        ctx.moveTo(x, y - b);
        ctx.lineTo(x, y + b);
        ctx.stroke();
    };

    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = black;
    ctx.lineWidth = 2.273;
    const m = w / 8;

    if (side === 'east') {
        field(0, 174, m * 2, 341, black);
        arch(m * 0.418, 319, m * 1.52, 139, paper);
        tree(m * 1.221, 249, 12, 33);
        field(m * 2, 69, m * 4, 174, red);
        field(m * 4, 174, m * 5, h, black);
        field(m * 5, 113, m * 7.58, 174, black);
        field(m * 6.561, 16, m * 7.799, 113, red);
        arch(m * 3.569, 334, 22, 101, ochre);
        arch(m * 5.976, 334, 26, 116, ochre);
        tree(m * 6.518, 226, 11, 58);
        tree(m * 7.013, 242, 14, 25);
        arch(m * 7.611, 238, 24, 49, black);
        window(m * 7.611, 268, 16, 68);
        window(m * 2.554, 223, 21, 26);
        window(m * 3.691, 117, 15, 32);
        window(m * 4.449, 210, 17, 17);
        window(m * 5.294, 59, 23, 23);
        ctx.beginPath();
        ctx.moveTo(m * 1.47, 0);
        ctx.quadraticCurveTo(m * 2, 22, m * 2, 69);
        ctx.moveTo(4 * m, 0);
        ctx.lineTo(4 * m, 65);
        ctx.quadraticCurveTo(5 * m, 83, 5 * m, 143);
        ctx.lineTo(5 * m, h);
        ctx.stroke();
    } else if (side === 'west') {
        field(0, 162, m * 8, 316, paper);
        field(m * 0.411, 32, m * 1.841, 105, red);
        field(m * 2.345, 161, m * 2.91, h, black);
        field(m * 3.117, 77, m * 5.879, 166, red);
        field(m * 5.879, 171, 8 * m, 194, black);
        field(m * 5.881, 231, 6.45 * m, h, black);
        window(m * 0.429, 176, 19, 24);
        window(m * 2.612, 251, 18, 58);
        window(m * 5.258, 124, 19, 19);
        window(m * 6.383, 117, 14, 23);
        arch(m * 5.138, 336, 19, 112, ochre);
        tree(m * 1.691, 225, 12, 43);
        tree(m * 6.841, 264, 16, 18);
    } else {
        const north = side === 'north';
        const k = north ? 2.617 : 0.934;
        field(0, 145, m * 8, h, paper);
        field(m * k, 57, m * (k + 1.287), 145, red);
        field(m * (k - 0.634), 145, m * k, h, black);
        field(m * (k + 1.287), 145, m * (k + 2.812), h, black);
        field(m * 5.35, 119, 8 * m, 146, black);
        arch(m * (k + 1.349), 246, 77, 79, paper);
        arch(m * (k + 1.889), 249, 18, 47, ochre);
        window(m * (k + 0.646), 98, 19, 19);
        window(m * (k + 1.89), 275, 15, 69);
        tree(m * (k + 0.596), 238, 16, 24);

        if (north) {
            arch(w - 11, 334, 22, 107, ochre);
        } else {
            tree(6.593 * m, 223, 10, 63);
            window(7.424 * m, 51, 13, 22);
            window(7.339 * m, 208, 15, 27);
        }
    }

    const grass = ctx.createLinearGradient(0, h - 29, 0, h);
    grass.addColorStop(0, '#93a437');
    grass.addColorStop(1, '#355525');
    ctx.fillStyle = grass;
    ctx.fillRect(0, h - 27, w, 27);

    // в рисунке просматриваются швы кирпича
    ctx.strokeStyle = 'rgba(36,36,39,0.24)';
    ctx.lineWidth = 0.884;
    ctx.beginPath();

    for (let i = 0; i < 57; i++) {
        const y = i * 6.5;
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);

        for (let x = (i % 2) * 10; x < w; x += 20) {
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + 6.5);
        }
    }

    ctx.stroke();
};

const buildDoors = (builder, x, width, north) => {
    const {box, metal, panel, matte} = builder;
    box(metal, 0x3e_42_47, x, 1.832, 0.043, width + 0.078, 3.126, 0.088);

    for (const s of [-1, 1]) {
        const mid = x + width * 0.25 * s;
        box(metal, 0x6a_73_80, mid, 1.822, 0.097, width * 0.5 - 0.017, 3.061, 0.059);

        box(
            metal,
            0x25_44_6a,
            mid,
            2.434 + s * 0.066,
            0.139,
            north ? 0.469 : 0.189,
            north ? 0.152 : 0.732,
            0.033,
        );

        box(metal, 0x61_53_4d, x + s * 0.09, 1.598, 0.148, 0.079, 0.11, 0.073);

        if (north) {
            box(metal, 0x78_65_54, x + s * 0.65, 0.222, 0.543, 0.073, 0.071, 1.063, 0, 0.207);
        }
    }

    const sign = builder.graphic('kalinina-yard-danger', 96, 88, ctx => {
        ctx.fillStyle = '#636d7b';
        ctx.fillRect(0, 0, 96, 88);
        ctx.fillStyle = '#e2b039';
        ctx.strokeStyle = '#282727';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(48, 6);
        ctx.lineTo(91, 82);
        ctx.lineTo(5, 82);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(52, 29);
        ctx.lineTo(41, 49);
        ctx.lineTo(54, 48);
        ctx.lineTo(44, 69);
        ctx.stroke();
    });

    panel(sign, 0xff_ff_ff, x - 0.328, 1.823, 0.139, 0.319, 0.289);
    box(matte, 0x83_35_33, x + 0.437, 0.668, 0.147, 0.671, 0.432, 0.066);

    for (let i = 0; i < 8; i++) {
        box(metal, 0x39_46_53, x + 0.437, 0.52 + i * 0.041, 0.187, 0.567, 0.035, 0.036, 0, 0.239);
    }
};

export const buildPaintedStation = builder => {
    const {box, metal, matte, pose, panel, graphic} = builder;
    box(matte, 0xb7_b4_ac, 0, 1.822, 0, 8.064, 4.981, 10.126);

    for (const [side, a, w, d] of [
        ['north', Math.PI, 8.064, 5.063],
        ['west', Math.PI * 0.5, 10.126, 4.032],
        ['south', 0, 8.064, 5.063],
        ['east', -Math.PI * 0.5, 10.126, 4.032],
    ]) {
        const art = graphic(`kalinina-station-${side}`, Math.round(w * 80), 356, (ctx, u, v) =>
            paintWall(ctx, u, v, side),
        );

        pose(0, 0, 0, a, () => {
            panel(art, 0xff_ff_ff, 0, 2.096, d + 0.011, w, 4.477);

            pose(0, 0, d, 0, () => {
                if (side === 'north') {
                    buildDoors(builder, -2.628, 2.134, true);
                    buildDoors(builder, 2.453, 2.158, true);
                } else if (side === 'west') {
                    buildDoors(builder, 0.188, 1.977, false);
                    box(matte, 0x88_53_43, 0.182, 0.061, 0.283, 2.063, 0.148, 0.523);
                    box(matte, 0x96_5f_4c, 0.182, 0.191, 0.173, 2.014, 0.148, 0.319);
                } else if (side === 'south') {
                    buildDoors(builder, 0.137, 1.723, false);
                }
            });
        });
    }

    box(metal, 0x61_68_71, 0, 4.387, 0, 8.324, 0.232, 10.448);
    box(metal, 0x46_50_5a, 0, 4.557, 0, 8.418, 0.122, 10.524);

    for (const s of [-1, 1]) {
        box(metal, 0x66_6b_72, s * 2.087, 4.633, 0, 4.201, 0.098, 10.416, 0, 0, -s * 0.041);
    }
};
