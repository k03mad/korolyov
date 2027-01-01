import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {
    addAddressPlate,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCornerRoof,
    buildLouveredDormer,
} from '../../../../../city/architecture/corner-houses.js';
import {buildArcadeShell} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildAirConditioner} from '../../../../../city/architecture/shopfronts/fixtures.js';

import {buildGardenBalconies, buildInsetBay, getInsetBay} from './corner-balconies.js';
import {buildCellarEntrances, buildCornerEntrance, buildGardenTerrace} from './corner-entrances.js';
import {porchOffset, sideOffset, insideDoor, gardenTerraces} from './corner-plan.js';
import {buildDormer} from './dormers.js';

const base = 0.515;
const cream = 0xf2_ec_df;
const iron = 0x5e_5b_53;
const sides = [-1, 1];

const finishes = new Map([
    [2483, [0xe8_db_b7, 0x9f_42_36, wallFinish.stucco]],
    [2430, [0xf1_df_ac, 0x99_47_3c, wallFinish.stucco]],
    [2431, [0xe4_c6_b8, 0x90_45_3e, wallFinish.stucco]],
    [2432, [0xd2_c3_a9, 0x79_6d_65, wallFinish.silicate]],
    [2433, [0xd7_c1_81, 0x85_35_2e, wallFinish.weathered]],
]);

const buildWindow = (builder, x, y, hasTrim, hasBars, hasBalcony) => {
    const {box, metal, plaster} = builder;
    const trim = hasTrim ? cream : 0xc9_bb_ab;

    if (hasBalcony) {
        box(metal, 0xe5_e2_d9, x - 0.368, y - 0.357, 0.082, 0.685, 0.888, 0.081);
    }

    box(plaster, trim, x, y - 0.06, 0.063, 1.604, 0.133, 0.188);
    box(metal, 0xad_a9_9d, x, y + 0.015, 0.131, 1.685, 0.051, 0.157);

    builder.level(186);

    if (hasTrim) {
        for (const s of sides) {
            box(plaster, cream, x + s * 0.718, y + 0.863, 0.054, 0.114, 1.792, 0.134);
        }

        box(plaster, cream, x, y + 1.764, 0.061, 1.574, 0.137, 0.159);
    }

    box(metal, cream, x, y + 1.236, 0.058, 1.336, 0.067, 0.079);
    box(metal, cream, x - 0.043, y + 0.616, 0.057, 0.063, 1.242, 0.077);

    if (hasBars) {
        for (let i = -4; i <= 4; i++) {
            box(metal, iron, x + 0.146 * i, y + 0.859, 0.144, 0.026, 1.696, 0.031);
        }

        for (const u of [0.379, 1.274]) {
            box(metal, iron, x, y + u, 0.142, 1.366, 0.026, 0.046);
        }
    }

    builder.level();
};

const buildStreetDoor = (builder, x, y) => {
    const {box, metal} = builder;
    box(metal, cream, x, y + 1.36, 0.044, 0.978, 2.411, 0.131);
    box(metal, 0x67_75_77, x, y + 1.864, 0.129, 0.791, 1.214, 0.062);
    box(metal, iron, x + 0.36, y + 1.146, 0.182, 0.047, 0.247, 0.067);
};

