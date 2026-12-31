import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';

const iron = 0x33_2b_26;
const oak = 0x5b_3d_27;
const silver = 0xb7_b5_ae;
const ivory = 0xf0_ed_e2;
const blue = 0x44_9c_bc;
const lettering = 0x38_48_62;

const foil = (builder, x, y, z, w, h, first, second) => {
    const {box, matte, panel, letters} = builder;
    box(matte, 0xe4_e9_ef, x, y, z, w, h, 0.041);
    panel(letters('Ю-МЕДИК'), blue, x, y + h * 0.261, z + 0.03, w * 0.66, h * 0.112);
    panel(letters(first), lettering, x, y + h * 0.045, z + 0.03, w * 0.821, h * 0.094);
    panel(letters(second), lettering, x, y - h * 0.137, z + 0.03, w * 0.747, h * 0.095);

    for (const s of [-1, 1]) {
        builder.orb(
            matte,
            s > 0 ? blue : 0x30_60_98,
            x + s * (w * 0.5 - 0.084),
            y - h * 0.5 + 0.162,
            z + 0.022,
            0.092,
            0.163,
            0.018,
            6,
        );
    }
};

export const buildClinicPorch = builder => {
    const {metal, matte, box, rod, level} = builder;
    box(matte, 0xf5_e9_d3, 0, 2.139, 0.078, 11.548, 2.997, 0.118);

    for (const s of [-1, 1]) {
        const x = s * 3.068;

        buildShopBay(builder, x, 0.194, 1.891, 1.082, 2.074, {
            n: 1,
            id: 6,
            frame: oak,
            transom: 1.591,
        });

        foil(
            builder,
            x,
            1.905,
            0.37,
            1.702,
            1.521,
            s > 0 ? 'УЗИ, ЭКГ' : 'Медицинские анализы',
            s > 0 ? 'Специалисты' : 'Вызов на дом',
        );

        for (const t of [-1, 1]) {
            for (let j = 0; j < 12; j++) {
                const w = 0.18 + 0.15 * ((j + 1) % 3);

                box(
                    matte,
                    j % 2 ? 0xb3_a6_92 : 0xc2_b8_ab,
                    x + t * (0.969 + w * 0.5),
                    0.977 + 0.199 * j,
                    0.199,
                    w,
                    0.185,
                    0.141,
                );
            }
        }

        for (let i = 0; i < 5; i++) {
            box(
                matte,
                i % 2 ? 0xb7_ae_9f : 0xc6_bd_aa,
                x,
                3.257 + i * 0.147,
                0.191,
                2.661 - i * 0.47,
                0.14,
                0.11,
            );
        }

        builder.pose(s * 0.988, 0, 1.119, (-s * Math.PI) / 2, () => {
            buildStoop(builder, 0, 0, 1.667, 0.949, 6, 0.158, 0.256, true);
        });
    }

    box(metal, silver, 0, 0.371, 1.117, 2.012, 1.143, 1.642);

    buildShopBay(builder, 0, 0.224, 1.428, 0.951, 2.737, {
        n: 1,
        id: 11,
        door: 0,
        leaves: 1,
        frame: oak,
        doorFrame: oak,
        transom: 2.324,
    });

    foil(builder, 0, 2.202, 0.486, 1.107, 1.842, 'Медицинский центр', 'Анализы');

    for (const s of [-1, 1]) {
        box(metal, iron, s * 0.921, 2.355, 1.853, 0.077, 2.811, 0.077);
        box(metal, iron, s * 0.921, 3.715, 1.037, 0.087, 0.124, 1.93);
        box(metal, 0x4c_3c_31, s * 0.755, 4.173, 1.093, 1.782, 0.093, 2.147, 0, 0, -s * 0.561);
        rod(metal, iron, [s * 1.455, 3.713, 2.128], [0, 4.604, 2.128], 0.078);
    }

    box(metal, iron, 0, 3.696, 2.017, 2.952, 0.083, 0.083);
    box(metal, iron, 0, 1.911, 1.865, 1.893, 0.067, 0.067);
    buildStoop(builder, 0, 1.897, 1.849, 0.157, 1, 0.157, 0.35);
    box(metal, silver, 0, 0.491, 1.966, 1.855, 0.908, 0.096);
    box(builder.lamp, builder.light(ivory, 1.16), 0, 3.546, 1.102, 0.586, 0.087, 0.273);

    level(153);

    for (const x of [-0.661, -0.21, 0.21, 0.661]) {
        rod(metal, iron, [x, 0.916, 1.86], [x, 1.907, 1.86], 0.032);

        const ring = (y, z, r) =>
            builder.line(
                metal,
                iron,
                Array.from({length: 15}, (_, i) => {
                    const a = (i * Math.PI) / 7;
                    return [x + r * Math.cos(a), y + r * Math.sin(a), z];
                }),
                0.025,
            );

        ring(1.411, 1.869, 0.197);
        ring(3.964, 2.032, 0.135);
    }

    level();
};
