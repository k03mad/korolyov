import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';

import {pitchedHood} from './entrances.js';
import {clinic, court, library, police} from './houses-plan.js';

const charcoal = 0x37_38_3a;
const wine = 0x68_32_2c;
const slate = 0x79_80_7d;
const sides = [-1, 1];

const steelDoor = (builder, x, y, w, color) => {
    const {box, metal} = builder;
    box(metal, charcoal, x, y + 1.123, 0.12, w + 0.191, 2.351, 0.239);
    box(metal, color, x, y + 1.076, 0.249, w, 2.159, 0.057);
    box(metal, 0xa3_a7_9f, x + w * 0.371, y + 1.074, 0.341, 0.047, 0.253, 0.127);
    box(metal, 0xd7_d8_d0, x - 0.177, y + 1.556, 0.285, 0.247, 0.379, 0.016);

    for (let i = 0; i < 5; i++) {
        box(metal, slate, x - 0.171, y + 1.647 - i * 0.037, 0.298, 0.191, 0.009, 0.012);
    }
};

export const buildLibrary = (builder, base) => {
    const {box, metal, rod} = builder;
    const y = base + 0.93;
    buildStoop(builder, library, 0.019, 1.837, y, 6, 0.155, 1.423);
    steelDoor(builder, library, y, 0.997, slate);
    pitchedHood(builder, library, y + 2.271, 1.623, 1.887, 0.722, charcoal);

    for (const s of sides) {
        const x = library + s * 0.861;
        rod(metal, charcoal, [x, y + 1.549, 0.079], [x, y + 2.277, 1.466], 0.058);

        for (let i = 0; i < 8; i++) {
            const t = i / 8;
            box(metal, charcoal, x, y + 0.497 - t * 0.756, 1.466 + t * 1.63, 0.031, 0.931, 0.031);
        }
    }

    const sign = builder.graphic(
        'grabina-library',
        512,
        212,
        (ctx, w, h) => {
            ctx.fillStyle = '#be3128';
            ctx.beginPath();
            ctx.moveTo(1, h);
            ctx.lineTo(w / 2, 0);
            ctx.lineTo(w - 1, h);
            ctx.fill();
            ctx.strokeStyle = '#fcf1ec';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(w / 2, 4);
            ctx.lineTo(w / 2, 88);
            ctx.lineTo(w / 2 + 57, 42);
            ctx.stroke();
            ctx.fillStyle = '#f8eee3';
            ctx.fillRect(81, 93, 350, 84);
            ctx.fillStyle = '#ae2c26';
            ctx.textAlign = 'center';
            ctx.font = 'bold 54px Arial';
            ctx.fillText('Библиотека', w * 0.5, 155, 337);
        },
        true,
    );

    builder.panel(sign, 0xff_ff_ff, library, y + 2.614, 1.659, 1.873, 0.724);
    box(metal, 0x88_32_22, library - 0.759, y + 1.785, 0.121, 0.441, 0.343, 0.079);
};

export const buildVetClinic = (builder, base) => {
    const {box, metal, matte} = builder;
    const x = clinic;
    box(matte, 0x75_83_91, x, base + 0.408, 0.094, 3.051, 1.856, 0.192);
    box(metal, charcoal, x, base + 0.141, 1.031, 1.648, 0.317, 1.833);
    steelDoor(builder, x, base + 0.234, 1.091, 0x89_96_9b);
    box(metal, 0x3e_50_6a, x, base + 2.607, 0.964, 1.987, 0.106, 2.207, 0, 0.159);
    box(metal, slate, x + 0.918, base + 0.967, 1.441, 0.094, 2.106, 0.948);

    const fascia = builder.graphic('grabina-vet', 768, 178, (ctx, w, h) => {
        ctx.fillStyle = '#14377a';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f6f7ed';
        ctx.fillRect(1, 43, w - 2, 91);
        ctx.textAlign = 'center';
        ctx.font = 'bold 32px Arial';
        ctx.fillText('ЦЕНТР ВЕТЕРИНАРНОЙ ПОМОЩИ', w / 2, 34, w - 32);
        ctx.fillText('ЗООГОСТИНИЦА    •    СТРИЖКА    •    АПТЕКА', w / 2, 168, w - 33);
        ctx.fillStyle = '#123578';
        ctx.font = 'bold 70px Arial';
        ctx.fillText('ВЕТЕРИНАРНАЯ КЛИНИКА', w / 2, 116, w - 28);
    });

    const plate = builder.graphic('grabina-univet', 264, 476, (ctx, w, h) => {
        ctx.fillStyle = '#e8ece5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#142e61';
        ctx.textAlign = 'center';
        ctx.font = 'bold 27px Arial';
        ctx.fillText('ВЕТЕРИНАРНАЯ', w / 2, 48, w - 23);
        ctx.fillText('КЛИНИКА', w / 2, 79);
        ctx.font = 'bold 57px Arial';
        ctx.fillText('Унивет', w / 2, 164, w - 23);
        ctx.fillRect(92, 214, 80, 219);
        ctx.fillRect(25, 285, 214, 78);
    });

    builder.pose(x - 0.97, base, 1.029, Math.PI * 0.5, () => {
        box(metal, 0x2a_40_6a, 0, 2.837, 0, 2.059, 0.691, 0.107);
        builder.panel(fascia, 0xff_ff_ff, 0, 2.837, 0.059, 2.049, 0.676);
    });

    builder.pose(x + 0.873, base, 1.424, Math.PI * 0.5, () => {
        builder.panel(plate, 0xff_ff_ff, 0, 1.096, 0.024, 0.911, 1.728);
    });
};

