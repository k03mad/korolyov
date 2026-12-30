import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildRooftopEquipment,
    buildShowcaseBay,
    buildCondensers,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildCladding,
    buildAirConditioner,
    buildCargoDoor,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const cocoa = 0x59_44_3d;
const clay = 0x54_38_2c;
const charcoal = 0x3e_37_32;
const steel = 0x92_96_99;
const silver = 0xb3_b4_b1;
const pale = 0xe6_e1_d9;
const saffron = 0xf5_ab_00;
const post = 0x9d_9f_9e;

const groceries = (builder, x, y, z, w) => {
    const h = w * 0.173;

    const ink = builder.graphic(
        'lenta-super',
        1008,
        177,
        ctx => {
            ctx.font = '900 156px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#22c95e';
            ctx.fillText('супер', 229, 68, 452);
            ctx.beginPath();
            ctx.arc(510, 87, 42, 0, Math.PI * 2);
            ctx.strokeStyle = '#ffae0a';
            ctx.lineWidth = 24;
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(453, 121);
            ctx.quadraticCurveTo(502, 169, 557, 131);
            ctx.quadraticCurveTo(495, 216, 453, 121);
            ctx.fill();
            ctx.fillStyle = '#fbfbf6';
            ctx.fillText('лента', 788, 69, 443);
        },
        true,
    );

    builder.panel(ink, 0xff_ff_ff, x, y - 0.038, z + 0.182, w, h);
};

const latticeCap = (builder, x, z, w, y) => {
    builder.level(208);

    for (let i = 0; i < 3; i++) {
        builder.box(builder.metal, silver, x, y + i * 0.176, z, w, 0.049, 0.048);
    }

    const n = Math.ceil(w / 1.524);

    for (let i = 0; i <= n; i++) {
        builder.box(
            builder.metal,
            silver,
            x + (i / n - 0.5) * w,
            y + 0.177,
            z,
            0.048,
            0.566,
            0.052,
        );
    }

    builder.level();
};

const tallBays = (builder, x, w, z, n, y = 0) => {
    const dx = w / n;
    const {box, metal} = builder;
    buildCladding(builder, x, z - 0.063, w, -0.325, 4.817, 0xa7_a6_a4, 1.973, 1.745);

    for (let j = 0; j < n; j++) {
        const u = x + (j + 0.5 - n * 0.5) * dx;
        const door = j === n - 2 && n >= 4;

        if (door) {
            buildShowcaseBay(
                builder,
                u + 0.042,
                z + 0.117,
                dx * 0.666,
                0.212 + y,
                16,
                2,
                0,
                post,
                3.546,
                2,
            );

            box(metal, 0xba_bc_ba, u, 4.019, z + 0.137, dx * 0.72, 1.088, 0.19);
        } else {
            const k = j === n - 1 || n === 4 ? 0.497 : 0.453;

            buildShopBay(builder, u, z + 0.084, dx * k, 0.282 + y, 4.063, {
                n: 1,
                frame: silver,
                id: j % 2 ? 17 : 16,
                transom: 2.446,
                sill: 0.197,
                tint: 0xd9_e6_ef,
            });
        }

        const a = dx * (door ? 0.148 : 0.218);

        for (const s of [-1, 1]) {
            const line = (j === 1 && s === 1) || (j === n - 1 && s < 0);

            if (line) {
                buildCladding(
                    builder,
                    u + s * (dx - a) * 0.498,
                    z + 0.184,
                    a,
                    -0.213,
                    4.821,
                    cocoa,
                    a + 1,
                    0.49,
                    charcoal,
                );
            } else {
                box(
                    metal,
                    s === 1 ? 0xad_ac_a6 : pale,
                    u + s * (dx - a) * 0.499,
                    2.273,
                    z + 0.087,
                    a,
                    5.092,
                    0.234,
                );
            }
        }
    }

    latticeCap(builder, x, z + 0.061, w, 4.946);
};

