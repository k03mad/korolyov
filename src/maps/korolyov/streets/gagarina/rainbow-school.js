import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildSmaltMosaic} from '../../../../city/architecture/mosaics.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildShowcaseBay,
    buildRooftopEquipment,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildClimbingFrame} from '../../parks/playgrounds/playground-equipment.js';
import {buildPlaygroundArbour, buildSpringRider} from '../50-letiya-vlksm/youth-playground.js';
import {leninaPlaygroundToys} from '../lenina/houses-25-27-plan.js';
import {buildPreschoolPlayShelter} from '../sadovaya/preschool-yard.js';

const {PI} = Math;
const wall = 0xd4_c2_ab;
const white = 0xe7_e6_dc;
const pine = 0x49_82_74;
const clay = '#a9482c';
const dark = '#504039';
const gold = '#eba535';
const lemon = '#efcd59';
const blue = '#257e9c';

const rainbow = (ctx, w, h) => {
    const disk = (x, y, r, color) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 2 * PI);
        ctx.fill();
    };

    const line = (color, d, ...pts) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = d;
        ctx.beginPath();

        for (let i = 0; i < pts.length; i += 2) {
            ctx.lineTo(pts[i], pts[i + 1]);
        }

        ctx.stroke();
    };

    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#556885');
    sky.addColorStop(0.4, '#698fa2');
    sky.addColorStop(0.82, '#dabb72');
    sky.addColorStop(1, '#a29982');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    for (const [x, y, r] of [
        [15, 16, 6],
        [91, 14, 9],
    ]) {
        for (let i = 0; i < 12; i++) {
            const s = Math.sin((i * PI) / 6);
            const d = Math.cos((i * PI) / 6);

            line(
                i % 2 ? lemon : clay,
                1.56,
                x + s * r,
                y + d * r,
                x + 1.54 * s * r,
                y + 1.54 * d * r,
            );
        }

        disk(x, y, r, '#986850');
        disk(x, y, r - 1, lemon);
        disk(x, y, r * 0.669, gold);

        for (const s of [-1, 1]) {
            disk(x - r * 0.32 * s, y - r * 0.13, 0.91, dark);
        }

        line(clay, 1.22, x - r * 0.41, y + 1, x, y + r * 0.48, x + r * 0.41, y + 1);
    }

    for (const [i, tone] of [
        blue,
        '#669357',
        '#99ae48',
        lemon,
        gold,
        '#ca7228',
        clay,
        '#f5db9a',
    ].entries()) {
        disk(54, 50, 45 - 3.63 * i, tone);
    }

    line('#ae9b81', 12, 0, 57, w, 57);
    line('#76704e', 2, 0, 54, w, 54);

    for (let i = 0; i < 7; i++) {
        const scale = [0.7, 0.62, 0.58, 1.24, 0.61, 0.654, 0.81][i];
        const x = [9, 23, 36, 54, 72, 85, 99][i];
        const top = 51 - scale * 21;
        const tone = [clay, blue, lemon, '#bd4028', '#d05a27', '#3f547e', lemon][i];

        for (const s of [-1, 1]) {
            const armY = i === 3 ? top - 3 : top + 1 + s * (i - 3);
            line(dark, 3.8, x + 2 * s, 42, x + 4 * s, 50, x + 5 * s, 51);
            line(tone, 4, x + s * 1.3, top, x + s * 6, top + 2, x + s * 9, armY);
            disk(x + s * 9, armY, 1.65, '#efb780');
        }

        line(tone, 8 * scale, x, top - 1, x, 43);

        if (i % 2 === 0) {
            line(tone, 5, x - 5, 43, x + 5, 43);
        }

        disk(x, top - 4, 5.75 * scale, dark);
        disk(x, top - 3.6, 4.22 * scale, '#e7ab68');
        line(gold, 1.33, x - 3, top + 6, x + 3, top + 6);

        if (i === 3) {
            for (const s of [-1, 1]) {
                disk(x + 1.6 * s, top - 3.25, 0.84, dark);
            }
        }
    }

    line('#8b6954', 2, 0, 60, w, 60);
};

