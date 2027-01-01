import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildCountryDoor, buildCountryWindow} from '../../../../city/architecture/country-house.js';
import {buildGarageDoors} from '../../../../city/architecture/garage-doors.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

const {PI} = Math;
const honey = 0xc6_76_33;
const walnut = 0x5c_37_29;
const cherry = 0x87_42_36;
const iron = 0x46_43_3e;
const zinc = 0x96_97_8f;

const walls = (builder, w, l, h, tint, tile) => {
    const {box, matte, pose} = builder;
    box(matte, tint, 0, h / 2 - 0.18, 0, w - 0.032, h + 0.36, l - 0.032);

    for (const s of [-1, 1]) {
        const face = width =>
            buildElevation(builder, {
                w: width,
                base: -0.264,
                h: h + 0.264,
                width: 0,
                height: 0,
                color: tint,
                tile,
            });

        pose(0, 0, (s * l) / 2, s > 0 ? 0 : PI, () => face(w));
        pose((s * w) / 2, 0, 0, (-s * PI) / 2, () => face(l));
    }
};

export const buildBathHouse = (builder, {w, l, height: h}) => {
    const {box, metal, matte, drum, level, pose} = builder;
    walls(builder, w, l, h, honey, wallFinish.siding);

    pose(0, 0, 0, PI / 2, () =>
        gabled(builder, 0, h, w / 2, l, w, 1.235, honey, cherry, walnut, 0.294),
    );

    const front = l / 2;

    for (const s of [-1, 1]) {
        for (const x of [-w / 2 + 0.118, 3.376, w / 2 - 0.118]) {
            box(matte, walnut, x, 1.716, s * (front + 0.039), 0.17, h + 0.179, 0.224);
        }
    }

    for (const u of [-2.594, 1.378]) {
        buildCountryWindow(builder, u, h - 0.696, front + 0.029, 1.054, 0.433, walnut, 1);
    }

    pose(0, 0, -front, PI, () => {
        buildCountryDoor(builder, -1.726, walnut, cherry);
        buildCountryWindow(builder, 1.584, 1.925, 0.057, 1.118, 1.092);
    });

    const x = -1.263;
    drum(metal, zinc, x, 2.184, front + 0.298, 0.094, 4.527, 0.095, 10);
    drum(metal, iron, x, 4.236, front + 0.298, 0.104, 1.507, 0.107, 10);
    drum(metal, iron, x, 5.033, front + 0.298, 0.152, 0.087, 0.161, 9);
    drum(metal, iron, x, 0.677, front + 0.298, 0.241, 0.417, 0.241, 10);
    level(147);

    for (const y of [1.341, 2.733, 3.449]) {
        box(metal, iron, x, y, front + 0.248, 0.259, 0.039, 0.419);
    }

    level();
};

export const buildGardenShed = (builder, {id, w, l, height: h}) => {
    const tint = id === 5930 ? cherry : zinc;
    walls(builder, w, l, h, 0x88_63_48, wallFinish.siding);

    builder.pose(0, 0, 0, PI / 2, () =>
        gabled(builder, 0, h, w / 2, l, w, 0.717, 0x95_70_52, tint, walnut),
    );

    builder.box(builder.matte, walnut, w * 0.252, 0.987, l / 2 + 0.042, 1.049, 2.121, 0.094);

    if (id === 5930) {
        buildCountryWindow(builder, -2.023, 1.66, l / 2 + 0.026, 1.54, 0.864);
        builder.box(builder.metal, zinc, 0, 2.24, l / 2 + 0.414, w - 0.256, 0.083, 1.052, 0, 0.234);
    }
};

export const buildBrickWorkshop = (builder, {w, l, height: h}) => {
    const {box, metal, pose, matte} = builder;
    const brick = 0xab_64_47;
    const split = -0.842;
    walls(builder, w, l, h, brick, wallFinish.brick);
    const span = w / 2 + split;

    pose(-w / 2 + span / 2, 0, 0, 0, () => {
        box(matte, brick, 0, h + 0.086, 0, span, 0.196, l);
        gabled(builder, 0, h + 0.18, l / 2, span, l, 0.831, brick, iron, iron, 0.149);

        pose(0, -0.067, l / 2 + 0.018, 0, () =>
            buildGarageDoors(builder, 3.859, 3.131, 0x52_3e_36, 1, false),
        );

        box(metal, 0x96_7e_5b, 1.063, 1.239, l / 2 + 0.226, 0.872, 2.471, 0.072);
        box(matte, iron, 1.309, 1.054, l / 2 + 0.273, 0.093, 0.271, 0.041);
    });

    const length = w / 2 - split;
    box(metal, iron, split + length / 2, h - 0.008, 0, length + 0.288, 0.177, l + 0.435);

    pose(split + 0.664 * length, -0.043, l / 2 + 0.015, 0, () =>
        buildGarageDoors(builder, 2.928, 2.318, 0x78_48_3a, 3, false),
    );
};
