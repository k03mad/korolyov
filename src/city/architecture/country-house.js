import {buildRainPipe} from './apartments/fixtures.js';
import {buildElevation, wallFinish} from './apartments/walls.js';
import {buildHippedRoof} from './low-rise-houses.js';
import {buildStoop} from './shopfronts/fixtures.js';
import {gabled} from './vaulted-porch.js';

const {PI} = Math;
const ivory = 0xef_e8_d9;
const bronze = 0x5d_40_32;
const zinc = 0x92_97_94;

export const buildCountryWindow = (builder, x, y, z, w, h, frame = ivory, n = 2) => {
    const {box, matte, level} = builder;
    box(matte, frame, x, y, z + 0.026, w + 0.201, h + 0.207, 0.101);
    box(builder.glass, 0x4a_5c_61, x, y, z + 0.086, w, h, 0.049);
    box(matte, frame, x, y - h / 2 - 0.085, z + 0.102, w + 0.305, 0.092, 0.193);
    level(162);

    for (let i = 1; i < n; i++) {
        box(matte, frame, x + w * (i / n - 0.5), y, z + 0.125, 0.065, h, 0.039);
    }

    if (h > 1.3) {
        box(matte, frame, x, y + h * 0.235, z + 0.123, w, 0.054, 0.044);
    }

    box(matte, frame, x, y + h / 2 + 0.111, z + 0.093, w + 0.276, 0.073, 0.141);
    level();
};

export const buildCountryDoor = (builder, x, tone = bronze, roof = zinc) => {
    const {box, matte} = builder;
    box(matte, ivory, x, 1.482, 0.052, 1.301, 2.214, 0.102);
    box(matte, tone, x, 1.467, 0.145, 1.112, 2.112, 0.101);
    box(matte, 0x44_4b_46, x, 1.817, 0.211, 0.817, 0.866, 0.059);
    box(matte, 0x96_85_6a, x + 0.451, 1.298, 0.251, 0.036, 0.204, 0.079);
    box(builder.metal, roof, x, 2.698, 0.642, 2.067, 0.108, 1.448, 0, 0.125);

    for (const s of [-1, 1]) {
        const u = x + s * 0.843;
        builder.rod(matte, tone, [u, 2.097, 0.079], [u, 2.537, 0.989], 0.067);
    }

    buildStoop(builder, x, 0.011, 1.718, 0.446, 3, 0.147, 0.727);
};

export const getCountryFront = (building, turn) => {
    const sideways = turn % 2;

    return {
        w: sideways ? building.l : building.w,
        d: sideways ? building.w : building.l,
        a: (turn * PI) / 2,
    };
};

export const buildCountryHouse = (builder, building, style) => {
    const {w, d} = getCountryFront(building, style.turn);
    const {box, matte, pose} = builder;
    const {height: h, levels} = building;

    const {
        color,
        roof,
        tile = wallFinish.siding,
        trim = ivory,
        frame = trim,
        base = 0.469,
        rise = 2.331,
        hip = 0,
        front,
        upper = front,
        door,
        side = 3,
        loft = 1,
        axis = false,
        gable = color,
        lintel = bronze,
        paint = 0x85_73_65,
        porch = buildCountryDoor,
    } = style;

    const rows = style.rows ?? levels;
    const span = (h - base) / rows;
    const winH = Math.min(1.495, span * 0.491);

    box(builder.concrete, paint, 0, base / 2 - 0.403, 0, w + 0.064, base + 0.799, d + 0.064);
    box(matte, color, 0, (h + base) / 2, 0, w - 0.034, h - base, d - 0.034);

    const face = (width, slots, hasDoor, isFront) => {
        buildElevation(builder, {
            w: width,
            base,
            h: h - base,
            width: 0,
            height: 0,
            tile,
            color,
            seed: building.seed,
        });

        box(matte, trim, 0, h - 0.066, 0.052, width + 0.265, 0.151, 0.168);

        for (let row = 0; row < rows; row++) {
            const windows = isFront && row ? upper : slots;
            const y = base + (row + 0.509) * span;

            for (const x of windows) {
                if (hasDoor && row === 0 && Math.abs(x - door) < 1.238) {
                    continue;
                }

                buildCountryWindow(builder, x, y, 0.027, style.width ?? 1.227, winH, frame);
            }
        }

        for (const s of [-1, 1]) {
            box(
                matte,
                trim,
                (width / 2 - 0.034) * s,
                (h + base) * 0.5,
                0.046,
                0.133,
                h - base,
                0.114,
            );
        }

        if (hasDoor) {
            porch(builder, door, lintel, roof);
        }
    };

    for (const s of [-1, 1]) {
        const windows = Array.from({length: side}, (_, i) => d * ((i + 0.5) / side - 0.5));

        pose(0, 0, (s * d) / 2, s > 0 ? 0 : PI, () =>
            face(
                w,
                s > 0 ? front : (style.rear ?? front),
                door !== undefined && s === (style.backDoor ? -1 : 1),
                s > 0,
            ),
        );

        pose((s * w) / 2, 0, 0, (-s * PI) / 2, () => {
            face(d, windows, false, false);

            if (!axis || hip) {
                buildRainPipe(builder, d / 2 - 0.261, h + 0.017);
            }
        });
    }

    if (hip) {
        buildHippedRoof(builder, w, d, h + 0.064, {
            lift: rise,
            hip,
            tint: roof,
            guards: false,
            flues: 1,
        });

        return;
    }

    const b = axis ? d : w;
    const l = axis ? w : d;

    pose(0, 0, 0, axis ? PI / 2 : 0, () => {
        gabled(builder, 0, h, l / 2, b, l, rise, gable, roof, trim, 0.376);

        for (const sideSign of [-1, 1]) {
            pose(0, 0, (sideSign * l) / 2, sideSign > 0 ? 0 : PI, () => {
                for (let i = 0; i < loft; i++) {
                    const x = (i - (loft - 1) / 2) * 1.851;

                    buildCountryWindow(
                        builder,
                        x,
                        h + rise * 0.369,
                        0.032,
                        loft === 1 ? 1.494 : 1.074,
                        Math.min(1.195, rise * 0.436),
                        frame,
                    );
                }
            });
        }

        box(matte, 0x87_5b_48, -b * 0.142, h + rise * 0.865, -l * 0.234, 0.457, 1.916, 0.465);

        box(
            builder.metal,
            0x55_54_4e,
            -b * 0.142,
            h + rise * 0.865 + 0.965,
            -l * 0.234,
            0.613,
            0.108,
            0.611,
        );
    });
};
