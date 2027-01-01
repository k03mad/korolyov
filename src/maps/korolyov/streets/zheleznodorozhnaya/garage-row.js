import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGarageDoors} from '../../../../city/architecture/garage-doors.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

const iron = 0x44_40_39;
const zinc = 0x99_9b_9a;
const oxide = 0x79_50_3a;
const grey = 0x99_ab_ab;
const pale = 0xa9_b8_b4;
const blue = 0x55_82_94;
const green = 0x1e_76_63;
const pine = 0x26_61_48;
const red = 0xb3_58_3f;
const tar = 0x50_4c_48;

const gates = [
    green,
    green,
    blue,
    pale,
    grey,
    grey,
    green,
    green,
    blue,
    grey,
    pine,
    pine,
    pine,
    green,
    green,
    pine,
    grey,
    green,
    pale,
    grey,
    pine,
    green,
    grey,
    grey,
    pine,
    grey,
];

const awnings = new Set([
    3, 4, 5, 8, 11, 12, 13, 14, 16, 19, 21, 22, 23, 24, 25, 33, 36, 43, 44, 52, 54, 55, 58, 59, 60,
    61,
]);

const tallPipes = new Set([3, 6, 12, 18, 19, 20, 24, 25, 52, 59]);

const buildFlue = (builder, x, top, tall, cap) => {
    const {metal, drum} = builder;
    const h = tall ? 1.194 : 0.372;
    drum(metal, iron, x, top + 0.121, -0.995, 0.108, 0.269, 0.093, 8);
    drum(metal, tall ? zinc : iron, x, top + h * 0.5, -0.995, 0.073, h, 0.073, 8);

    if (cap) {
        drum(metal, iron, x, top + h + 0.036, -0.995, 0.158, 0.085, 0.044, 8);
    }
};

const buildGarageBay = (builder, x, y, top, pitch, index) => {
    const {box, metal, matte, level, pose} = builder;
    const tint = gates[index - 1] ?? (index % 6 === 1 ? green : pale);
    const w = pitch - 0.755;
    const h = Math.min(2.169 + 0.036 * (index % 4), top - y - 0.405);
    pose(x, y - 0.038, 0.023, 0, () => buildGarageDoors(builder, w, h, tint, index, false));

    if (awnings.has(index)) {
        const color = index === 25 ? green : oxide;
        box(metal, color, x, y + h + 0.162, 0.371, pitch - 0.093, 0.075, 0.832, 0, 0.175);
        box(metal, iron, x, y + h + 0.221, 0.086, pitch - 0.041, 0.099, 0.156);
    }

    const pipe = x - pitch * 0.429;
    buildFlue(builder, pipe, top, tallPipes.has(index), index % 3 === 0);

    if (index % 5 !== 0) {
        buildFlue(builder, pipe + 0.244, top, false, index % 2 === 0);
    }

    level(124);

    // на светлых воротах восточной части рядов видны прямоугольные закрасы
    if (index >= 26 && tint !== green && index % 7 !== 0) {
        const offset = index % 2 === 0 ? 0.728 : -0.701;
        box(matte, green, x + offset, y + 1.348, 0.197, 1.08, 0.531 + 0.111 * (index % 4), 0.011);

        if (index % 3 === 0) {
            box(matte, green, x - offset, y + 1.594, 0.195, 0.588, 0.744, 0.013);
        }
    }

    if ([13, 25, 26].includes(index)) {
        builder.panel(
            builder.letters(String(index)),
            index === 13 ? pale : iron,
            x - w * 0.431,
            y + h - 0.217,
            0.212,
            0.211,
            0.158,
        );
    }

    box(matte, iron, x, top - 0.394, 0.052, 0.247, 0.081, 0.047);
    level();
};

export const buildRailwayGarages = (builder, building) => {
    const {metal, box, ground} = builder;
    const top = building.height;
    const loop = building.loops[0];

    const sections = [
        [5, 1, 36],
        [6, 37, 11],
        [7, 48, 13],
        [8, 61, 6],
    ];

    tracedWalls(
        builder,
        building,
        top,
        red,
        (i, width, base) => {
            buildElevation(builder, {
                w: width + 0.014,
                z: 0.037,
                base: base - 0.244,
                h: top - base + 0.244,
                rows: 1,
                width: 0,
                color: red,
                tile: wallFinish.brick,
            });

            box(metal, tar, 0, top - 0.038, 0.041, width + 0.089, 0.086, 0.166);
            const row = sections.find(([side]) => side === i);

            if (!row) {
                return;
            }

            const [, start, count] = row;
            const pitch = width / count;
            box(metal, oxide, 0, top - 0.231, 0.071, width, 0.046, 0.054);

            // порог каждой пары створок повторяет высоту грунта вдоль всей стены
            for (let j = 0; j < count; j++) {
                const t = (j + 0.5) / count;

                const coord = axis => {
                    const k = 2 * i + axis;
                    return (loop[k] * (1 - t) + loop[k + 2] * t) * 0.1;
                };

                const y = ground(...builder.f.local(coord(0), coord(1)));
                buildGarageBay(builder, width * (0.5 - t), y, top, pitch, start + j);
            }
        },
        tar,
    );
};
