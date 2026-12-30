import {buildCrossingRoof} from '../../../../city/infrastructure/covered-crossing.js';

const STEEL = 0x6a_6c_6b;
const CONCRETE = 0xba_b6_aa;
const COVER = 0xce_cf_c6;
const HALF_SPAN = 26.4;
const DECK = 6.46;
const STAIRS = 23.61;

export const prepareNpoItBridge = (cityData, f, block, pave) => {
    // в исходных дорожках переход над проезжей частью проецируется на асфальт
    cityData.footbridges.set(367, null);

    for (const s of [-1, 1]) {
        const z = HALF_SPAN * s;
        block(f, 0, z, 2.39, 3.54, DECK);
        block(f, -6.61, z, 0.66, 2.43, 4.81);
        block(f, -13.21, z, 0.66, 2.43, 3.04);
        block(f, -20.47, z, 9.17, 3.18, 2.47);
        pave(f, -28.02, z - 2.24, 2.47, z + 2.24);
    }
};

const buildTunnel = (builder, length) => {
    const {box, metal, matte, level} = builder;
    box(matte, CONCRETE, 0, -0.153, 0, length, 0.354, 3.156);
    const n = Math.ceil(length / 1.82);

    for (const s of [-1, 1]) {
        box(metal, STEEL, 0, -0.351, s * 1.167, length, 0.532, 0.318);
        box(matte, COVER, 0, 0.824, s * 1.517, length, 1.617, 0.084);
        box(metal, STEEL, 0, 0.182, s * 1.56, length, 0.121, 0.092);
        box(metal, STEEL, 0, 1.617, s * 1.56, length, 0.083, 0.092);
        level(287);

        for (let i = 0; i <= n; i++) {
            box(metal, STEEL, (i / n - 0.5) * length, 0.901, s * 1.545, 0.052, 1.748, 0.073);
        }

        level();
    }

    buildCrossingRoof(builder, length, 1.617, 1.558, {cover: COVER, trim: STEEL, bays: n});
};

export const buildNpoItBridge = builder => {
    const {box, metal, matte, pose, ground, level} = builder;
    pose(0, DECK, 0, Math.PI / 2, () => buildTunnel(builder, 2 * HALF_SPAN - 3.04));

    for (const s of [-1, 1]) {
        const z = HALF_SPAN * s;
        const y = ground(-25.13, z);
        const rise = DECK - y;
        const length = Math.hypot(STAIRS, rise);
        const pitch = Math.atan2(rise, STAIRS);

        pose(
            -1.52 - STAIRS / 2,
            y + rise / 2,
            z,
            0,
            () => buildTunnel(builder, length),
            1,
            0,
            pitch,
        );

        box(matte, CONCRETE, 0, DECK - 0.31, z, 3.31, 0.63, 3.29);
        box(matte, COVER, 1.528, DECK + 1.433, z, 0.146, 2.98, 3.11);
        box(matte, COVER, 0, DECK + 1.433, z + s * 1.528, 3.11, 2.98, 0.146);
        box(metal, STEEL, 0, DECK + 3.01, z, 3.27, 0.188, 3.27);

        for (const x of [0, -6.61, -13.21, -19.81]) {
            const top = DECK - 0.39 + Math.min(0, x + 1.52) * Math.tan(pitch);
            const base = ground(x, z) - 0.25;

            for (const side of [-1, 1]) {
                box(
                    matte,
                    CONCRETE,
                    x,
                    (base + top) / 2,
                    z + side * 1.089,
                    x === 0 ? 0.98 : 0.66,
                    top - base,
                    0.68,
                );
            }

            box(matte, CONCRETE, x, top, z, 1.06, 0.59, 3.07);
        }

        level(132);

        for (let i = 0; i < 40; i++) {
            box(
                matte,
                CONCRETE,
                -25.13 + (STAIRS * (i + 0.5)) / 40,
                y + (rise * (i + 0.67)) / 40,
                z,
                STAIRS / 40 + 0.01,
                0.215,
                2.91,
            );
        }

        level();
    }
};