const buildCornerWall = (builder, b, edge, w, ground) => {
    const {id, height: top} = b;
    const {box, metal, plaster} = builder;
    const [color, plinth, tile] = finishes.get(id);
    const isBrick = id === 2432;
    const isRenovated = id === 2430 || isBrick || id === 2483;
    const isYard = edge === 1 || edge === 2;
    const long = edge === 4 || edge === 5;
    const [inner, door] = insideDoor(id);
    const entry = edge === 1 ? porchOffset : sideOffset;
    const hasPanel = id === 2433 && edge === 2;
    const terrace = gardenTerraces.get(id);
    const hasTerrace = terrace?.edge === edge;
    const isLeftWing = id === 2430 || isBrick;
    const bay = isLeftWing ? edge === 0 || edge === 5 : edge === 3 || edge === 4;
    const {dir, span} = getInsetBay(edge);
    const n = [3, 6, 5, 3, 8, 10][edge];
    const step = w / n;
    const h = (top - base) * 0.5;
    const y = base + h;

    box(builder.concrete, plinth, 0, base - 0.778, -0.028, w + 0.172, 1.556, 0.168);
    box(plaster, plinth, 0, base - 0.049, 0.037, w + 0.243, 0.117, 0.144);

    for (let i = 0; i < n; i++) {
        const first = i === 0,
            last = i === n - 1;

        const index = dir < 0 ? i : n - 1 - i;
        const isBay = bay && index === 0;
        let width = step;
        let x = step * (i + 0.5 - n * 0.5);

        // широкая лоджия занимает часть соседнего простенка на уличном фасаде
        if (bay && long && index < 3) {
            width = isBay ? span : (3 * step - span) * 0.5;
            const offset = isBay ? span * 0.5 : span + (index - 0.5) * width;
            x = dir * (w * 0.5 - offset);
        }

        const isEntry =
            isYard && (Math.abs(x - entry) < 1 || (edge === inner && Math.abs(x - door) < 1));

        const isStreetDoor = hasTerrace && (isBrick ? i === n - 2 : first);
        const isStair = id === 2431 && edge === 2 && first;

        const wall = {
            base,
            x,
            w: width,
            h,
            width: isBay ? 0 : 1.336,
            height: 1.712,
            color,
            tile,
            kind: wallStyle.sash,
            seed: (id - 2423) * 0.061 + edge * 0.012,
        };

        const skip = isEntry || isStair || isStreetDoor;

        if (skip || hasPanel) {
            buildElevation(builder, {
                ...wall,
                width: skip ? 0 : wall.width,
                tile: hasPanel ? wallFinish.siding : tile,
                color: hasPanel ? 0xe4_e3_de : color,
            });

            buildElevation(builder, {...wall, base: y});
        } else {
            buildElevation(builder, {...wall, rows: 2});
        }

        if (isBay) {
            continue;
        }

        if (isStreetDoor) {
            buildStreetDoor(builder, x, ground(terrace.x) + 0.355);
        }

        if (!skip) {
            const hasBars =
                (id === 2431 && isYard && i > 1) ||
                (id === 2433 && (edge === 2 || edge === 5) && i > 1);

            buildWindow(builder, x, base + 0.791, isRenovated, hasBars, false);
        }

        buildWindow(
            builder,
            x,
            y + 0.791,
            isRenovated,
            false,
            long && (first || last || Math.abs(x) < step),
        );
    }

    if (bay) {
        buildInsetBay(builder, b, edge, w, color, y, base, plinth);
    }

    if (long) {
        buildGardenBalconies(builder, b, edge, w, step, y);
    }

    if (hasTerrace) {
        buildGardenTerrace(builder, ground(terrace.x), terrace);

        if (isBrick) {
            buildAirConditioner(builder, -step * 0.5 - 1.189, 3.126, 0.223);
        }
    }

    if (id === 2431 && edge === 2) {
        buildCellarEntrances(builder, ground);
    }

    if (isYard) {
        buildCornerEntrance(
            builder,
            entry,
            ground(entry),
            false,
            (id === 2430 && edge === 1) || id === 2483,
        );

        if (edge === inner) {
            buildCornerEntrance(builder, door, ground(door), true, false);
        }

        buildRainPipe(builder, edge === 1 ? -step : step * 0.5, top, 0.143);
        const shade = isRenovated ? 0xc1_a0_42 : iron;
        builder.level(231);
        box(metal, shade, 0, y - 0.294, 0.187, w, 0.063, 0.078);
        const u = (edge === 1 ? 1 : -1) * (w * 0.5 - 0.629);
        box(metal, shade, u, y * 0.5 + 0.106, 0.19, 0.076, y - 0.799, 0.074);
        builder.level();
    } else if (long) {
        buildRainPipe(builder, (edge === 4 ? -1 : 1) * (w * 0.5 - step * 2.097), top, 0.15);
    }

    if (id === 2430 && edge === 4) {
        addAddressPlate(builder, 'Карла Маркса', b.number, w * 0.5 - 1.583, 3.352, 0.223);
    }

    if (id === 2431 && edge === 4) {
        box(plaster, cream, w * 0.5 - 0.182, 3.146, 0.381, 0.364, 0.416, 0.129);

        builder.panel(
            builder.letters('14'),
            0x29_43_5e,
            w * 0.5 - 0.182,
            3.146,
            0.451,
            0.264,
            0.284,
        );
    }

    box(plaster, isRenovated ? cream : color, 0, top - 0.226, 0.037, w + 0.338, 0.227, 0.303);
    box(plaster, isRenovated ? cream : color, 0, top - 0.086, 0.125, w + 0.479, 0.092, 0.441);

    if (isRenovated) {
        builder.level(279);
        const posts = Math.ceil(w / 2.197);

        for (let j = 0; j <= posts; j++) {
            box(metal, iron, w * (j / posts - 0.5), top + 0.305, 0.262, 0.041, 0.641, 0.045);
        }

        for (const t of [0.271, 0.591]) {
            box(metal, iron, 0, top + t, 0.265, w + 0.672, 0.038, 0.045);
        }

        builder.level();
    }
};

export const buildCornerHouse = (builder, b, street = buildCornerWall) => {
    const {id, w, l, height} = b;
    const loop = corners(b, builder.f);

    buildArcadeShell(builder, loop, height, finishes.get(id)[0], (i, span, _, a) => {
        const [u, v] = loop[i];

        const ground = x =>
            builder.ground(
                u + Math.cos(a) * (x - span * 0.5) - Math.sin(a) * 0.5,
                v + Math.sin(a) * (x - span * 0.5) + Math.cos(a) * 0.5,
            );

        const elevation = i === 1 || i === 2 ? buildCornerWall : street;

        builder.pose(0, 0, 0.071, 0, () =>
            elevation(builder, b, i, span, ground, ...finishes.get(id)),
        );
    });

    const isFresh = id === 2432 || id === 2430 || id === 2483;

    buildCornerRoof(builder, w, l, 5.856, height + 0.064, {
        metalColor: isFresh ? 0x92_99_96 : 0x70_6f_68,
        flue: isFresh ? cream : 0xc0_ad_95,
        flueMaterial: isFresh ? builder.plaster : builder.brick,
        hasDormers: false,
    });

    const x = -w * 0.5 + 1.551,
        z = -l * 0.5 + 1.475;

    for (const s of sides) {
        for (const [u, v, a] of [
            [s * 5.168, z, Math.PI],
            [x, s * 4.635, Math.PI * 0.5],
            [s * 4.441 + 4.27, z + 7.385, 0],
            [x + 7.486, s * 3.381 + 4.919, -Math.PI * 0.5],
        ]) {
            if (id === 2430 || id === 2483) {
                buildLouveredDormer(builder, u, v, height + 0.861, 1.204, 2.695, a);
            } else {
                buildDormer(builder, u, height + 0.832, v, a, 1.846, 2.961, id === 2432);
            }
        }
    }
};