const panel = builder => {
    const {box, metal, matte} = builder;
    const tiles = buildSmaltMosaic(builder, 'gagarina-22', 108, 62, rainbow);

    const x = 0.373,
        y = 4.449;

    box(matte, 0xa0_97_84, x, y, 0.09, 5.568, 3.234, 0.137);
    builder.panel(tiles, 0xff_ff_ff, x, y, 0.166, 5.262, 3.021);

    for (const s of [-1, 1]) {
        box(metal, 0x99_8e_76, x, y + s * 1.658, 0.133, 5.572, 0.117, 0.225);
        box(matte, 0xc0_ad_8e, x + 2.722 * s, y, 0.102, 0.127, 3.286, 0.159);
    }

    builder.level(161);

    builder.line(
        metal,
        0x56_4f_45,
        [
            [-4.791, 3.06, 0.192],
            [-3.518, 3.046, 0.185],
            [-2.612, 2.638, 0.144],
            [3.286, 2.64, 0.148],
            [3.831, 3.557, 0.111],
            [4.766, 3.561, 0.154],
        ],
        0.039,
    );

    builder.level();
};

export const buildGagarina22RainbowSchool = (builder, building) => {
    const {box, metal, pose, ground} = builder;

    const loop = building.loops[0]
        .filter((_, i) => !(i % 2))
        .map((x, i) => builder.f.local(x * 0.1, building.loops[0][i * 2 + 1] * 0.1));

    const top = 7.398;

    buildArcadeShell(builder, loop, top, wall, (k, w) => {
        const blank = k === 0 || k === 4;
        const n = Math.max(Math.round(w / 3.081), 1);

        buildElevation(builder, {
            w,
            h: 3.37,
            base: 0.452,
            rows: 2,
            z: 0.064,
            color: wall,
            n,
            width: blank ? 0 : Math.min(w / n - 0.48, 1.893),
            height: 1.817,
            tile: wallFinish.whiteBrick,
            kind: wallStyle.transom,
            seed: k * 0.532,
        });

        box(builder.concrete, 0x98_78_67, 0, 0.209, 0.029, w, 0.627, 0.192);
        box(metal, 0xac_a5_9d, 0, 7.208, 0.058, w + 0.188, 0.272, 0.299);
        box(metal, 0x80_77_6d, 0, 7.385, 0.047, w + 0.224, 0.103, 0.371);

        if (k === 0) {
            panel(builder);
        }

        if (k === 2 || k === 6) {
            for (const s of [-1, 1]) {
                const x = s * w * 0.316;
                box(builder.matte, 0xad_a9_9a, x, 1.407, 0.458, 3.12, 3.017, 1.174);
                buildShowcaseBay(builder, x, 1.087, 2.554, 0.412, 1, 3, 1, white, 2.365);
                box(metal, pine, x, 3.022, 1.238, 3.56, 0.226, 2.719, 0, 0.065);
                buildStoop(builder, x, 1.117, 3.273, 0.419, 3);
            }
        }

        builder.level(180);

        for (const s of [-1, 1]) {
            const x = (w * 0.5 - 0.327) * s;

            builder.line(
                metal,
                0x94_96_95,
                [
                    [x, 7.218, 0.228],
                    [x, 6.927, 0.157],
                    [x, 0.494, 0.179],
                    [x, 0.269, 0.486],
                ],
                0.131,
                0.117,
                6,
            );
        }

        builder.level();
    });

    buildRooftopEquipment(builder, 45, 11, top, 1);
    builder.level(283);

    for (const [x, z, a, type] of leninaPlaygroundToys) {
        pose(x, ground(x, z), z, a, () => {
            if (type < 2) {
                buildPreschoolPlayShelter(builder, type ? 0x50_77_65 : 0xc1_51_35);
            } else if (type === 2) {
                buildPlaygroundArbour(builder);
            } else if (type === 3) {
                buildSpringRider(builder, 0.093, 1);
            } else {
                buildClimbingFrame(builder, 2);
            }
        });
    }

    builder.level();
};