const showcaseFront = (builder, x, w, z) => {
    const {box, metal} = builder;
    buildCladding(builder, x, z + 0.341, w, -0.262, 5.942, cocoa, w + 1, 0.331, 0x37_25_22);

    buildShopBay(builder, x, z + 0.416, w - 1.047, 0.232, 4.379, {
        n: 10,
        id: 16,
        door: 4,
        leaves: 2,
        frame: silver,
        depth: 3.413,
        sill: 0.036,
        tint: 0xc2_ca_cc,
        transom: 3.087,
    });

    box(metal, silver, x, 2.689, z + 0.635, w - 1.148, 0.069, 0.094);

    for (const s of [-1, 1]) {
        for (const a of [1.667, 3.877]) {
            const u = x + s * a;
            builder.rod(metal, steel, [u, 4.557, z + 0.53], [u, 3.094, z + 1.642], 0.032, 0.032, 5);
            box(metal, 0x69_74_78, u, 3.128, z + 1.109, 0.086, 0.055, 1.282);
        }
    }

    box(builder.glass, 0xa7_c4_c0, x, 3.154, z + 1.106, w - 0.812, 0.055, 1.386);
    box(metal, steel, x, 3.15, z + 1.803, w - 0.791, 0.083, 0.073);

    for (const a of [-4.012, -2.14, 2.033, 4.149]) {
        let food;

        if (a < 0) {
            food = a < -3 ? 13 : 14;
        } else {
            food = a < 3 ? 12 : 15;
        }

        buildShowcase(builder, food, x + a, 1.476, z + 0.577, 0.898, 1.296);
        box(metal, saffron, x + a, 0.838, z + 0.566, 0.886, 0.166, 0.057);
    }

    groceries(builder, x, 5.274, z + 0.433, 5.914);

    for (const u of [-1.144, 0, 1.144]) {
        box(metal, 0x8e_93_95, x + u, 1.336, z + 0.527, 0.079, 2.166, 0.164);
    }

    buildEntryLights(builder, x, 3.015, z + 1.123, 8.483, 5);
    box(builder.granite, 0xbe_b9_ac, x, 0.051, z + 1.497, w - 0.78, 0.403, 2.945);
    box(metal, 0x45_47_3f, x, 0.271, z + 1.129, 3.171, 0.036, 1.255);
    addAddressPlate(builder, 'Степана Разина', '8', x - w * 0.437, 2.257, z + 0.659);
};

export const buildRazina8Supermarket = (builder, building) => {
    const {box, metal} = builder;

    buildArcadeShell(builder, corners(building, builder.f), 4.821, 0xac_ae_b0, (i, w) => {
        if (i === 5) {
            const wf = 11.477,
                x = -w * 0.5 + wf * 0.5;

            box(builder.matte, clay, x, 5.143, -4.271, wf, 1.587, 8.792);
            box(metal, charcoal, x, 5.947, -4.282, wf + 0.161, 0.079, 8.929);
            showcaseFront(builder, x, wf, 0);
            tallBays(builder, wf * 0.5, w - wf, 0, 6);
            return;
        }

        if (i === 4) {
            const q = 5.991;
            tallBays(builder, q * 0.5, w - q, 0, 3, -0.081);

            buildCladding(
                builder,
                q * 0.5 - w * 0.5,
                0.271,
                q,
                -0.273,
                4.859,
                cocoa,
                q + 1,
                0.337,
                charcoal,
            );

            const x = q * 0.5 - w * 0.5;
            buildShowcaseBay(builder, x, 0.384, 4.925, 0.132, 16, 4, 0, post, 3.447);
            groceries(builder, x, 4.184, 0.357, 4.314);
            return;
        }

        if (i === 6) {
            buildCladding(builder, 0, 0.112, w, -0.352, 4.826, 0xa6_a6_a7, 1.675, 0.748);

            buildCladding(
                builder,
                -w * 0.5 + 4.431,
                0.249,
                8.87,
                -0.244,
                5.966,
                cocoa,
                11,
                0.335,
                charcoal,
            );

            buildShowcaseBay(
                builder,
                -w * 0.5 + 4.246,
                0.337,
                6.677,
                0.311,
                16,
                6,
                -1,
                post,
                4.192,
            );

            buildOfficeLights(builder, 1.373, 0.218, 4, 1.008, 1.246, 2.399);
            buildCargoDoor(builder, 11.347, 0.132, 3.117, 0.041, 3.501);
            buildAirConditioner(builder, 13.952, 3.962, 0.224);
            return;
        }

        buildCladding(
            builder,
            0,
            0.128,
            w,
            -0.381,
            4.846,
            i === 3 ? 0xab_aa_a4 : 0xd3_cf_c5,
            1.591,
            0.817,
        );

        if (i === 1 || i === 7) {
            buildCargoDoor(builder, 0, 0.167, 4.411, 0.272, 3.531, 0x75_7b_80);
        }

        if (i === 0) {
            buildCondensers(builder, -2.841, 0.156, 3.873, 5, 1.361);
        }

        if (i === 3) {
            for (const x of [-1.87, 1.87]) {
                buildAirConditioner(builder, x, 3.132, 0.173);
            }
        }

        if (i === 8) {
            box(metal, steel, 0, 2.263, 0.187, 1.349, 3.996, 0.246);
        }

        if (w > 6) {
            latticeCap(builder, 0, 0.115, w, 4.947);
        }
    });

    buildRooftopEquipment(builder, 21, 17, 4.886, 2);

    // бетонные полусферы и стойка для тележек вдоль витрины
    for (const x of [-17.19, -14.659, -9.084, -6.564, -1.757, 2.624, 8.624, 13.867]) {
        const ground = builder.ground(x, 20.724);

        builder.orb(
            builder.matte,
            x < -10 ? 0xe2_dd_d1 : 0xdd_ba_59,
            x,
            ground,
            20.724,
            0.318,
            0.33,
            0.324,
            10,
        );
    }

    for (const x of [18.951, 19.574, 20.195]) {
        builder.line(
            metal,
            steel,
            [
                [x, 0, 5.913],
                [x, 1.032, 5.913],
                [x, 1.032, 10.282],
                [x, 0, 10.282],
            ],
            0.067,
            0.067,
            7,
        );
    }
};
