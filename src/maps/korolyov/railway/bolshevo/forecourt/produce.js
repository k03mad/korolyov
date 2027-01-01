import {buildWallMountedAcUnit} from '../../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildProduceTable} from '../../../../../city/shops/produce-table.js';

const chocolate = 0x4d_3e_39;
const casing = 0x32_2c_2e;
const oak = 0x9f_71_42;

const buildFruitBanner = (builder, x, z, w, front) => {
    const {box, metal, panel} = builder;
    const label = front ? 'ОВОЩИ, ФРУКТЫ' : 'ФРУКТЫ ОВОЩИ';

    const art = builder.graphic(`bolshevoProduce${Number(front)}`, 512, 112, c => {
        c.fillStyle = front ? '#dad4c9' : '#916a4e';
        c.fillRect(0, 0, 512, 112);
        const colors = ['#ae502c', '#739230', '#953128', '#663735', '#b56720', '#bf3934'];

        for (let i = 0; i < 18; i++) {
            const u = 27 * i + 19;
            const y = 95 + 14 * Math.sin(i * 3.5);
            const h = front ? 31 + (i % 3) * 11 : 27 + (i % 4) * 9;
            c.fillStyle = colors[(7 * i + Math.floor(i / 5)) % 6];
            c.beginPath();
            c.ellipse(u, y, 26, h, i * 2.6, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = '#496125';
            c.beginPath();
            c.ellipse(u + 2, y - h + 5, 12, 4, 0.5 - (i % 2), 0, Math.PI * 2);
            c.fill();
        }

        c.textAlign = 'center';
        c.font = '900 55px Arial';
        c.strokeStyle = front ? '#872d21' : '#624736';
        c.lineWidth = 7;
        c.strokeText(label, 256, 71, 458);
        c.fillStyle = '#fff9ed';
        c.fillText(label, 256, 71, 458);
    });

    box(metal, casing, x, 2.911, z, w + 0.039, 0.672, 0.076);
    panel(art, 0xff_ff_ff, x, 2.911, z + 0.042, w, 0.639);
};

export const buildBolshevoFruitStand = (builder, building) => {
    const {box, matte, metal, pose, level} = builder;
    const {w, l} = building;
    const x = w * 0.5;
    const z = l * 0.5;
    box(matte, chocolate, 0, 1.306, 0, w - 0.108, 2.992, l - 0.119);
    box(metal, casing, 0, 2.894, 0, w + 0.145, 0.778, l + 0.158);
    box(metal, 0x68_5e_52, 0, 3.319, 0, w + 0.221, 0.081, l + 0.236);

    for (const side of [-1, 1]) {
        for (const t of [-1, 1]) {
            box(matte, oak, side * (x - 0.1), 1.217, t * (z - 0.082), 0.237, 2.738, 0.275);
        }
    }

    const door = 1.493;
    box(metal, 0xe3_e1_d7, door, 1.115, z, 1.214, 2.163, 0.155);
    box(matte, 0xca_c9_c5, door, 1.12, z + 0.083, 1.096, 2.072, 0.03);
    box(metal, casing, door + 0.457, 1.107, z + 0.118, 0.054, 0.184, 0.05);
    box(metal, casing, door + 0.393, 1.135, z + 0.169, 0.176, 0.037, 0.044);
    buildFruitBanner(builder, -0.694, z + 0.118, 2.939, true);

    pose(-x, 0, 0, Math.PI / 2, () => {
        buildFruitBanner(builder, 0.355, 0.12, 3.216, false);
        buildWallMountedAcUnit(builder, -1.774, 2.021, 0.034);
    });

    pose(x, 0, 0, -Math.PI / 2, () => {
        buildShopBay(builder, -0.225, 0.02, 3.466, 0.175, 2.321, {
            id: 3,
            frame: chocolate,
            sill: 0.249,
            n: 2,
            transom: 2.315,
            tint: 0xaf_b9_b0,
        });
    });

    pose(0, 0, -z, Math.PI, () => {
        buildShopBay(builder, 0.295, 0.012, 3.807, 0.102, 2.393, {
            id: 3,
            frame: chocolate,
            n: 3,
            door: 1,
            sill: 0.099,
            transom: 2.147,
        });
    });

    pose(2.346, 0, -2.813, Math.PI, () => buildProduceTable(builder, 1.096, 0.604, 2));

    level(104);

    for (const u of [-1.137, 0.159]) {
        box(metal, 0x41_38_34, u, 1.262, z - 0.039, 0.02, 2.483, 0.041);
    }

    level();
};
