const raw = 0xbc_b8_af;
const form = 0xb5_5d_2c;
const silver = 0x9c_a5_a5;
const iron = 0x44_48_4a;
const hazard = 0xdb_69_2e;
const deck = 0x91_8b_82;
const edge = 0xd6_cf_c4;
const half = Math.PI * 0.5;

// reinforced concrete frame with open perimeter bays and unfinished upper storeys
export const buildConcreteFrame = (
    builder,
    w,
    d,
    n,
    {
        h = 2.996,
        base = 0.146,
        screen = form,
        garage = false,
        trim = 0x52_74_8a,
        top = false,
        works = 1,
        exposed = true,
        start = 0,
    } = {},
) => {
    const {box, metal, matte, concrete, level, pose} = builder;
    const mx = w * 0.5;
    const mz = d * 0.5;
    const dy = base + n * h;

    const colW = garage ? 0.517 : 0.463,
        depth = 0.225;

    const bays = Math.max(2, Math.round((w - 1.446) / (garage ? 7.34 : 5.4)));
    const strips = Math.max(2, Math.round((d - 1.126) / (garage ? 7.93 : 5.61)));

    const spanX = (w - 1.543) / bays,
        spanZ = (d - 1.387) / strips;

    const pierX = i => spanX * (i - bays * 0.5),
        pierZ = i => spanZ * (i - strips * 0.5);

    if (!start) {
        box(concrete, deck, 0, base - 1.227, 0, w + 0.206, 2.447, d + 0.188);
    }

    const coreCount = Math.max(1, Math.floor(w / (garage ? 41.76 : 28.114)));
    const low = base + start * h;

    for (let i = 0; i < coreCount; i++) {
        const u = ((i + 0.5) / coreCount - 0.5) * w;
        let x;

        if (garage) {
            x = i === 0 ? -mx + 4.622 : mx - 4.622;
        } else {
            x = u;
        }

        const l = garage ? 3.443 : Math.min(d * 0.387, 6.724);
        box(concrete, 0xa6_9f_94, x, (low + dy) * 0.5, 0, garage ? 5.671 : 6.322, dy - low, l);

        if (exposed) {
            box(concrete, raw, x, dy + 0.702, -l * 0.417, 4.914, 1.421, 0.36);
            box(concrete, deck, x - 1.988, dy + 0.75, 0, 0.38, 1.513, l * 0.81);
            box(builder.corrugated, trim, x, dy + 1.663, -l * 0.46, 5.384, 0.561, 0.124);
        }
    }

    for (let k = start; k < n; k++) {
        const y = base + k * h;
        const completed = k < n - 1 || !top;

        const width = completed ? w : w * 0.637,
            x = (width - w) * 0.5;

        box(concrete, deck, x, y + h - depth * 0.5, 0, width, depth, d);
        level(682);

        for (const e of [-1, 1]) {
            box(matte, edge, x, y + h - 0.128, mz * e, width, 0.249, 0.14);
            box(matte, edge, x + width * 0.5 * e, y + h - 0.128, 0, 0.148, 0.249, d);
        }

        level();
    }

    for (let i = 0; i <= bays; i++) {
        for (let j = 0; j <= strips; j++) {
            const x = pierX(i),
                z = pierZ(j);

            const v =
                top && x > mx * 0.273
                    ? h * (0.349 + 0.208 * Math.sin(j + 2 * i)) + h * (n - start - 1)
                    : dy - low;

            const hidden = i > 0 && i < bays && j > 0 && j < strips;

            if (hidden) {
                level(442);
            }

            if (!hidden || !garage || i % 2 === 0) {
                box(concrete, hidden ? 0x75_6e_66 : raw, x, low + v * 0.5, z, colW, v, colW);
            }

            level();
        }
    }

    if (garage) {
        for (let i = start; i < n; i++) {
            const side = i % 2 ? 1 : -1;
            const length = Math.min(w * 0.61, 26.8);

            box(
                concrete,
                0x84_80_78,
                0,
                base + (i + 0.5) * h,
                side * d * 0.171,
                length,
                0.311,
                4.727,
                0,
                0,
                Math.asin(h / length) * side,
            );
        }
    }

    const face = (width, side) => {
        const nx = Math.round(width / 2.144);
        let cut;

        if (top && side < 2) {
            cut = side === 0 ? 0.637 : 0;
        } else {
            cut = 1;
        }

        if (cut === 0) {
            return;
        }

        const center = side === 0 ? (cut - 1) * width * 0.5 : 0;
        const len = width * cut;
        const u0 = center - len * 0.5;
        const u1 = center + len * 0.5;

        const edgeBand = (v, height, tint) => {
            box(matte, tint, center, v, height, len + 0.088, 0.092, 0.097);
            box(metal, iron, center, v - 0.608, height, len + 0.065, 0.041, 0.067);
        };

        edgeBand(dy + 1.114, 0.114, hazard);

        if (n > 2 && works) {
            edgeBand(dy + 1.093 - h, 0.167, trim);
        }

        level(469);
        const count = Math.ceil(nx * cut);

        for (let i = 0; i <= count; i++) {
            const x = u0 + (len * i) / count;
            box(metal, silver, x, dy + 0.547, 0.106, 0.066, 1.242, 0.077);

            if (n > 2 && works) {
                box(matte, iron, x, dy + 0.528 - h, 0.152, 0.055, 1.239, 0.057);
            }
        }

        if (!works) {
            level();
            return;
        }

        const m = Math.max(1, Math.round(len / 11));

        for (let j = 0; j < m; j++) {
            const x = u0 + ((j + 0.5) * len) / m;
            const t = side * 16 + j;

            const r = Math.min(5.576, len / m - 0.13),
                y = dy - (t % 5 === 1 ? h : 0);

            if (t % 3 !== 1) {
                box(
                    builder.corrugated,
                    t % 7 === 1 ? hazard : trim,
                    x,
                    y + 0.423,
                    0.196,
                    r,
                    0.847,
                    0.057,
                );

                box(matte, raw, x, y + 0.042, 0.169, r + 0.045, 0.106, 0.137);
            }

            if (t % 4 === 0) {
                box(matte, deck, x, dy - 0.659, 0.741, r, 0.117, 1.591);
                box(builder.corrugated, trim, x, dy - 0.232, 1.566, r, 0.869, 0.049);

                for (const e of [-1, 1]) {
                    const u = x + e * r * 0.419;
                    builder.rod(metal, iron, [u, dy - 1.728, 0.035], [u, dy - 0.664, 1.377], 0.098);
                    box(matte, silver, u, dy - 0.172, 1.522, 0.083, 1.311, 0.088);
                }
            }

            if (t % 4 === 2 || t % 6 === 0) {
                box(matte, screen, x, dy + 0.937, -0.622, r * 0.813, 1.915, 0.135);
                box(matte, screen, x, dy + 0.937, -1.114, r * 0.813, 1.915, 0.107);

                for (let i = -2; i <= 2; i++) {
                    box(
                        metal,
                        0xb7_a5_8d,
                        x + i * r * 0.186,
                        dy + 0.966,
                        -0.516,
                        0.115,
                        1.986,
                        0.109,
                    );
                }
            }
        }

        if (exposed) {
            const num = Math.floor(len / 3.088);

            for (let i = 0; i < num; i++) {
                const x = u0 + 1.374 + ((len - 2.748) * (i + 0.5)) / num;
                const rise = 1.451 + 0.331 * Math.sin(i + side);

                for (const offset of [-0.126, 0.133]) {
                    box(matte, 0x64_51_41, x + offset, dy + rise * 0.5, -0.344, 0.036, rise, 0.036);
                }
            }
        }

        if (works > 1) {
            const x = u1 - 2.017;

            for (const u of [-0.526, 0.533]) {
                box(matte, hazard, x + u, dy * 0.5 + 1.071, 0.782, 0.141, dy + 2.331, 0.147);
            }

            box(builder.corrugated, screen, x, dy * 0.666, 1.161, 2.252, 2.431, 1.731);
            box(metal, iron, x, dy * 0.666 + 1.302, 1.161, 2.342, 0.16, 1.841);
        }

        level();
    };

    if (!exposed) {
        return;
    }

    pose(0, 0, mz, 0, () => face(w, 0));
    pose(mx, 0, 0, -half, () => face(d, 1));

    if (top) {
        pose(-(w * 0.363) * 0.5, 0, -mz, 2 * half, () => face(w * 0.637, 2));
    } else {
        pose(0, 0, -mz, 2 * half, () => face(w, 2));
    }

    pose(-mx, 0, 0, half, () => face(d, 3));
};
