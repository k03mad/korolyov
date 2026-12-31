import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGarageDoors} from '../../../../city/architecture/garage-doors.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

import {buildTrudovaya4GarageOffice} from './ogonyok-garages.js';
import {garageRows, doorWidth} from './ogonyok-plan.js';
import {buildOgonyokWorkshop} from './ogonyok-workshop.js';

const iron = 0x40_3c_3c;
const zinc = 0x93_96_93;
const brick = 0xcd_c2_a9;
const stripe = 0xb9_53_32;
const caps = [0x92_48_37, 0x68_55_47, 0x73_3e_2d, 0x4d_4e_4d];
const roof = [0x65_62_5c, 0x98_98_91, 0x80_7d_73, 0x86_89_84, 0x72_70_6d, 0xb7_b4_aa];

const paint = [
    0x84_8e_8e, 0x99_9a_91, 0x8e_75_68, 0x64_75_7b, 0x89_85_78, 0x7d_82_7f, 0x89_93_9e, 0x70_5d_4a,
    0x8d_81_73, 0x67_73_63, 0x80_89_90, 0x86_4d_42,
];

const vent = (builder, x, y, seed) => {
    const {box, metal} = builder;
    box(metal, 0x82_69_59, x, y, 0.062, 0.194, 0.354, 0.051);
    box(metal, iron, x, y, 0.098, 0.146, 0.287, 0.028);

    for (let i = 0; i < 5; i++) {
        box(
            metal,
            seed % 2 ? zinc : 0x83_72_66,
            x,
            y - 0.113 + i * 0.056,
            0.117,
            0.137,
            0.027,
            0.039,
            0,
            0.292,
        );
    }
};

const flue = (builder, x, z, top, seed) => {
    const {metal, drum} = builder;
    const rise = 0.467 + 0.078 * (seed % 5);
    drum(metal, iron, x, top + 0.047, z, 0.157, 0.135, 0.154, 8);
    drum(metal, zinc, x, top + rise * 0.5, z, 0.087, rise, 0.09, 8);
    drum(metal, caps[seed % 4], x, top + rise, z, 0.127, 0.117, 0.121, 8);

    if (seed % 3 === 1) {
        drum(metal, iron, x, top + rise + 0.09, z, 0.181, 0.132, 0.026, 8);
    }
};

// the parked cars on Trudovaya stand against a continuous wall of pale brick
const hotelWall = (builder, w, top, n) => {
    const {box, metal, level} = builder;
    const step = w / n;

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5 - n * 0.5) * step;

        if (i % 4) {
            flue(builder, x, -0.753, top, i);
        }

        level(97);
        vent(builder, x + 0.618, top - 0.623, i);

        if (i % 7 === 3) {
            const u = x - 0.632;
            builder.rod(metal, iron, [u, top - 0.617, 0.015], [u, top - 0.39, 0.286], 0.136);
            builder.drum(metal, zinc, u, top + 0.145, 0.286, 0.061, 1.094, 0.066, 8);
            builder.drum(metal, iron, u, top + 0.721, 0.286, 0.126, 0.081, 0.049, 8);
        }

        if (i % 5 === 1) {
            box(metal, 0x79_67_53, x - 0.206, top - 0.128, 0.064, 0.101, 0.198, 0.071);
        }

        level();
    }
};

const doors = (builder, b, edge, w, count, depth) => {
    const {box, metal, level, ground, pose} = builder;
    const top = b.height;
    const loop = b.loops[0];
    const start = edge * 2;
    const end = (start + 2) % loop.length;
    const step = w / count;
    const width = doorWidth(step);
    box(metal, iron, 0, top - 0.233, 0.131, w, 0.041, 0.033);

    for (let i = 0; i < count; i++) {
        const seed = b.id + edge * 17 + i * 7;
        const t = (i + 0.5) / count;
        const world = k => 0.1 * (loop[start + k] * t + loop[end + k] * (1 - t));
        const y = ground(...builder.f.local(world(0), world(1)));
        const x = step * (i + 0.5 - count * 0.5);
        const h = Math.min(top - y - 0.334, 2.117 + 0.071 * (seed % 4));
        const tint = paint[seed % paint.length];
        pose(x, y - 0.043, 0.013, 0, () => buildGarageDoors(builder, width, h, tint, seed));

        const wide = step - (i === 0 || i === count - 1 ? 0.619 : 0.012);
        const tile = roof[(seed + (seed % 7)) % roof.length];
        box(metal, tile, x, top + 0.017, -depth * 0.5 - 0.028, wide, 0.033, depth);

        if (i % 5 !== 3) {
            flue(builder, x + 0.748, -1.167, top, seed);
        }

        level(129);
        box(metal, iron, x, top - 0.283, 0.121, 0.091, 0.177, 0.136);

        for (const s of [-1, 1]) {
            box(metal, iron, x + s * wide * 0.488, top + 0.042, -depth * 0.5, 0.043, 0.048, depth);
        }

        vent(builder, x - width * 0.5 - 0.203, top - 0.611, seed);
        level();
    }
};

const buildRow = (builder, b) => {
    const top = b.height;
    const office = b.id === 2347;
    const {box, matte, metal} = builder;

    tracedWalls(
        builder,
        b,
        top,
        brick,
        (edge, w, base) => {
            buildElevation(builder, {
                z: 0.037,
                base: base - 0.222,
                w,
                h: top - base + 0.135,
                width: 0,
                height: 0,
                tile: office ? wallFinish.stucco : wallFinish.whiteBrick,
                color: office ? 0xbc_b6_a9 : brick,
            });

            box(metal, iron, 0, top - 0.059, 0.045, w + 0.116, 0.102, 0.252);
            box(matte, 0x84_78_6e, 0, base - 0.014, 0.064, w, 0.184, 0.067);

            if (office) {
                return;
            }

            if ((b.id === 2345 && edge === 3) || (b.id === 15_171 && edge === 6)) {
                box(matte, stripe, 0, top - 1.203, 0.048, w, 0.295, 0.024);
                box(matte, stripe, 0, top - 1.504, 0.048, w, 0.102, 0.024);
            }

            if (b.id === 2345 && (edge === 1 || edge === 2)) {
                hotelWall(builder, w, top, edge === 1 ? 8 : 25);
            }

            const bays = garageRows.get(b.id).find(r => r[0] === edge);

            if (bays) {
                doors(builder, b, edge, w, bays[1], bays[2]);
            }
        },
        iron,
    );

    if (office) {
        buildTrudovaya4GarageOffice(builder, b);
    }
};

export const registerOgonyokRows = block => {
    for (const id of garageRows.keys()) {
        block(id, buildRow, 0, 534);
    }

    block(2347, buildRow, 0, 465);
    block(15_173, buildOgonyokWorkshop, 0, 482);
};
