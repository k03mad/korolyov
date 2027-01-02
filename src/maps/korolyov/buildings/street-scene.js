import {buildGarageRows} from '../../../city/architecture/garage-rows.js';
import {buildCyclePathFittings} from '../../../city/furniture/cycle-path.js';
import {buildNoiseBarriers} from '../../../city/infrastructure/noise-barriers.js';
import {buildShopfront} from '../../../city/shops/window-displays.js';
import {createStreetBuilder} from '../../../city/street-scene.js';
import {buildDistantTrees} from '../../../city/vegetation/distant-trees.js';
import {createRoadsideMeadows} from '../terrain/roadside-meadows.js';

import {customBuildingIds} from './footprints.js';
import {getStreetFacingWalls} from './street-frontages.js';

const iron = 0x46_52_5e;
const cream = 0xd6_c4_a4;
const grey = 0x96_99_93;
const stone = 0xb3_a9_9a;

const frame = 0xce_c9_bb,
    slate = 0x3e_45_48,
    wall = 0x68_6b_67;

const equipment = [
    [0x32_74_8e, 0xd6_ac_53, 0xae_49_34],
    [0xbd_42_2f, 0x24_a4_b4, 0xe6_9d_27],
    [0xcb_5d_31, 0xc0_ad_73, 0x31_86_40],
    [0x28_63_47, 0xde_b1_71, 0x70_53_49],
    [0x53_92_94, 0x90_56_a4, 0xc2_c5_38],
];

const tones = [0x49_59_48, 0x53_5f_68, 0x63_4d_46, 0x60_61_5b, 0x73_43_2f, 0x39_69_54];

