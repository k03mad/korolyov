import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildDiamondGrille, stairHouseWindows as sash} from '../komitetskaya/brick-stair-house.js';

import {opticianDoor} from './corners-plan.js';
import {buildWindowReveal} from './stair-fronts.js';

const iron = 0x5d_47_3c;
const plaster = 0xd9_b6_80;
const white = 0xf1_ee_e5;

export const buildOptician = (builder, ground) => {
    const {box, metal, pose} = builder;

    builder.pose(opticianDoor, ground, 0, 0, () => {
        const landing = 0.612;
        const sign = 3.484;
        box(builder.plaster, plaster, -3.482, 1.874, 0.082, 10.384, 4.089, 0.117);
        box(metal, iron, -3.49, 3.911, 0.147, 10.361, 0.061, 0.104);
        buildStoop(builder, 0, 0, 2.964, landing, 4, 0.153, 1.889, 'right');
        ramp(builder, -1.431, 1.064, landing, 5.86, -1, iron);

        buildShopBay(builder, 0, 0.203, 1.481, landing, 2.435, {
            n: 1,
            id: 12,
            door: 0,
            sill: 0.018,
            doorFrame: iron,
            frame: iron,
        });

        for (const x of [-3.34, -6.904]) {
            pose(x, 0, 0.177, 0, () => {
                buildElevation(builder, {
                    ...sash,
                    w: 2.315,
                    h: 3.165,
                    base: 0.718,
                    rows: 1,
                    color: plaster,
                    tile: wallFinish.stucco,
                    z: 0.016,
                });

                buildDiamondGrille(builder, 0, 2.313);
                buildWindowReveal(builder, 0, 0.078, 1.411);
            });
        }

        for (const s of [-1, 1]) {
            box(metal, iron, s * 1.319, 1.971, 1.729, 0.083, 2.784, 0.084);
            box(metal, iron, s * 1.291, 1.93, 0.179, 0.119, 2.83, 0.139);
            box(metal, iron, s * 1.526, sign, 1.062, 0.066, 0.563, 2.158);
        }

        box(metal, white, 0, sign, 1.047, 3.042, 0.531, 2.12);
        box(metal, iron, 0, sign + 0.292, 1.064, 3.269, 0.071, 2.338);
        box(builder.lamp, 0xff_ef_cc, 0, 3.205, 0.868, 0.779, 0.045, 0.227);

        buildChannelLetters(
            builder,
            'ОПТИКА',
            0,
            sign,
            2.182,
            2.273,
            0.376,
            0xd3_27_1d,
            0x68_16_19,
            0.086,
        );

        box(metal, 0xf2_ed_e4, 0, 1.929, 0.473, 0.407, 0.234, 0.048);

        for (const h of [0.534, 0.925]) {
            builder.rod(
                metal,
                iron,
                [-1.331, landing + h, 1.775],
                [-1.331, h + 0.13, 2.871],
                0.046,
                0.049,
            );
        }

        box(metal, iron, -1.331, 0.573, 2.872, 0.069, 1.034, 0.069);
    });
};

export const buildDubovoyPlaque = (builder, x) => {
    const y = 2.682;
    builder.box(builder.granite, 0x9a_67_62, x, y, 0.111, 0.764, 0.931, 0.144);
    builder.level(96);

    const inscription = builder.graphic('dubovoy-memorial', 640, 780, (ctx, w, h) => {
        ctx.fillStyle = '#996c68';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f9eee7';
        ctx.textAlign = 'center';
        ctx.fillRect(301, 42, 38, 25);
        ctx.font = '51px Arial';
        ctx.fillText('☆', 320, 112);

        const lines = [
            'В ЭТОМ ДОМЕ',
            'С 1953 г. ПО 1981 г. ЖИЛ',
            'ГЕРОЙ СОВЕТСКОГО СОЮЗА',
            'ГЕНЕРАЛ-МАЙОР ТАНКОВЫХ ВОЙСК',
            'КОМАНДИР 7-ГО',
            'МЕХАНИЗИРОВАННОГО КОРПУСА',
        ];

        ctx.font = 'bold 34px Arial';

        for (const [i, t] of lines.entries()) {
            ctx.fillText(t, 320, 171 + i * 49, 599);
        }

        ctx.font = '86px Georgia';
        ctx.fillText('ДУБОВОЙ', 320, 527, 570);
        ctx.font = '54px Georgia';
        ctx.fillText('ИВАН ВАСИЛЬЕВИЧ', 320, 593, 592);
        ctx.font = '43px Georgia';
        ctx.fillText('1900–1981', 320, 657);
    });

    builder.panel(inscription, 0xff_ff_ff, x, y, 0.189, 0.756, 0.92);

    for (const s of [-1, 1]) {
        for (const t of [-1, 1]) {
            builder.box(
                builder.metal,
                0xd4_d1_c6,
                x + 0.321 * s,
                y + 0.394 * t,
                0.204,
                0.023,
                0.023,
                0.033,
            );
        }
    }

    builder.level();
};
