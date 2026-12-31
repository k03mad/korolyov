const ivory = 0xf3_eb_d7;
const pine = 0x37_55_44;
const glass = 0x3e_50_4b;
const zinc = 0x99_9e_9b;

export const buildBoarding = (builder, x, z, w, lo, hi, tone = pine) => {
    const {box, matte, level} = builder;
    box(matte, tone, x, (hi + lo) / 2, z, w, hi - lo, 0.076);
    level(136);
    const n = Math.max(2, Math.round(w / 0.152));

    for (let i = 1; i < n; i++) {
        box(
            matte,
            0x26_3e_34,
            x + w * (i / n - 0.5),
            (hi + lo) / 2,
            z + 0.039,
            0.009,
            hi - lo,
            0.013,
        );
    }

    level();
};

// the arch spans the full width of the transom
export const buildRoundLight = (builder, x, y, z, r, h, trim = 0.082, spokes = 0) => {
    const {box, skin, matte, rod} = builder;
    const steps = 20;

    const arc = (width, rise, offset) =>
        Array.from({length: steps + 1}, (_, i) => {
            const a = Math.PI * (i / steps - 0.5);
            return [x + width * Math.sin(a), y + rise * Math.cos(a), z + offset];
        });

    const pane = arc(r, h, 0.025);
    skin(builder.glass, glass, [pane.map(([u, , v]) => [u, y, v]), pane]);
    skin(matte, ivory, [arc(r - 0.015, h - 0.013, 0.058), arc(r + trim, h + trim, 0.059)]);

    skin(
        matte,
        0xca_c0_a9,
        [arc(r + trim, h + trim, -0.032), arc(r + trim, h + trim, 0.059)],
        true,
    );

    box(matte, ivory, x, y, z + 0.042, 2 * r + 2 * trim, 0.065, 0.066);

    for (let i = 0; i < spokes; i++) {
        const a = Math.PI * ((i + 1) / (spokes + 1) - 0.5);

        rod(
            matte,
            ivory,
            [x, y, z + 0.052],
            [x + r * Math.sin(a), y + h * Math.cos(a), z + 0.052],
            0.025,
        );
    }
};

export const buildArchedCasement = (builder, x, z, width = 0.881, base = 1.255, top = 2.657) => {
    const {box, matte, level} = builder;
    const r = width * 0.5;
    const y = (base + top) / 2;
    box(builder.glass, glass, x, y, z, width, top - base, 0.075);
    buildRoundLight(builder, x, top, z, r, 0.927 * r, 0.095, 1);

    for (const side of [-1, 1]) {
        box(matte, ivory, x + side * (r + 0.041), y, z + 0.041, 0.11, top - base + 0.012, 0.129);
        box(matte, ivory, x + side * (r - 0.031), y, z + 0.061, 0.039, top - base, 0.057);
    }

    box(matte, ivory, x, y, z + 0.061, 0.062, top - base, 0.081);
    box(matte, ivory, x, base, z + 0.051, width + 0.217, 0.085, 0.172);
    box(matte, ivory, x, base - 0.068, z + 0.111, width + 0.271, 0.061, 0.159);
    box(matte, ivory, x, top - 0.288, z + 0.071, width, 0.044, 0.047);
    level(87);

    for (const s of [-1, 1]) {
        const mid = x + 0.246 * width * s;

        for (let i = 0; i < 3; i++) {
            const by = base + 0.016 + (i * (top - base - 0.317)) / 3;
            const rise = (top - base - 0.317) / 6;

            builder.line(
                builder.metal,
                0x35_39_34,
                [
                    [mid, by, z + 0.059],
                    [mid - 0.105, by + rise, z + 0.059],
                    [mid, by + 2 * rise, z + 0.059],
                    [mid + 0.105, by + rise, z + 0.059],
                    [mid, by, z + 0.059],
                ],
                0.012,
            );
        }
    }

    level();
};

export const buildVerandaPanes = (builder, x, z, w, bottom, top, n, divisions = 2) => {
    const {box, matte} = builder;
    const h = top - bottom;
    box(builder.glass, 0x45_54_4c, x, bottom + h * 0.5, z, w, h, 0.062);

    for (let j = 0; j <= n; j++) {
        box(matte, ivory, x + w * (j / n - 0.5), bottom + h * 0.5, z + 0.046, 0.046, h, 0.081);
    }

    for (let j = 0; j <= divisions; j++) {
        const end = j === 0 || j === divisions;

        box(
            matte,
            ivory,
            x,
            bottom + (h * j) / divisions,
            z + 0.051,
            w + 0.049,
            end ? 0.065 : 0.034,
            end ? 0.079 : 0.041,
        );
    }
};

export const buildMuseumGutter = (builder, x, z, top, reach = 0.369) => {
    const {drum, rod, metal} = builder;
    const y = top - 0.554;
    drum(metal, zinc, x, (y + 0.291) * 0.5, z, 0.057, y - 0.287, 0.057, 9);
    rod(metal, zinc, [x, y, z], [x, top - 0.232, z + reach], 0.111);
    drum(metal, zinc, x, top - 0.173, z + reach, 0.058, 0.167, 0.062);
    drum(metal, zinc, x, top - 0.064, z + reach, 0.079, 0.146, 0.14);
    rod(metal, zinc, [x, 0.309, z], [x, 0.147, z + 0.243], 0.112);

    for (const h of [0.368, y - 0.079, 1.421]) {
        drum(metal, 0x6a_70_6a, x, h, z, 0.066, 0.052);
    }
};