export const buildVetArrow = (builder, x) => {
    const sign = builder.graphic('grabina-vet-arrow', 464, 207, (ctx, w, h) => {
        ctx.fillStyle = '#efece5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#863025';
        ctx.textAlign = 'center';
        ctx.font = 'bold 45px Arial';
        ctx.fillText('ВЕТЕРИНАРНАЯ', w / 2, 57, w - 19);
        ctx.fillStyle = '#163a73';
        ctx.fillText('ПОМОЩЬ', w / 2, 106);
        ctx.fillRect(167, 142, 159, 23);
        ctx.beginPath();
        ctx.moveTo(326, 117);
        ctx.lineTo(393, 153);
        ctx.lineTo(326, 185);
        ctx.fill();
        ctx.fillRect(76, 117, 24, 76);
        ctx.fillRect(50, 143, 76, 24);
    });

    builder.panel(sign, 0xff_ff_ff, x, 3.019, 0.101, 1.012, 0.449);
};

export const buildClinicWindows = builder => {
    for (const x of [-20.121, -16.966, -13.809]) {
        builder.box(builder.metal, slate, x, 3.187, 0.222, 1.884, 0.068, 0.504, 0, 0.154);
    }

    buildCondenser(builder, -18.545, 2.571);
    buildCondenser(builder, -15.387, 2.634);
    buildCondenser(builder, -12.181, 5.179);
};

const buildRamp = (builder, x, y) => {
    const {box, metal, rod} = builder;
    const end = 4.116;
    box(builder.granite, slate, x, y + 0.165, end / 2, 0.984, 0.147, end, 0, 0.099);

    for (const s of sides) {
        const u = x + s * 0.438;

        for (const z of [0.423, 2.077, 3.937]) {
            box(metal, slate, u, y + 0.811 - z * 0.091, z, 0.056, 1.076, 0.053);
        }

        rod(metal, slate, [u, y + 1.323, 0.134], [u, y + 0.941, 4.104], 0.063);
    }
};

export const buildPublicOffices = (builder, base) => {
    const {box, matte} = builder;

    for (const x of [police, court]) {
        const y = base + 0.438;
        buildStoop(builder, x, 0.014, 3.455, y, 3, 0.146, 1.788);
        box(matte, 0x9b_9a_8e, x, y + 1.266, 0.082, 3.362, 2.708, 0.177);
        steelDoor(builder, x, y, 1.368, wine);

        for (const s of sides) {
            const u = x + s * 1.607;
            box(matte, 0x89_8c_89, u, y + 1.251, 0.449, 0.231, 2.707, 0.947);

            if (x === court && s === -1) {
                continue;
            }

            box(matte, 0x87_8a_8c, u, y + 0.454, 1.371, 0.231, 1.138, 0.941);
        }

        pitchedHood(builder, x, y + 2.593, 1.941, 3.727, 0.303, 0x53_49_3d);

        const label = builder.graphic(`grabina-office-${x}`, 529, 337, (ctx, w, h) => {
            ctx.fillStyle = x === police ? '#18386c' : '#793426';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#dfca94';
            ctx.lineWidth = 6;
            ctx.strokeRect(12, 12, w - 24, h - 24);
            ctx.fillStyle = '#f2e7c7';
            ctx.textAlign = 'center';
            ctx.font = 'bold 41px Arial';

            ctx.fillText(
                x === police ? 'УЧАСТКОВЫЙ ПУНКТ' : 'СУДЕБНЫЙ УЧАСТОК',
                w / 2,
                111,
                w - 56,
            );

            ctx.font = 'bold 62px Arial';
            ctx.fillText(x === police ? 'ПОЛИЦИИ № 17' : '№ 90', w / 2, 193, w - 48);
            ctx.font = '30px Arial';
            ctx.fillText('г. Королёв', w / 2, 279);
        });

        builder.panel(label, 0xff_ff_ff, x - 1.103, y + 1.886, 0.187, 0.603, 0.412);
    }

    buildRamp(builder, court - 2.214, base);
    buildCondenser(builder, court + 2.462, 2.893);
};
