const {PI} = Math;
const indigo = ['#18265b', '#263969', '#5984aa'];
const fire = ['#c7643a', '#ea8844', '#fdd79c'];
const leaf = ['#2a6036', '#678e2b', '#bfcc87'];
const iris = ['#483b79', '#786899', '#d1b3c9'];

const paintTriangles = (ctx, w, h, side) => {
    const tone = ctx.createLinearGradient(0, 0, w, h);
    tone.addColorStop(0, '#1b5284');
    tone.addColorStop(1, '#234475');
    ctx.fillStyle = tone;
    ctx.fillRect(0, 0, w, h);

    const triangle = (x, y, r, a, colors) => {
        ctx.save();
        ctx.translate(x * w, y * h);
        ctx.rotate(a);

        for (let i = 0; i < 3; i++) {
            const l = r * h * (1 - i * 0.279);
            ctx.beginPath();
            ctx.moveTo(-l * 0.914, -l * 0.686);
            ctx.quadraticCurveTo(-l * 0.818, -l * 1.092, l * 0.792, -l * 0.115);
            ctx.quadraticCurveTo(1.37 * l, 0.314 * l, -0.612 * l, 0.924 * l);
            ctx.quadraticCurveTo(-l * 1.108, l * 1.163, -l * 0.914, -l * 0.686);
            ctx.fillStyle = colors[i];
            ctx.fill();
            ctx.rotate(0.152);
        }

        ctx.restore();
    };

    const scheme = [
        [
            [0.11, 0.215, 0.263, 0.077, iris],
            [0.316, 0.863, 0.502, -0.17, fire],
            [0.694, 0.66, 0.341, 0.293, leaf],
            [0.871, 0.43, 0.257, -0.168, fire],
            [0.603, 0.078, 0.164, 0.911, indigo],
        ],
        [
            [0.134, 0.199, 0.269, 0.171, indigo],
            [0.458, 0.49, 0.389, -0.619, leaf],
            [0.863, 0.066, 0.235, -0.339, leaf],
            [0.511, 0.973, 0.344, 0.779, iris],
            [0.904, 0.884, 0.327, 0.258, indigo],
        ],
        [
            [0.09, 0.791, 0.238, -0.323, indigo],
            [0.213, 0.232, 0.27, -0.864, fire],
            [0.366, 0.877, 0.231, 0.659, iris],
            [0.466, 0.337, 0.211, 0.56, indigo],
            [0.611, 0.773, 0.289, 0.076, leaf],
            [0.71, 0.077, 0.316, 0.617, iris],
            [0.928, 0.677, 0.332, -0.132, fire],
        ],
    ];

    for (const shape of scheme[side]) {
        triangle(...shape);
    }

    ctx.strokeStyle = '#b5d5e0';
    ctx.fillStyle = '#cee5ee';
    ctx.lineWidth = 2;
    let last;

    for (let i = 0; i < 30; i++) {
        const x = (i * w) / 29;
        const y = h * (0.457 + 0.097 * Math.sin(2.42 * i) + 0.287 * Math.cos(i * 0.788 + side));

        if (last) {
            ctx.beginPath();
            ctx.moveTo(...last);
            ctx.lineTo(x, y);
            ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(x, y, 2 + (i % 4), 0, PI * 2);
        ctx.fill();
        last = [x, y];
    }

    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#0a1f3633';

    for (let y = 0; y < h; y += 8) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);

        for (let x = y % 16 ? 14 : 0; x < w; x += 28) {
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + 8);
        }

        ctx.stroke();
    }
};

export const buildStarSubstation = builder => {
    const {box, metal, matte, graphic, panel, pose} = builder;
    box(matte, 0x2f_57_7b, 0, 1.975, 0, 8.048, 4.997, 10.144);
    box(metal, 0x42_4a_55, 0, 4.534, 0, 8.297, 0.166, 10.388);
    box(matte, 0x42_47_48, 0, 0.036, 0, 8.089, 0.622, 10.179);

    for (const [a, w, d, i] of [
        [PI * 0.5, 10.144, 4.024, 0],
        [PI, 8.048, 5.072, 1],
        [-PI * 0.5, 10.144, 4.024, 2],
    ]) {
        const image = graphic(`kalinina-9-sky-${i}`, Math.round(w * 89), 362, (ctx, u, v) =>
            paintTriangles(ctx, u, v, i),
        );

        pose(0, 0, 0, a, () => {
            panel(image, 0xff_ff_ff, 0, 2.411, d + 0.014, w, 4.114);
            builder.level(168);

            const vent = (x, y) => {
                box(metal, 0x20_29_35, x, y, d + 0.046, 2.184, 0.736, 0.054);

                for (let k = 0; k < 8; k++) {
                    box(
                        metal,
                        0x48_52_61,
                        x,
                        y + 0.31 - k * 0.086,
                        d + 0.081,
                        2.164,
                        0.036,
                        0.087,
                        0,
                        0.183,
                    );
                }
            };

            if (i === 1) {
                vent(-2.282, 3.126);
                vent(2.282, 3.126);
            } else if (i === 2) {
                vent(2.192, 0.796);
            }

            builder.level();
        });
    }
};
