import {
    buildCondenser,
    buildRainPipe,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {random} from '../../../../core/planar.js';

const {PI} = Math,
    sides = [-1, 1];

const yellow = 0xde_b8_3f;
const mahogany = 0x98_30_44;
const white = 0xe6_e1_d3;
const ruby = 0x77_27_38;
const iron = 0x4c_49_46;
const sand = 0xc4_b7_9e;

const faces = [
    [-28.93, 29.63],
    [-28.87, 9.48],
    [-31.78, 9.48],
    [-31.8, 3.57],
    [-43.64, 3.52],
    [-43.66, -13.52],
    [-38.64, -13.48],
    [-38.66, -29.02],
    [-20.71, -29.01],
    [-20.75, 5.28],
    [-18.75, 5.24],
    [-18.69, 3.23],
    [-11.28, 3.2],
    [-11.32, 1.2],
    [-0.09, 1.19],
    [-0.11, 6.51],
    [8.71, 6.48],
    [8.75, 4.27],
    [7.45, 4.26],
    [7.38, -13.48],
    [-10.67, -13.49],
    [-10.63, -29.63],
    [30.48, -29.58],
    [30.45, 6.32],
    [43.59, 6.28],
    [43.66, 29.63],
];

const awning = (builder, x, y, z, w) => {
    const {box, metal, lamp} = builder;

    arch(builder, x, y, z + 1.492, w * 0.5, 1.423, {
        rise: 0.511,
        fill: 0,
        rim: iron,
        top: 0x70_62_4a,
        width: 0.052,
        flashing: 0.052,
    });

    for (const s of sides) {
        const u = x + w * 0.5 * s;
        box(metal, iron, u, y, z + 0.748, 0.069, 0.061, 1.526);
        builder.rod(metal, iron, [u, y + 0.519, z], [u, y, z + 1.439], 0.043, 0.044);
    }

    box(lamp, builder.light(0xff_ed_c2), x, y + 0.231, z + 0.638, 0.866, 0.067, 0.129);
};

const entrance = (builder, x, y, z, coffee = false) => {
    const {box, matte, metal} = builder;
    const w = coffee ? 1.989 : 2.178;

    buildShopBay(builder, x, z + 0.061, w, y + 0.105, 2.788, {
        n: 3,
        door: 1,
        frame: coffee ? iron : white,
        id: coffee ? 7 : 2,
        sill: 0,
        transom: 2.206,
    });

    box(builder.granite, sand, x, y - 0.102, z + 0.496, w + 0.435, 0.404, 0.998);

    if (coffee) {
        box(metal, 0x26_25_25, x, y + 3.073, z + 0.232, 2.904, 0.512, 0.627);

        buildChannelLetters(
            builder,
            'КОФЕБРА',
            x + 0.171,
            y + 3.076,
            z + 0.556,
            1.931,
            0.267,
            white,
            iron,
            0.043,
        );

        builder.orb(matte, 0xa8_4e_39, x - 1.071, y + 3.062, z + 0.568, 0.181, 0.18, 0.04, 10);
        builder.orb(matte, white, x - 1.071, y + 3.069, z + 0.597, 0.087, 0.103, 0.043, 9);

        for (const s of sides) {
            box(metal, iron, x + s * 1.168, y + 1.375, z + 0.254, 0.126, 2.791, 0.473);
        }

        box(matte, 0x50_39_32, x - 1.917, y + 0.638, z + 1.256, 0.779, 1.224, 0.117, 0.127, -0.119);
        box(matte, 0xe9_c6_9e, x - 1.917, y + 0.729, z + 1.351, 0.554, 0.755, 0.062, 0.127, -0.119);

        builder.panel(
            builder.letters('КОФЕ'),
            iron,
            x - 1.929,
            y + 0.728,
            z + 1.408,
            0.493,
            0.194,
            0.127,
            -0.119,
        );
    } else {
        awning(builder, x, y + 2.824, z + 0.085, w + 0.688);
    }
};

const corner = builder => {
    const {box, metal, matte} = builder;
    const width = 6.028;
    const h = 13.124;
    box(matte, mahogany, 0, 6.309, -2.083, width + 0.149, h + 0.476, 8.761);
    box(metal, iron, 0, h, -2.011, width + 0.354, 0.156, 9.079);
    box(matte, yellow, 0, h * 0.5, 2.281, width, h, 0.164);

    for (const s of sides) {
        const u = s * 1.393;

        buildShopBay(builder, u, 2.383, 2.097, 3.976, 4.132, {
            n: 2,
            id: 22,
            frame: white,
            sill: 0.114,
            transom: 2.216,
        });

        buildShopBay(builder, u, 2.383, 2.097, 9.185, 3.341, {
            n: 2,
            id: 7,
            frame: white,
            sill: 0.113,
            transom: 2.157,
        });

        buildCondenser(builder, -3.173, 11.816 + s * 0.571, 1.156, 1, 0.927);
    }

    addAddressPlate(builder, 'улица Дзержинского', '29', -1.576, 3.592, 2.387);
    entrance(builder, 0.799, -0.264, 2.35);
};

export const buildKostinoFactoryKitchen = builder => {
    const {box, metal, pose, matte} = builder;

    const wall = (i, w, base) => {
        const south = i === 24;
        box(matte, south ? mahogany : ruby, 0, -0.061, 0.014, w + 0.023, 1.134, 0.114);
        box(metal, white, 0, 8.753, 0.049, w + 0.113, 0.147, 0.194);
        box(metal, iron, 0, 9.344, 0.042, w + 0.226, 0.113, 0.265);

        if (i === 25) {
            pose(-7.365, 0, 0, 0, () => {
                const l = -28.923,
                    r = 25.577;

                const n = 10;
                const dx = (r - l) / n;

                for (let j = 0; j < n; j++) {
                    const x = l + (j + 0.5) * dx;

                    buildShopBay(builder, x, 0.062, dx - 1.029, 5.156, 3.167, {
                        n: 3,
                        id: j % 2 ? 7 : 19,
                        frame: white,
                        sill: 0.087,
                        transom: 1.55,
                    });

                    if (j === 1) {
                        entrance(builder, x, 0.187, 0.041);
                    } else {
                        buildShopBay(builder, x, 0.104, dx - 1.112, 0.483, 3.373, {
                            n: 3,
                            id: j === 2 ? 3 : 24,
                            frame: white,
                            sill: j === 4 ? 1.819 : 0.264,
                            transom: 1.626,
                            tint: 0xbb_c5_c6,
                        });
                    }

                    if (j % 4 === 2) {
                        buildRainPipe(builder, x + dx * 0.5, 8.878, 0.222);
                    }

                    if (j === 0 || j === 5 || j === 7) {
                        buildCondenser(builder, x + dx * 0.27, 4.516, 0.093);
                    }
                }

                pose(28.677, 0, 0, 0, () => corner(builder));
                box(matte, mahogany, 37.658, 9.891, -0.09, 12.027, 3.382, 0.239);
                box(metal, iron, 37.684, 11.626, -0.113, 12.208, 0.153, 0.683);
                box(matte, mahogany, 37.682, 0.195, 0.093, 12.088, 1.656, 0.124);

                for (let k = 0; k < 2; k++) {
                    for (let row = 0; row < 2; row++) {
                        buildShopBay(
                            builder,
                            34.133 + k * 4.144,
                            0.164,
                            3.141,
                            1.08 + row * 4.481,
                            2.595,
                            {n: 3, id: row ? 1 : 7, frame: white, sill: 0.162, transom: 1.791},
                        );
                    }
                }

                buildCondenser(builder, 35.04, 5.168, 0.171, 1, 0.942);
                entrance(builder, 41.823, -0.379, 0.188, true);
            });

            return;
        }

        if (i === 24) {
            box(matte, mahogany, 11.408, 10.278, -0.126, 0.529, 2.662, 0.402);
            box(matte, mahogany, 0, 9.941, -0.099, w, 2.973, 0.286);
        }

        if (w < 2.536) {
            return;
        }

        const n = Math.max(1, Math.round(w / 4.871));

        buildElevation(builder, {
            w,
            n,
            z: 0.089,
            base: 0.577,
            h: 4.091,
            width: (w / n) * 0.706,
            height: 2.466,
            rows: 2,
            seed: 0.491 + i * 0.154,
            color: yellow,
            tile: wallFinish.render,
            kind: wallStyle.ribbon,
        });

        if (w > 12.337) {
            buildRainPipe(builder, -w * 0.5 + 0.303, 9.3, 0.194);
        }

        if (w > 17.423) {
            buildCondenser(builder, w * 0.234, 5.091, 0.134, 1, 0.949);

            if (!south) {
                entrance(builder, w * 0.5 - (w * 0.5) / n, base, 0.198);
            }
        }
    };

    buildArcadeShell(builder, faces, 9.423, yellow, wall, iron);

    for (const x of [-19.223, 8.972, 22.128]) {
        box(builder.concrete, 0xa4_9d_90, x, 10.051, 21.242, 1.784, 1.326, 1.221);
        box(metal, iron, x, 10.716, 21.242, 1.904, 0.154, 1.493);
    }
};

// the south wall and short returns are left standing behind the fence
export const buildKostinoCommuneRuins = builder => {
    const {box, matte, pose} = builder;
    const rnd = random(873_612);

    const remnant = (x, z, w, a, height) => {
        const n = Math.max(1, Math.round(w / 3.37)),
            span = w / n;

        pose(x, 0, z, a, () => {
            const u = span * 0.499;

            for (let j = 0; j < n; j++) {
                const mid = span * (j + 0.5 - n * 0.5);
                const y = height * (0.527 + 0.473 * rnd());
                const brick = [0x8e_58_41, 0x73_53_46, 0x93_51_3a, 0x80_52_41][j % 4];
                box(builder.brick, brick, mid, 0, 0, span + 0.052, 1.969, 0.734);

                box(
                    builder.brick,
                    brick,
                    mid - u + 0.844,
                    (y + 0.668) * 0.5,
                    0,
                    1.747,
                    y - 0.655,
                    0.687,
                );

                if (y > 3.013) {
                    box(builder.brick, brick, mid, y - 0.172, 0, span + 0.045, 0.495, 0.697);
                }

                if (j % 3 === 0) {
                    box(
                        matte,
                        0x99_93_89,
                        mid - u + 0.911,
                        y * 0.541,
                        0.37,
                        1.464,
                        y * 0.648,
                        0.061,
                    );
                }

                for (let k = 0; k < 4; k++) {
                    const edge = mid - u + 0.278 + k * 0.413;
                    const h = 0.077 + rnd() * 0.396;
                    box(matte, brick, edge, y + h * 0.437, 0, 0.417, h, 0.61);
                }
            }
        });
    };

    remnant(0, 9.587, 64.22, 0, 4.581);
    remnant(-27.963, 6.183, 7.263, -PI * 0.5, 3.468);
    remnant(24.213, 1.003, 15.419, PI * 0.5, 4.745);
    remnant(-8.234, -4.883, 10.673, 0, 2.133);
    builder.level(316);

    for (let i = 0; i < 115; i++) {
        const x = (rnd() - 0.5) * 60,
            z = (rnd() - 0.5) * 17;

        box(
            matte,
            i % 3 ? 0x8c_66_51 : 0x83_81_7b,
            x,
            builder.ground(x, z) + 0.085,
            z,
            0.279 + rnd() * 0.726,
            0.198 + rnd() * 0.29,
            0.407,
            rnd() * PI,
            0.367,
            0.153,
        );
    }

    builder.level();
};
