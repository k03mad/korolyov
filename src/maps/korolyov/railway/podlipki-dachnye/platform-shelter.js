// открытая сторона навеса обращена к пути, за скамейками проходит сплошной экран
export const buildPlatformShelter = (builder, strip, span, depth) => {
    const {metal, concrete, matte, lamp, light, level} = builder;
    const tin = 0x97_99_97;
    const zinc = 0xc5_c7_c5;
    const sill = 0x76_76_73;
    const steel = 0x42_49_49;
    const rear = depth + 1.972;
    const width = span + 0.026;
    strip(concrete, 0x9e_8e_83, 0, -0.194, depth + 0.979, width, 0.373, 2.013);
    strip(concrete, sill, 0, -0.771, rear - 0.302, width, 1.143, 0.203);
    strip(matte, zinc, 0, 1.438, rear, width, 2.958, 0.209);
    strip(matte, sill, 0, 0.198, rear, width, 0.431, 0.264);
    strip(metal, 0xa6_2d_32, 0, 0.473, rear, width, 0.084, 0.259);
    strip(metal, tin, 0, 3.045, 1.05, width, 0.189, 6.089);
    strip(metal, steel, 0, 2.903, -1.823, width, 0.156, 0.14);
    strip(metal, zinc, 0, 3.039, -1.98, width, 0.298, 0.093);
    strip(metal, tin, 0, 2.982, 4.05, width, 0.25, 0.121);
    const x = -span * 0.5 + 0.117;
    strip(metal, tin, x, 1.455, 1.139, 0.201, 2.932, 0.189);
    strip(metal, zinc, x, 2.85, 1.046, 0.197, 0.209, 6.073);
    strip(metal, steel, x, 1.422, rear - 0.11, 0.103, 2.871, 0.109);
    strip(lamp, light(0xff_f4_e4, 0.63), 0, 2.93, 0.617, 1.673, 0.063, 0.193);
    level(175);

    for (let i = 0; i < 6; i++) {
        const u = ((i - 2.5) * span) / 6;
        strip(metal, tin, u, 1.633, rear - 0.108, 0.023, 2.127, 0.022);
        strip(metal, tin, u, 2.926, 1.1, 0.081, 0.082, 5.799);
    }

    for (const dir of [-1, 1]) {
        const u = dir * 1.381;

        for (const v of [-1, 1]) {
            strip(metal, steel, u + v * 0.834, 0.237, 3.173, 0.08, 0.474, 0.51);
        }

        for (let j = 0; j < 4; j++) {
            strip(matte, 0x52_47_40, u, 0.464, 2.964 + j * 0.139, 2.259, 0.074, 0.115);
            strip(matte, 0x52_47_40, u, 0.631 + j * 0.105, 3.415, 2.259, 0.089, 0.079);
        }
    }

    level(329);
};
