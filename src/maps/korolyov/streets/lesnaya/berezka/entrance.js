const stone = 0xea_e5_d8;
const iron = 0x49_48_43;

export const buildArchedEntrance = (builder, base) => {
    const {box, metal, plaster, rod} = builder;
    const floor = base + 0.465;
    const y = floor + 2.812;

    for (let i = 0; i < 3; i++) {
        const d = 1.936 - i * 0.315;
        box(builder.concrete, 0xaa_a7_9a, 0, base - 0.102 + i * 0.155, d * 0.5, 4.157, 0.513, d);

        box(
            builder.concrete,
            0xbf_b9_a9,
            0,
            base + 0.14 + i * 0.155,
            d * 0.5,
            4.175,
            0.032,
            d + 0.043,
        );
    }

    box(plaster, stone, 0, floor + 1.447, 0.065, 2.481, 2.961, 0.186);
    box(metal, 0x35_36_39, 0, floor + 1.402, 0.191, 1.375, 2.795, 0.104);
    box(metal, 0x59_5c_5e, 0, floor + 1.065, 0.259, 1.293, 2.132, 0.061);
    box(metal, 0x90_9b_af, 0, floor + 2.437, 0.25, 1.207, 0.486, 0.061);
    box(metal, iron, 0.498, floor + 1.137, 0.314, 0.043, 0.259, 0.095);
    box(metal, iron, 0, y + 0.34, 0.279, 0.401, 0.179, 0.124);
    box(builder.matte, 0xf9_eb_c6, 0, y + 0.314, 0.357, 0.299, 0.142, 0.054);

    const n = 20;

    // три уступа штукатурного портала повторяют дугу козырька
    for (let j = 0; j < 3; j++) {
        const r = 0.847 + j * 0.172;
        const z = 0.171 + j * 0.057;
        const arch = [[-r, floor, z]];

        for (let i = 0; i <= n; i++) {
            const angle = (Math.PI * i) / n;
            arch.push([-r * Math.cos(angle), y + r * Math.sin(angle), z]);
        }

        arch.push([r, floor, z]);
        builder.line(plaster, stone, arch, 0.187, z * 1.854);
    }

    const radius = 1.391;

    for (let i = 0; i < n; i++) {
        const a = ((i + 0.5) * Math.PI) / n;
        const x = -radius * Math.cos(a);
        const h = y + radius * Math.sin(a);
        const roll = Math.PI * 0.5 - a;
        box(metal, 0x66_69_69, x, h, 0.767, 0.236, 0.065, 1.598, 0, 0, roll);
        box(metal, iron, x, h - 0.019, 1.569, 0.242, 0.118, 0.053, 0, 0, roll);
    }

    for (const s of [-1, 1]) {
        const x = s * radius;
        box(metal, iron, x, y - 0.649, 0.083, 0.061, 1.671, 0.109);
        rod(metal, iron, [x, y - 1.228, 0.089], [x, y, 1.382], 0.049);
        rod(metal, iron, [x, y - 0.163, 0.089], [x, y - 0.163, 1.143], 0.052);
        box(plaster, stone, s * 1.463, 2.443, 0.038, 0.595, 2.529, 0.111);
        box(plaster, stone, s * 1.755, 2.649, 0.032, 0.433, 1.673, 0.094);
        builder.level(174);
        const ring = [];

        for (let i = 0; i <= 16; i++) {
            const a = (Math.PI * i) / 8;
            ring.push([x, y - 0.411 + 0.193 * Math.cos(a), 0.429 + 0.193 * Math.sin(a)]);
        }

        builder.line(metal, iron, ring, 0.031, 0.031);
        builder.level();
    }
};