export const buildStreetDetails = (world, cityData, pool, handles, lights) => {
    const {registry, land} = cityData;
    const updateSkyline = buildDistantTrees(world, registry, pool.trees.item.material.map);
    const meadow = createRoadsideMeadows(world, cityData);
    const furniture = buildCyclePathFittings(world, pool);
    const noise = buildNoiseBarriers(pool);
    const draw = createStreetBuilder(pool, handles);
    const {orient, part, panel} = draw;
    const workshops = buildGarageRows(cityData, pool, draw);

    const direction = (b, m) => {
        const {high, face} = b;
        orient(b);
        world.damage.parts.open(b.body);
        const through = face === 'deadRight';
        const give = face === 'giveWay';
        const fork = face === 'splitThree';

        const h = high - (give ? 0.216 : 0.503),
            k = fork ? 0.572 : 0;

        const post = u => {
            part('rod', 0x96_99_9a, u, h * 0.5, 0, 0.074, h + 0.094, 0.074);

            if (m < 94 ** 2) {
                part('rod', 0x71_77_7c, u, 0.11, 0, 0.128, 0.241, 0.128);

                for (const y of [h - 0.168, h + 0.198]) {
                    part('rod', 0x5c_63_66, u, y, 0, 0.094, 0.053, 0.094);
                    part('trim', grey, u, y, 0.034, 0.291, 0.042, 0.034);
                }
            }
        };

        post(-k);

        if (fork) {
            post(k);
        }

        if (give) {
            panel(face, 0, h - 0.291, 0.065, 1.083, 1.083);
            panel('triangleBack', 0, h - 0.291, -0.059, 1.083, 1.083, Math.PI);
        } else if (!fork) {
            panel('priority', 0, h, 0.067, 1.068, 1.068);
            panel('priorityBack', 0, h, -0.052, 1.069, 1.069, Math.PI);
        }

        if (fork || through) {
            const t = through ? h - 1.024 : h;
            const width = fork ? 1.794 : 0.822;
            const height = fork ? 1.041 : 0.922;
            part('steel', grey, 0, t, 0.039, width, height, 0.032);
            panel(face, 0, t, 0.064, width, height);
        }

        world.damage.parts.close(b.body);
    };

    const humpSign = p => {
        world.damage.parts.open(p.body);
        orient(p);
        const single = p.advance ? 3.726 : 3.156;
        const height = p.mainRoad ? 3.938 : single;
        part('rod', grey, 0, height * 0.5, 0, 0.074, height, 0.074);

        if (p.mainRoad) {
            panel('priority', 0, 3.823, 0.067, 0.948, 0.948);
            panel('priorityBack', 0, 3.823, -0.052, 0.949, 0.949, Math.PI);
        }

        if (p.warningOnly) {
            panel('unevenRoad', 0, 2.836, 0.046, 0.973, 0.973);
            panel('triangleBack', 0, 2.836, -0.042, -0.973, -0.973, Math.PI);
        } else if (p.advance) {
            part('rod', 0x90_98_97, 0, 2.517, 0, 0.782, 0.068, 0.782, 0, Math.PI * 0.5);
            panel(p.slow ? 'km20' : 'km30', 0, 2.517, 0.061, 0.799, 0.799);
            panel('unevenRoad', 0, 3.377, 0.046, 0.986, 0.986);
            panel('triangleBack', 0, 3.377, -0.042, -0.986, -0.986, Math.PI);
        } else {
            if (p.fluorescent) {
                part('steel', 0x90_98_97, 0, 2.858, -0.016, 0.913, 0.913, 0.072);
                part('trim', 0xdd_e8_41, 0, 2.858, 0.025, 0.909, 0.909, 0.021);
            } else {
                part('steel', 0x90_98_97, 0, 2.858, 0, 0.756, 0.753, 0.089);
            }

            panel('speedTable', 0, 2.858, 0.053, 0.752, 0.752);

            if (p.schoolLimit) {
                if (p.limitBoard) {
                    part('steel', 0x90_98_97, 0, 1.898, -0.016, 0.913, 0.913, 0.072);
                    part('trim', 0xdd_e8_41, 0, 1.898, 0.025, 0.909, 0.909, 0.021);
                    panel('km20', 0, 1.898, 0.053, 0.752, 0.752);
                } else {
                    part('rod', grey, 0, 2.133, 0, 0.628, 0.061, 0.628, 0, Math.PI * 0.5);
                    panel('km20', 0, 2.133, 0.063, 0.661, 0.661);
                }
            }
        }

        for (const h of p.advance ? [2.38, 2.688, 3.172, 3.407] : [2.62, 3.081]) {
            part('rod', 0x66_69_6b, 0, h, 0, 0.096, 0.037, 0.096);
            part('trim', 0x77_7e_81, 0, h, -0.048, 0.25, 0.033, 0.031);
        }

        world.damage.parts.close(p.body);
    };

    const zebra = p => {
        world.damage.parts.open(p.body);
        orient(p, p.a + (p.side > 0 ? 0 : Math.PI));

        if (p.turnOnly) {
            part('rod', grey, 0, 2.218, 0, 0.076, 4.478, 0.076);
            part('rod', 0x90_98_97, 0, 3.349, 0, 0.812, 0.062, 0.812, 0, Math.PI * 0.5);
            panel('turnRight', 0, 3.349, 0.067, 0.844, 0.844);
            panel('giveWay', 0, 4.218, 0.069, 1.043, 1.043);
            panel('triangleBack', 0, 4.218, -0.059, 1.043, 1.043, Math.PI);

            for (const h of [3.213, 3.548, 4.149, 4.504]) {
                part('trim', 0x67_68_63, 0, h, -0.046, 0.352, 0.039, 0.037);
                part('rod', 0x77_7e_81, 0, h, 0, 0.101, 0.05, 0.101);
            }
        } else if (p.overhead) {
            part('rod', grey, 0, 3.555, 0, 0.203, 7.218, 0.203);
            part('rod', grey, 0, 1.392, 0, 0.277, 2.973, 0.277);
            part('steel', grey, -1.277, 7.225, 0, 0.143, 0.168, 2.673, Math.PI * 0.5, -0.081);
            part('steel', grey, -4.289, 7.342, 0, 3.404, 0.141, 0.129);
            part('steel', grey, -0.984, 6.615, 0, 0.112, 0.106, 2.249, Math.PI * 0.5, -0.521);
            part('rod', grey, -5.736, 7.139, 0, 0.103, 0.515, 0.103);
            part('steel', 0x97_9e_99, -5.736, 6.589, 0, 1.073, 1.073, 0.117);
            panel('cross', -5.736, 6.589, 0.071, 1.079, 1.079);
        } else {
            part('rod', grey, 0, 1.805, 0, 0.076, 3.713, 0.076);
        }

        if (p.giveWay || p.mainRoad) {
            part('rod', grey, 0, 4.031, 0, 0.076, 0.933, 0.076);
            panel(p.mainRoad ? 'priority' : 'giveWay', 0, 4.218, 0.069, 1.043, 1.043);

            panel(
                p.mainRoad ? 'priorityBack' : 'triangleBack',
                0,
                4.218,
                -0.059,
                1.043,
                1.043,
                Math.PI,
            );
        }

        if (p.beacon) {
            part('rod', grey, 0, 4.189, 0, 0.075, 1.292, 0.075);
            part('steel', iron, 0, 3.943, 0, 0.328, 0.362, 0.415);

            for (const s of [-1, 1]) {
                part('rod', 0xff_a3_1f, 0, 3.941, 0.217 * s, 0.233, 0.033, 0.233, 0, Math.PI / 2);
                part('trim', iron, 0, 4.104, s * 0.244, 0.323, 0.043, 0.173);
            }

            part('steel', grey, 0, 4.721, 0, 0.954, 0.633, 0.054, 0, -0.397);
            part('steel', 0x37_4a_5d, 0, 4.736, 0.031, 0.912, 0.595, 0.037, 0, -0.397);
        }

        const base = p.turnOnly ? 2.425 : 3.222;
        part('steel', 0x97_9e_99, 0, base, 0, 0.934, 0.934, 0.107);
        panel('cross', 0, base, 0.063, p.left ? -0.937 : 0.937, 0.937);
        panel('cross', 0, base, -0.063, p.left ? 0.937 : -0.937, 0.937, Math.PI);
        world.damage.parts.close(p.body);
    };

    const mast = (p, d) => {
        const {h, side} = p;
        orient(p);
        part('rod', grey, 0, h * 0.5, 0, 0.343, h + 2.063, 0.345);
        part('steel', iron, -side * 2.166, h, 0, 4.671, 0.122, 0.153);

        if (d > 187 ** 2) {
            return;
        }

        part(
            'steel',
            slate,
            -side * 1.39,
            h - 0.572,
            0,
            0.085,
            0.084,
            3.126,
            Math.PI * 0.5,
            -side * 0.375,
        );

        part('steel', slate, -side * 3.646, h - 0.416, 0, 0.054, 0.78, 0.063);
        part('trim', slate, 0, 1.139, 0, 0.394, 2.467, 0.392);
        part('trim', frame, 0, 2.387, 0, 0.378, 0.155, 0.38);

        for (let i = 0; i < 4; i++) {
            part('steel', 0x56_35_2c, -side * 3.646, h - 0.154 - i * 0.121, 0, 0.223, 0.071, 0.224);
        }
    };

    const garden = (building, m) => {
        const {style, h, l, pitch, side} = building;
        const wood = style === 7;
        const hedge = style === 4 || style === 11;
        const t = building.tint ?? 0;

        const col = wood
            ? [0xa7_84_61, 0xb7_ac_94, 0x73_54_47, 0x55_73_66][t % 4]
            : [0x39_55_4d, 0x60_34_32, 0x49_47_4b, 0x47_3b_3a, 0x62_64_5c, 0x46_52_5b][t % 6];

        if (hedge) {
            const size = h + 0.231;
            const leaf = 0x38_4f_25;
            part('trim', leaf, 0, h * 0.314, 0, 0.527, h * 0.671, l - 0.246, 0, pitch);

            if (m < 114 ** 2) {
                const n = Math.max(1, Math.round(l / 2.33));
                const s = Math.sin(building.a);
                const c = Math.cos(building.a);

                for (let i = 0; i < n; i++) {
                    const d = ((i + 0.5 - n * 0.5) * l) / n;
                    const x = building.x - d * s;
                    const z = building.z + d * c;
                    const y = land(x, z) - 0.084;
                    const a = building.a + Math.PI * 0.5;
                    const span = (l / n + 0.503) / size;

                    for (const k of [-0.361, 0.361]) {
                        pool.beds.patch(
                            x + k * c,
                            y,
                            z + k * s,
                            a,
                            0,
                            size,
                            0xc0_c7_a2,
                            span,
                            false,
                        );
                    }

                    if (m < 70 ** 2) {
                        pool.beds.patch(
                            x,
                            y,
                            z,
                            building.a,
                            0,
                            size,
                            0xb7_bd_98,
                            1.047 / size,
                            false,
                        );

                        if (!i || i === n - 1) {
                            const gardenDepth = (i ? 1 : -1) * l * 0.484;

                            pool.beds.patch(
                                building.x - gardenDepth * s,
                                building.y - 0.131 - gardenDepth * pitch,
                                building.z + gardenDepth * c,
                                building.a,
                                0,
                                size,
                                0xb4_be_94,
                                1.16 / size,
                                false,
                            );
                        }
                    }
                }
            }
        } else {
            const pale = wood ? 0x92_67_4e : 0x8e_87_80;

            if (!wood || m > 68 ** 2) {
                part('bulk', col, 0, h * 0.439, 0, 0.117, h * 1.133, l + 0.03, 0, pitch);
            }

            part('trim', pale, 0, h - 0.039, 0, 0.151, 0.093, l + 0.102, 0, pitch);

            if (m < 127 ** 2) {
                part(
                    'trim',
                    wood ? 0x61_47_38 : 0x76_6d_68,
                    0,
                    h * 0.213,
                    0,
                    0.127,
                    0.112,
                    l + 0.017,
                    0,
                    pitch,
                );

                const n = Math.round(l / 3.684);

                for (let i = 1; i < n; i++) {
                    const d = l * (i / n - 0.5);

                    part(
                        'trim',
                        wood ? 0x72_58_3e : 0x7d_68_5e,
                        0,
                        h * 0.47 - d * pitch,
                        d,
                        0.213,
                        h * 1.177,
                        0.208,
                    );
                }
            }

            if (m < (wood ? 68 : 48) ** 2) {
                const n = Math.floor(l / (wood ? 0.253 : 0.326));
                const tint = wood ? col : 0x36_35_34;

                for (let i = 0; i < n; i++) {
                    const d = ((i + 0.5) / n - 0.5) * l;

                    part(
                        'trim',
                        tint,
                        0,
                        h * 0.489 - d * pitch,
                        d,
                        wood ? 0.111 : 0.146,
                        h * 1.006,
                        wood ? 0.187 : 0.046,
                    );
                }
            }
        }

        if (style === 11 || m > 129 ** 2) {
            return;
        }

        for (const dir of [-1, 1]) {
            const x = -dir * l * 0.5;
            const y = h - x * pitch;
            const brick = !wood && !hedge && t % 2 === 0;

            part(
                'trim',
                brick ? 0x85_58_46 : iron,
                0,
                h * 0.478 - x * pitch,
                x,
                brick ? 0.344 : 0.164,
                h * 1.226,
                brick ? 0.333 : 0.173,
            );

            part(
                'trim',
                0x47_45_43,
                0,
                y + 0.144,
                x,
                brick ? 0.397 : 0.199,
                0.116,
                brick ? 0.389 : 0.232,
            );

            if (!building.door || dir !== building.gate) {
                continue;
            }

            const a = side * Math.PI * 0.5;
            const d = hedge ? 0.514 : 0.243;
            part('trim', iron, 0, y + 0.248, x, 0.137, 0.546, 0.142);
            part('trim', 0x24_55_81, -side * d, y - 0.232, x + 0.371 * dir, 0.258, 0.373, 0.459);
            part('trim', 0x21_30_47, -side * d, y - 0.05, x + 0.371 * dir, 0.292, 0.097, 0.529);

            if (building.number) {
                part('trim', 0x23_3d_52, 0, y + 0.378, x, 0.21, 0.537, 0.542);
                panel(`dom:${building.number}`, -side * 0.115, y + 0.379, x, 0.506, 0.502, a);
            }
        }
    };

    const fence = (b, m) => {
        const {style: t, h, l, pitch} = b;
        orient(b);

        if (t === 21) {
            const {tint} = b;

            for (const sign of [-1, 1]) {
                const z = sign * l * 0.5;
                part('steel', tint, 0, h * 0.47 - z * pitch, z, 0.088, h + 0.138, 0.09);
            }

            for (const y of [0.102, h - 0.439, h - 0.025]) {
                part('steel', tint, 0, y, 0, 0.043, 0.037, l + 0.009, 0, pitch);
            }

            if (m < 147 ** 2) {
                pool.pickets.put(
                    tint,
                    b.x,
                    b.y + (h - 0.308) * 0.5,
                    b.z,
                    l - 0.051,
                    h - 0.518,
                    l - 0.051,
                    b.a,
                    0,
                    0,
                    0,
                    0,
                    pitch,
                );

                for (const sign of [-1, 1]) {
                    const z = sign * (l * 0.5 - 0.209);

                    part(
                        'steel',
                        tint,
                        0,
                        h - 0.232 - sign * 0.104,
                        0,
                        0.026,
                        0.029,
                        l - 0.42,
                        0,
                        pitch,
                    );

                    part('steel', tint, 0, h - 0.233 - z * pitch, z, 0.03, 0.225, 0.031);
                }
            }

            return;
        }

        // две трубы на оцинкованных стойках у школьных переходов
        if (t === 20) {
            for (const y of [h - 0.05, h * 0.481]) {
                part('steel', b.tint, 0, y, 0, 0.041, 0.041, l + 0.009, 0, pitch);
            }

            for (const d of [-l * 0.5, l * 0.5]) {
                part('rod', b.tint, 0, h * 0.459 - d * pitch, d, 0.06, h * 1.116, 0.06);

                if (m < 60 ** 2) {
                    part('trim', 0xde_e1_d7, 0, h - 0.05 - d * pitch, d, 0.104, 0.084, 0.095);
                }
            }

            return;
        }

        if (t === 19) {
            const fenceCream = 0xf6_f4_ea;
            const x = -l * 0.5;
            const py = -x * pitch;
            part('bulk', fenceCream, 0, 0.131, 0, 0.324, 0.636, l + 0.026, 0, pitch);
            part('bulk', fenceCream, 0, h * 0.464 + py, x, 0.399, h + 0.478, 0.414);
            part('steel', b.tint, 0, 0.548, 0, 0.042, 0.063, l + 0.014, 0, pitch);
            part('steel', b.tint, 0, h - 0.196, 0, 0.051, 0.056, l + 0.016, 0, pitch);

            if (m < 208 ** 2) {
                pool.ironwork.put(
                    b.tint,
                    b.x,
                    b.y + 0.543 + (h - 0.573) * 0.5,
                    b.z,
                    l,
                    h - 0.573,
                    l,
                    b.a,
                    0,
                    0,
                    0,
                    0,
                    pitch,
                );
            }

            if (m < 122 ** 2) {
                part('trim', 0xc3_b8_9e, 0, h + 0.219 + py, x, 0.522, 0.087, 0.522);
                part('trim', 0xca_c6_b9, 0, 0.433, 0, 0.372, 0.062, l + 0.026, 0, pitch);
            }

            return;
        }

        if (t === 18) {
            const post = 0x34_35_35,
                x = -l * 0.5;

            part('steel', post, 0, h * 0.48 - x * pitch, x, 0.13, h + 0.315, 0.128);
            part('steel', post, 0, h * 0.141, 0, 0.053, 0.069, l + 0.013, 0, pitch);
            part('steel', post, 0, h * 0.888, 0, 0.046, 0.054, l + 0.016, 0, pitch);

            if (m < 198 ** 2) {
                pool.parkRailings.put(
                    0xff_ff_ff,
                    b.x,
                    b.y + h * 0.5 + 0.047,
                    b.z,
                    l,
                    h - 0.068,
                    l,
                    b.a,
                    0,
                    0,
                    0,
                    0,
                    pitch,
                );
            }

            if (m < 92 ** 2) {
                part('trim', 0x44_44_42, 0, h + 0.104 - x * pitch, x, 0.192, 0.092, 0.182);
                part('trim', 0x6a_6b_63, 0, 0.077 - x * pitch, x, 0.269, 0.282, 0.252);
            }

            return;
        }

        if (t === 17) {
            part('bulk', b.tint, 0, h * 0.447, 0, 0.094, h * 1.081, l + 0.012, 0, pitch);
            part('steel', 0x52_5b_54, 0, h - 0.031, 0, 0.116, 0.067, l + 0.023, 0, pitch);

            part(
                'steel',
                0x39_46_3d,
                0,
                h * 0.447 + l * 0.5 * pitch,
                -l * 0.5,
                0.118,
                h * 1.169,
                0.107,
            );

            if (m < 81 ** 2) {
                const n = Math.max(1, Math.round(l / 0.182));

                for (let i = 0; i < n; i++) {
                    part(
                        'trim',
                        b.tint,
                        0,
                        h * 0.467 + (l * 0.5 - ((i + 0.5) * l) / n) * pitch,
                        ((i + 0.5 - n * 0.5) * l) / n,
                        0.138,
                        h * 1.012,
                        0.077,
                    );
                }
            }

            return;
        }

        if (t === 16) {
            part('bulk', 0xc6_97_5b, 0, h * 0.439, 0, 0.187, h * 1.044, l + 0.05, 0, pitch);
            part('trim', 0x88_60_47, 0, h - 0.115, 0, 0.284, 0.178, l + 0.042, 0, pitch);

            if (m > 157 ** 2) {
                return;
            }

            part(
                'trim',
                0xb2_7b_44,
                0,
                h - 1.231 - l * 0.5 * pitch,
                l * 0.5,
                0.34,
                h + 0.119,
                0.354,
            );

            part('steel', 0x66_61_5b, 0, h - 0.031, 0, 0.334, 0.069, l + 0.088, 0, pitch);
            part('trim', 0x90_74_53, 0, 0.107, 0, 0.254, 0.317, l + 0.033, 0, pitch);

            if (m < 94 ** 2) {
                pool.ironwork.put(
                    0x5c_55_4e,
                    b.x,
                    b.y + h + 0.234,
                    b.z,
                    l,
                    0.427,
                    l,
                    b.a,
                    0,
                    0,
                    0,
                    0,
                    pitch,
                );

                part('steel', 0x65_5b_50, 0, h + 0.427, 0, 0.047, 0.044, l + 0.017, 0, pitch);

                for (let k = 1; k < 11; k++) {
                    part(
                        'trim',
                        0xc0_95_5d,
                        0,
                        k * 0.177 + 0.181,
                        0,
                        0.198,
                        0.012,
                        l + 0.043,
                        0,
                        pitch,
                    );
                }
            }

            return;
        }

        if (t === 15) {
            world.damage.parts.open(b.body);
            part('steel', b.tint, 0, h - 0.038, 0, 0.052, 0.054, l - 0.191, 0, pitch);

            for (const s of [-1, 1]) {
                const v = s * (l * 0.5 - 0.089);
                part('rod', b.tint, 0, h * 0.467 - v * pitch, v, 0.053, h - 0.038, 0.053);

                if (m < 60 ** 2) {
                    part('rod', 0x6a_6d_68, 0, 0.106 - v * pitch, v, 0.074, 0.246, 0.074);
                    part('rod', 0xe8_e5_d9, 0, h - 0.132 - v * pitch, v, 0.056, 0.046, 0.056);
                }
            }

            world.damage.parts.close(b.body);
            return;
        }

        if (t === 14) {
            const fenceCream = 0xcd_b5_79;
            part('bulk', fenceCream, 0, h * 0.466, 0, 0.127, h * 1.086, l + 0.025, 0, pitch);
            part('steel', 0x9c_85_4c, 0, h - 0.028, 0, 0.162, 0.126, l + 0.094, 0, pitch);

            part(
                'trim',
                0xc4_a8_6d,
                0,
                h * 0.467 + l * 0.5 * pitch,
                -l * 0.5,
                0.236,
                h * 1.103,
                0.155,
            );

            if (m < 94 ** 2) {
                part('trim', 0x89_85_7b, 0, 0.072, 0, 0.238, 0.323, l + 0.042, 0, pitch);
                part('trim', 0xd3_bd_7a, 0, h * 0.494, 0, 0.153, h, 0.094);

                for (let i = 1; i <= 5; i++) {
                    part('trim', 0xc9_ae_71, 0, i * 0.443, 0, 0.168, 0.029, l + 0.065, 0, pitch);
                }
            }

            return;
        }

        if (t === 13) {
            const {tint} = b;
            part('steel', tint, 0, h * 0.5 + l * 0.5 * pitch, -l * 0.5, 0.074, h + 0.158, 0.073);
            part('steel', tint, 0, h - 0.039, 0, 0.043, 0.039, l + 0.011, 0, pitch);

            if (m < 153 ** 2) {
                pool.pickets.put(
                    tint,
                    b.x,
                    b.y + h * 0.5 + 0.066,
                    b.z,
                    l - 0.078,
                    h - 0.161,
                    l - 0.078,
                    b.a,
                    0,
                    0,
                    0,
                    0,
                    pitch,
                );

                part('steel', tint, 0, 0.139, 0, 0.035, 0.034, l - 0.021, 0, pitch);
            }

            return;
        }

        if (t === 12) {
            part('steel', b.tint, 0, h * 0.5 + l * 0.5 * pitch, -l * 0.5, 0.073, h + 0.165, 0.077);

            if (m < 114 ** 2) {
                pool.meshwork.put(
                    b.tint,
                    b.x,
                    b.y + h * 0.5 + 0.062,
                    b.z,
                    l,
                    h - 0.124,
                    l,
                    b.a,
                    0,
                    0,
                    0,
                    0,
                    pitch,
                );

                for (const y of [0.264, h - 0.217]) {
                    part('steel', b.tint, 0, y, 0, 0.03, 0.021, l + 0.008, 0, pitch);
                }
            }

            return;
        }

        if (t === 10) {
            const {tint} = b;
            part('steel', tint, 0, h * 0.5 + l * 0.5 * pitch, -l * 0.5, 0.062, h + 0.092, 0.062);

            for (const y of [0.123, h - 0.057]) {
                part('steel', tint, 0, y, 0, 0.033, 0.031, l + 0.023, 0, pitch);
            }

            if (m < 114 ** 2) {
                part('steel', tint, 0, h + 0.053 + l * 0.5 * pitch, -l * 0.5, 0.078, 0.035, 0.078);

                pool.ironwork.put(
                    tint,
                    b.x,
                    b.y + h * 0.5 + 0.031,
                    b.z,
                    l,
                    h - 0.181,
                    l,
                    b.a,
                    0,
                    0,
                    0,
                    0,
                    pitch,
                );
            }

            return;
        }

        if (t === 9) {
            for (const y of [0.109, h - 0.063]) {
                part('steel', b.tint, 0, y, 0, 0.032, 0.036, l + 0.034, 0, pitch);
            }

            for (const sign of [-1, 1]) {
                part(
                    'steel',
                    b.tint,
                    0,
                    h * 0.439 - sign * pitch * l * 0.5,
                    sign * l * 0.5,
                    0.054,
                    h * 1.133,
                    0.054,
                );
            }

            if (m < 94 ** 2) {
                for (const y of [0.248, h - 0.216]) {
                    part('steel', b.tint, 0, y, 0, 0.025, 0.023, l, 0, pitch);
                }

                for (let i = -1; i <= 1; i++) {
                    part(
                        'steel',
                        b.tint,
                        0,
                        h * 0.437 - i * pitch * l * 0.25,
                        i * l * 0.25,
                        0.026,
                        h * 0.686,
                        0.026,
                    );
                }
            }

            return;
        }

        if (t === 6) {
            const clay = 0x9c_5e_47;
            part('bulk', clay, 0, 0.341, 0, 0.398, 0.797, l + 0.062, 0, pitch);
            part('steel', iron, 0, h - 0.245, 0, 0.076, 0.084, l + 0.068, 0, pitch);
            part('bulk', clay, 0, h * 0.491 + l * 0.5 * pitch, -l * 0.5, 0.576, h * 1.268, 0.566);
            part('steel', slate, 0, h * 1.117 + l * 0.5 * pitch, -l * 0.5, 0.693, 0.17, 0.771);

            if (m < 114 ** 2) {
                const n = Math.max(2, Math.round(l / 0.154));

                for (let i = 0; i < n; i++) {
                    const d = -l * 0.5 + ((i + 0.5) * l) / n;
                    part('steel', iron, 0, 1.437 - d * pitch, d, 0.042, 1.618, 0.034);
                }
            }

            return;
        }

        if (t === 3) {
            part('trim', slate, 0, h * 0.108, 0, 0.149, 0.227, l + 0.078, 0, pitch);
            part('steel', iron, 0, h - 0.19, 0, 0.103, 0.106, l + 0.068, 0, pitch);
            part('trim', frame, 0, h * 0.504 + l * 0.5 * pitch, -l * 0.5, 0.356, h * 1.179, 0.349);

            if (m < 94 ** 2) {
                const n = Math.max(2, Math.round(l / 0.262));

                for (let i = 0; i < n; i++) {
                    const d = -l * 0.5 + ((i + 0.5) * l) / n;
                    part('steel', slate, 0, h * 0.532 - d * pitch, d, 0.047, h * 0.861, 0.061);
                }
            }

            return;
        }

        if (t === 4 || t === 7 || t === 8 || t === 11) {
            return garden(b, m);
        }

        const getTint = () => {
            if (t === 2) {
                return 0xa9_a4_99;
            }

            return t === 1 ? 0x78_4c_38 : 0x49_61_56;
        };

        const col = b.tint ?? getTint();
        part('bulk', col, 0, h * 0.459, 0, 0.109, h * 1.103, l + 0.067, 0, pitch);

        if (m > 132 ** 2) {
            return;
        }

        part(
            'trim',
            t === 1 ? 0x4c_3b_39 : 0x9a_9f_9e,
            0,
            h - 0.021,
            0,
            0.153,
            0.102,
            l + 0.116,
            0,
            pitch,
        );

        part(
            'trim',
            t === 2 ? 0xc0_bc_ae : 0x34_3d_3a,
            0,
            h * 0.459 + l * 0.25 * pitch,
            -l * 0.5,
            0.194,
            h * 1.176 + l * 0.5 * pitch,
            0.186,
        );

        if (m > 64 ** 2) {
            return;
        }

        if (t === 2) {
            part('trim', b.tint || wall, 0, 0.324, 0, 0.181, 0.126, l + 0.01, 0, pitch);

            for (let i = 0; i < 5; i++) {
                const d = (i - 2) * l * 0.2;
                part('trim', b.tint || 0x97_96_8e, 0, 1.16 - pitch * d, d, 0.141, 1.312, 0.104);
            }
        } else {
            const n = Math.max(1, Math.floor(l / 0.386));

            for (let i = 0; i < n; i++) {
                const d = ((i + 0.5) / n - 0.5) * l;

                part(
                    'trim',
                    t === 1 ? 0x64_3e_30 : 0x36_4b_45,
                    0,
                    h * 0.46 - pitch * d,
                    d,
                    0.137,
                    h * 1.018,
                    0.043,
                );
            }
        }
    };

    const cottage = (building, h, rise, m) => {
        const l = building.l * 0.5,
            u = building.w * 0.5;

        const fascia = building.seed < 0.52 ? 0xd4_d3_ca : 0x5f_62_5e;
        const drain = building.seed < 0.22 ? 0xb7_bb_b9 : 0x50_54_56;
        const gable = building.roof === 2;
        const hip = gable ? 0 : Math.min(u, l * 0.79);

        part(
            'trim',
            drain,
            0,
            h + rise + 0.02,
            0,
            Math.max(0.18, building.w - 2 * hip) + 0.362,
            0.161,
            0.253,
        );

        for (const dir of [-1, 1]) {
            part('trim', fascia, 0, h - 0.172, dir * (l + 0.213), building.w + 0.547, 0.178, 0.166);

            if (gable) {
                for (const half of [-1, 1]) {
                    const pitch = half * Math.atan2(rise, l);

                    part(
                        'trim',
                        fascia,
                        dir * (u + 0.067),
                        h + rise * 0.5 - 0.076,
                        half * l * 0.5,
                        0.204,
                        0.174,
                        Math.hypot(l, rise) + 0.577,
                        0,
                        pitch,
                    );
                }

                if (m < 103 ** 2 && rise > 1.91) {
                    const y = h + rise * 0.411;
                    part('trim', fascia, dir * (u + 0.056), y, 0, 0.102, 0.976, 0.897);
                    part('steel', 0x30_3a_40, dir * (u + 0.118), y, 0, 0.038, 0.831, 0.763);
                    part('trim', fascia, dir * (u + 0.157), y, 0, 0.043, 0.849, 0.049);
                    part('trim', drain, dir * (u + 0.193), y - 0.472, 0, 0.284, 0.089, 1.047);
                }
            }

            if (m > 97 ** 2) {
                continue;
            }

            const x = dir * (u - 0.21),
                z = dir * (l + 0.097);

            part('rod', drain, x, h * 0.54, z, 0.116, h - 0.321, 0.116);
            part('rod', drain, x, 0.267, z + dir * 0.153, 0.118, 0.537, 0.118, 0, -dir * 0.751);
            part('steel', drain, x, h - 0.329, z, 0.188, 0.207, 0.22);

            if (building.levels === 2) {
                part(
                    'trim',
                    fascia,
                    0,
                    building.floorHeight + 0.237,
                    dir * (l + 0.034),
                    building.w + 0.087,
                    0.118,
                    0.084,
                );
            }
        }
    };

    const entrance = (building, side, d, x, width) => {
        const {base} = side,
            m = building.seed,
            villa = building.type === 2;

        const height = villa ? 2.36 : 2.597;
        const y = base + height * 0.5;
        const tone = tones[Math.floor(m * tones.length)];
        part('trim', 0x43_3f_37, x, y, 0.044, width + 0.27, height + 0.531, 0.196);
        part('steel', tone, x, y, 0.167, width, height + 0.239, 0.132);

        if (!villa) {
            part('trim', stone, x, y, 0.246, 0.076, height, 0.098);

            for (const s of [-1, 1]) {
                part(
                    'steel',
                    0x1e_2d_38,
                    x + s * width * 0.237,
                    y + 0.371,
                    0.25,
                    width * 0.343,
                    height * 0.482,
                    0.027,
                );
            }
        }

        part('trim', grey, x, base + 0.073, 0.28, width + 0.53, 0.192, 0.741);
        part('trim', tone, x, base + height + 0.232, 0.492, width + 0.826, 0.165, 1.346);

        if (d > 87 ** 2) {
            return;
        }

        for (const s of [-1, 1]) {
            part(
                'trim',
                iron,
                x + s * width * 0.517,
                base + height - 0.091,
                0.428,
                0.079,
                0.882,
                0.072,
                0,
                0.743,
            );
        }

        part('steel', cream, x - 0.121, y - 0.03, 0.29, 0.057, 0.342, 0.091);
        part('trim', 0x28_2e_2e, x + width * 0.57, y + 0.076, 0.186, 0.171, 0.284, 0.103);
        part('bright', frame, x, base + height + 0.102, 0.458, 0.497, 0.07, 0.159);
    };

    const retail = (building, side, d) => {
        const {l, base} = side;
        const {w: regular, h, items, partial} = side.shops;
        const col = building.seed < 0.44 ? stone : 0x50_56_5c;

        if (!partial) {
            part('bulk', col, 0, base + h * 0.465, 0.082, l + 0.087, h * 1.153, 0.223);
        }

        for (const item of items) {
            const {x, y, w: width = regular, space = side.near - 0.25} = item;

            const delta = y - base;
            const height = Math.max(2.78, h - delta);

            if (partial) {
                part('bulk', col, x, y + height * 0.428, 0.066, width, height * 1.154, 0.218);
                part('trim', stone, x, y + height + 0.021, 0.213, width + 0.032, 0.125, 0.489);
            } else if (Math.abs(delta) > 0.112) {
                part(
                    'trim',
                    col,
                    x,
                    y + height * 0.396,
                    0.14,
                    width - 0.027,
                    height * 1.323,
                    0.146,
                );
            }

            buildShopfront(draw, item, 0.229, width, height, d, space);
        }

        if (!partial) {
            part('trim', stone, 0, base + h + 0.032, 0.206, l + 0.116, 0.193, 0.591);
        }

        return true;
    };

    const facade = (building, m) => {
        if (
            building.type === 10 ||
            building.type === 8 ||
            customBuildingIds.has(building.id) ||
            [3, 3890, 9030, 9180].includes(building.id)
        ) {
            return;
        }

        const {x, z, height: h, type, seed, levels} = building;
        const villa = type === 2;
        const v = building.r || 0;
        const q = Math.max(0, Math.sqrt(m) - v * 0.707);
        const d = q * q;

        let selectedOffset;

        if (villa) {
            selectedOffset = 174;
        } else {
            selectedOffset = type === 1 ? 138 : 298;
        }

        if (d > selectedOffset ** 2 || type === 9) {
            return;
        }

        if (building.simple) {
            orient(building);

            if (building.roof) {
                const y = Math.min(
                    type === 2 ? 4.63 : 3.4,
                    building.l * (0.448 + seed * 0.25) * 0.5,
                );

                part('trim', slate, 0, h - 0.097, 0, building.w + 0.262, 0.216, building.l + 0.338);

                if (villa && m < 161 ** 2) {
                    cottage(building, h, y, m);
                }

                if (building.w > 5.56 && building.l > 3.32) {
                    part(
                        'trim',
                        seed < 0.52 ? 0x87_44_32 : 0x82_70_64,
                        building.w * 0.147,
                        h + y - 0.432,
                        -building.l * 0.11,
                        0.511,
                        2.16,
                        0.479,
                    );

                    part(
                        'trim',
                        0x44_43_49,
                        building.w * 0.147,
                        h + y + 0.596,
                        -building.l * 0.11,
                        0.692,
                        0.159,
                        0.64,
                    );
                }
            } else {
                part(
                    'bulk',
                    type === 1 ? wall : 0x81_7e_75,
                    0,
                    h + 0.053,
                    0,
                    building.w + 0.221,
                    0.214,
                    building.l + 0.279,
                );

                if (
                    type >= 3 &&
                    type !== 8 &&
                    building.l > 6 &&
                    building.w > 6 &&
                    building.plot > 264 &&
                    m < 263 ** 2
                ) {
                    part(
                        'bulk',
                        wall,
                        0,
                        h + 0.928,
                        0,
                        building.w * 0.46,
                        1.963,
                        building.l * 0.456,
                    );

                    for (const k of [-0.32, 0.32]) {
                        part(
                            'steel',
                            grey,
                            building.w * k,
                            h + 1.043,
                            building.l * 0.267,
                            1.572,
                            2.1,
                            1.031,
                        );
                    }
                }
            }

            if (!building.open && m < 138 ** 2) {
                part('trim', stone, 0, 0.026, 0, building.w + 0.105, 0.604, building.l + 0.128);
            }
        }

        if (villa && d > 111 ** 2) {
            return;
        }

        let trim;

        if (seed < 0.34) {
            trim = 0xb7_b5_a7;
        } else {
            trim = seed < 0.77 ? cream : 0x91_8b_84;
        }

        const old = building.tile === 8 || building.tile === 9 || building.tile === 19;

        const complex =
            type === 7 && (building.id === 1629 || building.id === 3890 || building.id === 5119);

        for (const side of getStreetFacingWalls(building, cityData)) {
            const {l, base, gap, front} = side;
            const sq = (side.x - x) ** 2 + (side.z - z) ** 2;

            if (m + sq > 2.3 * 281 ** 2) {
                continue;
            }

            orient(side);

            if (!building.simple && type !== 1) {
                part('trim', trim, 0, h - 0.06, 0.063, l + 0.14, 0.253, 0.367);

                if (old) {
                    part('trim', trim, 0, h - 0.671, 0.126, l + 0.15, 0.231, 0.436);
                }
            }

            if (gap || type === 8 || complex) {
                continue;
            }

            if (type === 1 || (type === 4 && !side.shops)) {
                if (d < 148 ** 2) {
                    workshops(building, side, d);
                }

                continue;
            }

            const shop = side.shops && retail(building, side, d);

            if (
                (!shop || (type === 3 && side.shops.partial)) &&
                d < 168 ** 2 &&
                (front || (type === 3 && l > 23.1 && side.rank >= 0 && side.near < 24)) &&
                side.near > 1.635
            ) {
                const n = Math.max(1, Math.floor(l / 21));

                for (let i = 0; i < n; i++) {
                    const u = ((i + 0.5) / n - 0.5) * l;

                    if (shop && side.shops.items.some(e => Math.abs(u - e.x) < e.w * 0.5 + 1.516)) {
                        continue;
                    }

                    entrance(building, side, d, u, villa ? 1.06 : 1.961);
                }
            }

            if (d < 153 ** 2 && l > 4.527 && (front || side.rank > 0)) {
                const high = shop
                    ? base + Math.min(h - 0.421 - base, side.shops.h + 0.517)
                    : base + (villa ? 2.16 : 2.842);

                const offset = shop ? 0.731 : 0.264;
                const large = l > 9.9;
                let plate;

                if (villa) {
                    plate = 0.387;
                } else {
                    plate = large ? 0.611 : 0.495;
                }

                const anchor = l * 0.5 - (villa ? 0.668 : 1.14);

                if (shop && high < base + side.shops.h + 0.287) {
                    continue;
                }

                if (building.number) {
                    panel(`dom:${building.number}`, anchor, high, offset, plate, plate);
                }

                if (large && building.street && !villa) {
                    panel(`street:${building.street}`, anchor - 1.566, high, offset, 2.353, plate);
                }
            }

            if (d > 112 ** 2 || l < 6 || villa || type > 7) {
                continue;
            }

            if (old && !side.shops?.partial) {
                part(
                    'trim',
                    trim,
                    0,
                    Math.min(h * 0.647, building.floorHeight + 0.472),
                    0.131,
                    l + 0.147,
                    0.186,
                    0.388,
                );

                for (const s of [-1, 1]) {
                    part('rod', iron, s * (l * 0.5 - 0.19), h * 0.494, 0.158, 0.147, h, 0.147);

                    for (let i = 0; i < levels; i++) {
                        part(
                            'rod',
                            grey,
                            s * (l * 0.5 - 0.19),
                            0.741 + i * building.floorHeight,
                            0.158,
                            0.186,
                            0.076,
                            0.186,
                        );
                    }
                }
            }

            if (levels >= 3 && seed > 0.149) {
                const n = Math.floor(l / 8.32);

                for (let i = 0; i < n; i++) {
                    if ((i + building.id) % 4 === 1) {
                        continue;
                    }

                    const u = ((i + 0.5 - 0.5 * n) * l) / n;

                    const y =
                        0.566 +
                        building.floorHeight * (1 + ((i + building.id) % Math.min(4, levels - 1)));

                    if (shop && y < base + side.shops.h + 0.479) {
                        continue;
                    }

                    part('trim', frame, u, y, 0.184, 0.917, 0.489, 0.388);
                    part('trim', wall, u - 0.166, y, 0.383, 0.409, 0.386, 0.033);

                    if (d < 64 ** 2) {
                        part(
                            'rod',
                            0x85_84_77,
                            u - 0.166,
                            y,
                            0.408,
                            0.317,
                            0.061,
                            0.317,
                            0,
                            Math.PI * 0.5,
                        );
                    }
                }
            }
        }
    };

    const playground = (f, m) => {
        const [blue, gold, cherry] = equipment[f.variation];

        for (const item of f.items) {
            const {kind, y, u: x, v: z, side: s} = item;
            orient({x: f.x, z: f.z, y, a: f.a});

            if (kind === 'slide') {
                for (const v of [-1, 1]) {
                    for (const u of [-1, 1]) {
                        part(
                            'rod',
                            cherry,
                            x - 0.79 + u * 0.591,
                            1.176,
                            z + v * 0.63,
                            0.087,
                            2.528,
                            0.087,
                        );
                    }
                }

                part('trim', gold, x - 0.79, 1.076, z, 1.29, 0.128, 1.31);

                if (f.variation === 1 || f.variation === 4) {
                    for (const j of [-1, 1]) {
                        part(
                            'trim',
                            blue,
                            x - 0.79,
                            2.591,
                            z + j * 0.436,
                            1.714,
                            0.123,
                            0.988,
                            0,
                            j * 0.422,
                        );
                    }
                } else if (f.variation === 3) {
                    for (let j = 0; j < 5; j++) {
                        part(
                            'trim',
                            blue,
                            x - 0.79,
                            2.677 - 0.069 * (j - 2) ** 2,
                            z + (j - 2) * 0.338,
                            1.782,
                            0.111,
                            0.396,
                            0,
                            0.325 * (j - 2),
                        );
                    }
                } else {
                    part('trim', blue, x - 0.79, 2.541, z, 1.678, 0.158, 1.633);
                }

                part(
                    'steel',
                    0xb7_bd_be,
                    x + 0.772,
                    0.628,
                    z,
                    0.788,
                    0.125,
                    2.313,
                    Math.PI * 0.5,
                    -0.47,
                );

                for (const v of [-1, 1]) {
                    part(
                        'trim',
                        cherry,
                        x + 0.728,
                        0.734,
                        z + v * 0.395,
                        0.099,
                        0.206,
                        2.367,
                        Math.PI * 0.5,
                        -0.47,
                    );
                }

                if (m < 94 ** 2) {
                    for (let k = 0; k < 4; k++) {
                        part('steel', gold, x - 1.383, 0.214 + k * 0.244, z, 0.222, 0.083, 1.132);
                    }

                    for (const playgroundSide of [-1, 1]) {
                        part(
                            'trim',
                            blue,
                            x - 0.79,
                            1.66,
                            z + playgroundSide * 0.638,
                            1.214,
                            0.694,
                            0.096,
                        );

                        part(
                            'trim',
                            gold,
                            x - 0.79,
                            2.057,
                            z + playgroundSide * 0.638,
                            1.198,
                            0.071,
                            0.088,
                        );

                        for (let j = 0; j < 4; j++) {
                            part(
                                'trim',
                                cherry,
                                x - 0.79 + (j - 1.5) * 0.212,
                                1.832,
                                z + playgroundSide * 0.697,
                                0.068,
                                0.445,
                                0.024,
                            );
                        }

                        part(
                            'rod',
                            iron,
                            x - 1.574,
                            0.532,
                            z + playgroundSide * 0.559,
                            0.061,
                            1.684,
                            0.066,
                            Math.PI * 0.5,
                            -0.277,
                        );
                    }
                }
            } else if (kind === 'swing') {
                for (const u of [-1, 1]) {
                    for (const v of [-1, 1]) {
                        part(
                            'rod',
                            blue,
                            x + u * 1.117,
                            1.074,
                            z + v * 0.327,
                            0.091,
                            2.436,
                            0.091,
                            0,
                            -v * 0.295,
                        );
                    }
                }

                part('trim', gold, x, 2.24, z, 2.571, 0.109, 0.13);

                for (const u of [-1, 1]) {
                    part('trim', cherry, x + u * 0.511, 0.434, z, 0.637, 0.123, 0.414);

                    for (const playgroundSide of [-1, 1]) {
                        part(
                            'steel',
                            slate,
                            x + u * 0.511 + playgroundSide * 0.27,
                            1.336,
                            z,
                            0.023,
                            1.798,
                            0.027,
                        );
                    }

                    if (m < 94 ** 2 && f.variation !== 3) {
                        part(
                            'trim',
                            blue,
                            x + u * 0.511,
                            0.643,
                            z - 0.191,
                            0.634,
                            0.411,
                            0.042,
                            0,
                            0.114,
                        );
                    }
                }
            } else if (kind === 'sand') {
                part('trim', gold, x, 0.158, z, 2.193, 0.431, 2.193);
                part('trim', 0xd9_bf_83, x, 0.365, z, 1.902, 0.074, 1.921);

                if (m < 97 ** 2) {
                    for (const j of [-1, 1]) {
                        part('trim', blue, x + j * 0.952, 0.423, z, 0.348, 0.107, 2.183);
                        part('trim', cherry, x, 0.418, z + j * 0.946, 1.606, 0.085, 0.299);
                    }
                }
            } else if (kind === 'spring') {
                part('rod', slate, x, 0.246, z, 0.218, 0.622, 0.221);
                part('trim', gold, x, 0.584, z, 0.861, 0.135, 0.533);

                part(
                    'trim',
                    cherry,
                    x + 0.391 * s,
                    0.758,
                    z,
                    0.272,
                    0.59,
                    0.19,
                    Math.PI * 0.5,
                    0.436 * s,
                );

                part('trim', blue, x + 0.479 * s, 1.043, z, 0.372, 0.287, 0.179);
                part('trim', slate, x + 0.373 * s, 0.944, z, 0.061, 0.071, 0.711);

                if (m < 89 ** 2) {
                    for (let j = 0; j < 5; j++) {
                        part('rod', grey, x, 0.067 + 0.093 * j, z, 0.284, 0.037, 0.284);
                    }
                }
            } else if (kind === 'ladder') {
                for (const j of [-1, 1]) {
                    for (const u of [-1, 1]) {
                        part('rod', blue, x + j * 0.962, 1.221, z + u * 0.722, 0.078, 2.646, 0.075);
                    }

                    for (let i = 0; i < 6; i++) {
                        part(
                            'trim',
                            cherry,
                            x + j * 0.962,
                            0.389 + i * 0.361,
                            z,
                            0.048,
                            0.057,
                            1.46,
                        );
                    }

                    part('trim', blue, x, 2.382, z + j * 0.724, 1.983, 0.087, 0.083);
                }

                for (let i = 0; i < 6; i++) {
                    part('steel', gold, x + (i - 2.5) * 0.281, 2.373, z, 0.066, 0.059, 1.449);
                }
            } else if (kind === 'goal') {
                for (const v of [-1, 1]) {
                    part('rod', frame, x - 0.531 * s, 0.997, z + v * 1.526, 0.102, 2.13, 0.089);

                    part(
                        'rod',
                        grey,
                        x,
                        0.971,
                        z + v * 1.526,
                        0.056,
                        2.347,
                        0.063,
                        Math.PI * 0.5,
                        s * 0.51,
                    );
                }

                part('trim', frame, x - 0.536 * s, 2.037, z, 0.099, 0.11, 3.126);
                part('trim', grey, x + 0.586 * s, 0.062, z, 0.094, 0.116, 3.07);

                if (m < 94 ** 2) {
                    for (let k = 0; k < 13; k++) {
                        part(
                            'trim',
                            grey,
                            x,
                            0.963,
                            z - 1.409 + 0.235 * k,
                            0.021,
                            2.293,
                            0.021,
                            Math.PI * 0.5,
                            s * 0.509,
                        );
                    }
                }
            } else if (kind === 'basket') {
                part('rod', slate, x, 1.858, z, 0.146, 3.826, 0.143);
                part('trim', frame, x - s * 0.446, 3.452, z, 0.087, 1.184, 1.786);
                part('steel', iron, x - s * 0.543, 3.347, z, 0.051, 0.445, 0.749);
                part('trim', frame, x - s * 0.579, 3.359, z, 0.056, 0.376, 0.66);
                part('steel', cherry, x - s * 0.845, 3.014, z, 0.547, 0.067, 0.513);

                for (const u of [-1, 1]) {
                    part(
                        'steel',
                        grey,
                        x - s * 0.855,
                        2.889,
                        z + u * 0.173,
                        0.042,
                        0.361,
                        0.039,
                        0,
                        0.264 * u,
                    );
                }
            } else {
                const h = f.k === 1 ? 1.061 : 2.368;
                part('rod', slate, x, h * 0.502, z, 0.098, h + 0.178, 0.098);

                if (s < 0) {
                    continue;
                }

                part('trim', frame, 0, h, 0, 0.056, 0.074, 2 * z);

                if (m < 114 ** 2) {
                    for (let k = 0; k < 7; k++) {
                        part('trim', slate, 0, h - 0.149 - k * 0.137, 0, 0.017, 0.024, 2 * z);
                    }
                }
            }
        }
    };

    const vegetation = (t, m) => {
        const washed =
            t.pyramid || t.washed || (cityData.boulevard(t.x, t.z) && t.type !== 4 && t.type !== 5);

        if (t.body) {
            world.damage.parts.open(t.body);
        }

        pool.tree(
            t.x,
            t.z,
            t.h,
            t.type,
            t.y,
            t.tint,
            m > 139 ** 2,
            m,
            washed,
            t.pyramid,
            t.trim,
            t.hasBareGround,
        );

        if (t.body) {
            world.damage.parts.close(t.body);
        }

        if (washed) {
            return;
        }

        if (m > 101 ** 2 || t.h < 10) {
            return;
        }

        const seed = Math.sin(t.x + t.z * 2.186);

        const x = t.x + seed * 2.542,
            z = t.z + Math.cos(t.x * 1.377) * 2.956;

        if (
            !world.looseGround(x, z, 63) ||
            !cityData.at(x, z) ||
            cityData.street(x, z, 0.723) ||
            cityData.foot(x, z, 0.312) ||
            cityData.foot(x, z, 1.571)?.type === 3 ||
            cityData.trains.railAt(x, z, 3.43)
        ) {
            return;
        }

        const forest = cityData.at(x, z) === 1;

        pool.beds.patch(
            x,
            land(x, z) - 0.128,
            z,
            t.z * 0.377,
            forest ? 3 : 2,
            forest ? 1.31 + seed * 0.635 : 0.66 + seed * 0.337,
            0xb6_b8_a1,
            3.54,
        );
    };

    const load = function* (x, z, range) {
        yield* meadow(x, z);
        yield* registry.strips(x, z, 342 * range, 'trees', vegetation);
        yield* registry.strips(x, z, 317 * range, 'facade', facade);
        yield* registry.strips(x, z, 234 * range, 'fence', fence);
        yield* registry.strips(x, z, 462 * range, 'soundScreen', noise);
        registry.around(x, z, 446 * range, 'mast', mast);
        registry.around(x, z, 202 * range, 'play', playground);

        registry.around(x, z, 156 * range, 'bed', b =>
            pool.beds.patch(b.x, b.y, b.z, b.a, b.k, b.h, b.tint ?? 0xe8_e5_de, b.span ?? 1.939),
        );

        registry.around(x, z, 284 * range, 'cycle', furniture);

        registry.around(x, z, 293 * range, 'sconce', p =>
            lights.add(p.x, p.y, p.z, p.tint, p.body || world.damage.sources.get(p)),
        );

        registry.around(x, z, 241 * range, 'zebra', zebra);
        registry.around(x, z, 172 * range, 'humpSign', humpSign);
        registry.around(x, z, 214 * range, 'direction', direction);
    };

    return {load, updateSkyline};
};
