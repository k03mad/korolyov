const sides = [-1, 1];
const concrete = 0x9b_9a_91;
const iron = 0x46_43_3e;
const black = 0x31_2f_2d;

export const buildGarageDoors = (builder, w, h, tint, index, hasPlate = index % 4 === 0) => {
    const {box, metal, level} = builder;
    box(metal, black, 0, h * 0.5, 0.062, w + 0.142, h + 0.074, 0.107);

    for (const s of sides) {
        box(metal, tint, w * 0.249 * s, h * 0.5, 0.115, w * 0.491, h, 0.048);
    }

    level(146);
    const latch = index % 3 === 0 ? 0.73 : 0.085;
    box(metal, iron, latch, 1.013, 0.152, 0.229, 0.147, 0.061);

    if (index % 3 === 0) {
        for (const x of [0.157, w * 0.5 - 0.236]) {
            box(metal, black, x, 0.958, 0.146, 0.023, 1.784, 0.026);
        }

        box(metal, black, w * 0.251 - 0.047, 1.854, 0.146, w * 0.5 - 0.375, 0.028, 0.027);
        box(metal, black, w * 0.251 - 0.047, 0.097, 0.146, w * 0.5 - 0.375, 0.028, 0.027);
    }

    for (const s of sides) {
        for (const y of [0.277, h - 0.307]) {
            box(metal, iron, w * 0.493 * s, y, 0.159, 0.068, 0.211, 0.075);
        }
    }

    if (hasPlate) {
        box(metal, concrete, 0.059, h + 0.159, 0.146, 0.412, 0.153, 0.102);
        box(metal, 0xf6_f0_d7, 0.059, h + 0.145, 0.211, 0.357, 0.101, 0.038);
    }

    level();
};
