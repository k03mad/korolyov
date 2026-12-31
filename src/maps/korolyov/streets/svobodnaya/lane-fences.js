import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

import {endGate, forEachLaneStructure, getLaneFenceHeight} from './lane-plan.js';

const iron = 0x65_69_67;
const red = 0xad_5d_40;

const address = (builder, x, y, z, street, number) => {
    builder.pose(x, y, z, 0, () => addAddressPlate(builder, street, number, 0, 0), 0.354);
};

const post = (builder, x, brick, h) => {
    const {box, matte} = builder;
    const w = brick ? 0.403 : 0.105;
    box(matte, brick ? red : iron, x, h / 2 - 0.123, 0, w, h + 0.564, w);

    if (brick) {
        box(matte, 0x68_53_42, x, h + 0.169, 0, 0.523, 0.094, 0.516);
        builder.level(118);

        for (let i = 0; i < 24; i++) {
            box(matte, 0xa0_7b_62, x, i * 0.089, 0, 0.417, 0.014, 0.417);
        }

        builder.level();
    }
};

const garageDoor = (builder, w, h, color, roller) => {
    const {box, metal, level} = builder;
    box(metal, 0x44_40_39, 0, h / 2, 0.051, w + 0.187, h + 0.167, 0.179);
    box(metal, color, 0, h / 2, 0.166, w, h, 0.107);

    if (roller) {
        level(136);

        for (let y = 0.11; y < h; y += 0.111) {
            box(metal, 0x75_72_70, 0, y, 0.228, w, 0.014, 0.028);
        }

        level();
    } else {
        box(metal, 0x4c_42_36, 0, h / 2, 0.224, 0.038, h, 0.022);

        for (const s of [-1, 1]) {
            box(metal, 0x59_57_4c, 0.186 * s, 1.123, 0.254, 0.079, 0.133, 0.085);
        }
    }
};

const garage = (builder, w, {color, id, d}) => {
    const {box, matte} = builder;
    const brick = color === 0xb5_6d_4e || (id === 2629 && d < 100);
    const gable = id === 2629 || id === 2676;
    const yellow = id === 2630 && d > 70 && d < 86;
    const h = yellow ? 2.387 : 2.717;

    let door = 0x84_82_79;

    if (yellow) {
        door = 0xc1_8e_4d;
    } else if (id === 2629 && d < 100) {
        door = 0x64_47_3c;
    } else if (brick && d > 100) {
        door = 0xc5_bb_ad;
    }

    box(matte, color, 0, (h - 0.521) / 2, -2.847, w, h + 0.521, 5.673);

    buildElevation(builder, {
        w: w - 0.014,
        base: -0.211,
        h: h + 0.214,
        tile: brick ? wallFinish.whiteBrick : wallFinish.siding,
        width: 0,
        height: 0,
        color,
    });

    garageDoor(builder, w - (yellow ? 1.32 : 1.885), h - 0.321, door, !yellow && d > 20);

    if (gable) {
        gabled(
            builder,
            0,
            h,
            0,
            w,
            5.623,
            1.673,
            color,
            id === 2629 && d < 100 ? 0xab_3f_30 : 0x94_99_8e,
            0xe7_dd_c6,
            0.188,
        );
    } else {
        const darkRoof = brick && d < 20 ? 0x71_4d_43 : 0x95_95_89;
        const roof = yellow ? 0xc4_bf_b1 : darkRoof;
        box(builder.metal, roof, 0, h + 0.149, -2.664, w + 0.481, 0.154, 6.113, 0, 0.069);
        box(builder.metal, roof, 0, h + 0.223, 0.093, w + 0.396, 0.099, 1.038, 0, 0.478);
        box(builder.metal, 0x67_60_55, 0, h - 0.049, 0.534, w + 0.347, 0.079, 0.124);
    }
};

