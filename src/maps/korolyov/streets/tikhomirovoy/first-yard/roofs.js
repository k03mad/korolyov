import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';

export const buildRoof = (builder, b, layout) => {
    const {w, l, height} = b;
    const {box, metal, matte, level, brick} = builder;
    const {isCorner, offset, entries} = layout;
    buildHippedRoof(builder, w, l, height, {hip: 5.82, lift: 0.736, tint: 0x50_51_52, flues: 0});

    for (const i of entries) {
        for (const s of [-1, 1]) {
            const x = offset(i) + s * 1.918;
            const z = s * 1.371;
            const y = height + (s === 1 ? 1.426 : 1.591);

            box(
                brick,
                isCorner ? 0x94_7a_66 : 0x45_b4_ba,
                x,
                (height + y) * 0.5,
                z,
                0.634,
                y - height,
                0.815,
            );

            box(matte, 0x37_38_39, x, y + 0.086, z, 0.59, 0.19, 0.678);
            box(metal, 0x49_49_45, x, y + 0.203, z, 0.804, 0.062, 1.016);
        }
    }

    level(285);

    for (const s of [-1, 1]) {
        box(metal, 0x5a_56_50, 0, height + 0.179, s * (l * 0.5 + 0.445), w + 0.952, 0.031, 0.034);
        box(metal, 0x5a_56_50, s * (w * 0.5 + 0.383), height + 0.179, 0, 0.033, 0.031, l + 1.024);

        for (let i = 0; i < 25; i++) {
            box(
                matte,
                isCorner ? 0x9c_81_5a : 0x67_81_7c,
                offset(i) + 1.373,
                height - 0.317,
                s * (l * 0.5 + 0.139),
                0.132,
                0.218,
                0.36,
            );
        }
    }

    level();
};
