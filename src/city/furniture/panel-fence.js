const {PI} = Math;
const concrete = 0xc4_c1_b6;
const ash = 0x8c_8a_80;
const sides = [-1, 1];

// локальная ось x следует изгибу ограды
export const buildFenceSections = (builder, points, span, render) => {
    for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1],
            [u, v] = points[i];

        const len = Math.hypot(u - x, v - z);
        const count = Math.ceil(len / span);

        for (let j = 0; j < count; j++) {
            const t = (j + 0.5) / count;

            const a = x + t * (u - x),
                b = z + t * (v - z);

            builder.pose(a, builder.ground(a, b), b, Math.atan2(v - z, u - x), () =>
                render(builder, len / count, j),
            );
        }
    }
};

const slab = (builder, width, index) => {
    const {box, pose, concrete: cement, level} = builder;
    const finish = index % 2 ? 0xb7_b6_ac : concrete;
    box(cement, finish, 0, 1.022, 0, width + 0.042, 2.218, 0.146);
    box(cement, ash, 0, 0.172, 0.028, width, 0.249, 0.23);
    box(cement, 0x9f_9c_91, 0, 2.109, 0.011, width + 0.031, 0.111, 0.24);

    for (const s of sides) {
        box(cement, concrete, s * (width * 0.5 - 0.053), 1.044, 0, 0.117, 2.209, 0.226);
    }

    level(162);
    const count = Math.round(width / 0.497);
    const step = (width - 0.217) / count;

    // ряды рельефных ромбов отлиты на дорожной стороне плит
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < count; j++) {
            const mid = step * (j + 0.5 - count * 0.5);

            pose(
                mid,
                0.638 + i * 0.522,
                0.134,
                0,
                () =>
                    builder.drum(cement, finish, 0, 0, 0, step * 0.677, 0.139, 0.043, 4, PI * 0.25),
                1,
                PI * 0.5,
            );
        }
    }

    level();
};

export const buildPanelFence = (builder, points) =>
    buildFenceSections(builder, points, 4.059, slab);