const fence = (builder, w, style) => {
    const {box, metal, matte, level} = builder;
    const {kind, gate, number, color, id} = style;

    if (kind === 'wood') {
        const count = Math.ceil(w / 2.716);

        for (let i = 0; i < count; i++) {
            const x = ((i + 0.5) * w) / count - w / 2;
            const y = builder.ground(x, 0);
            box(matte, color, x, y + 0.657, 0, w / count + 0.025, 1.875, 0.079);
            box(matte, 0x5b_51_46, x - w / count / 2, y + 0.656, 0, 0.123, 2.061, 0.132);
        }

        return;
    }

    const logs = kind === 'log';
    const masonry = kind === 'brick';
    const pointed = kind === 'pickets';
    const h = getLaneFenceHeight(kind);
    const count = Math.ceil(w / (logs ? 3.595 : 3.188));
    const pickets = pointed && !gate;
    const metalGate = gate && masonry;
    const surface = metalGate ? 0x6a_42_36 : color;

    if (!pickets) {
        box(matte, surface, 0, h / 2 - 0.188, 0, w + 0.031, h + 0.376, 0.089);
    }

    if (!pointed) {
        box(metal, logs ? 0x41_4d_4c : 0x72_67_57, 0, h + 0.017, 0, w + 0.054, 0.049, 0.109);
    }

    if (logs || masonry) {
        box(matte, red, 0, 0.064, 0, w, 0.421, 0.327);
    }

    if (gate) {
        for (const s of [-1, 1]) {
            post(builder, (w / 2 - 0.097) * s, masonry || logs, h);
            box(metal, 0x52_47_40, s * 0.122, 1.113, 0.085, 0.107, 0.083, 0.102);
        }

        box(metal, 0x4a_3e_36, 0, h / 2, 0.061, 0.037, h, 0.038);

        if (number) {
            address(
                builder,
                -0.738,
                1.658,
                0.116,
                id === 2629 || id === 2630 ? 'Свободная' : 'Дурылина',
                number,
            );

            box(metal, 0x59_5c_5a, -0.708, 1.282, 0.107, 0.377, 0.273, 0.123);
        }
    } else {
        if (!pickets) {
            for (let i = 0; i < count; i++) {
                post(builder, w * (i / count - 0.5), logs || masonry, h);
            }
        }

        if (masonry) {
            buildElevation(builder, {
                w,
                color,
                z: 0.052,
                h,
                tile: wallFinish.whiteBrick,
                width: 0,
                height: 0,
            });
        }
    }

    level(93);

    if (logs && !gate) {
        for (let y = 0.348; y < h; y += 0.192) {
            box(metal, 0x45_5a_53, 0, y, 0.068, w, 0.134, 0.081, 0.002, 0.159);
        }
    } else if (pickets) {
        for (let x = 0.06; x < w; x += 0.132) {
            box(matte, color, x - w / 2, h / 2 - 0.069, 0, 0.1, h + 0.134, 0.063);
        }

        for (const y of [0.288, 1.314]) {
            box(matte, color, 0, y, -0.069, w, 0.118, 0.08);
        }
    } else if (!masonry) {
        for (let x = 0.106; x < w; x += 0.221) {
            box(metal, color, x - w / 2, h / 2 - 0.081, 0.047, 0.083, h + 0.157, 0.046);
        }
    }

    level();
};

export const registerLaneFences = (site, frame, plan) => {
    forEachLaneStructure(plan, ({x, z, a}, w, style) => {
        const draw = style.garage ? garage : fence;

        site(
            frame(x, z, a),
            builder => draw(builder, w, style),
            style.garage ? 489 : 269,
            w / 2 + 3,
        );
    });

    site(
        frame(endGate.x, endGate.z, endGate.a),
        builder => {
            fence(builder, 7.17, {gate: true, color: 0x3b_70_72});
            address(builder, 1.722, 1.666, 0.132, 'улица Свободная', '18');
        },
        268,
        5,
    );
};
