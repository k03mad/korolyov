import {mix} from '../../../../core/planar.js';
import {buildFootbridgeStairFlight} from '../footbridges/stairs.js';

const tactile = 0xe7_b8_36;
const seam = 0x44_40_3c;
const asphalt = 0x88_84_7d;
const concrete = 0xa7_a2_97;
const steel = 0x92_9b_9d;
const graphite = 0x44_40_39;
const red = 0xbe_35_29;

// section coordinates run from the left kerb to the right kerb
const interpolate = (p, q, t, lift = 0) =>
    p.map(([x, y, z], i) => [mix(x, q[i][0], t), mix(y, q[i][1], t) + lift, mix(z, q[i][2], t)]);

const lower = ([x, y, z]) => [x, y - 0.218, z];

const split = ([p, q]) =>
    [-0.009, 0.009].map(offset => [
        mix(p[0], q[0], 0.5) + offset,
        mix(p[1], q[1], 0.5) + 0.005,
        mix(p[2], q[2], 0.5),
    ]);

const stripe = ([p, q], s) =>
    [0.018, 0.109].map(d => {
        const t = d / (q[0] - p[0]);
        const ratio = s < 0 ? t : 1 - t;
        return [mix(p[0], q[0], ratio), mix(p[1], q[1], ratio) + 0.007, mix(p[2], q[2], ratio)];
    });

const surface = (builder, a, b, color) => {
    const {skin, matte} = builder;
    skin(matte, color, [a, b], true);

    for (const i of [0, 1]) {
        skin(
            matte,
            seam,
            [
                [a[i], b[i]],
                [lower(a[i]), lower(b[i])],
            ],
            i === 1,
        );
    }
};

const panels = (builder, a, b, rubber = false, wood = false) => {
    const {matte, skin, level} = builder;
    const length = b[0][2] - a[0][2];
    const fill = wood ? 0xa9_8a_61 : concrete;
    surface(builder, a, b, rubber ? 0x4e_4d_49 : fill);

    for (const s of [-1, 1]) {
        skin(matte, tactile, [stripe(a, s), stripe(b, s)], s < 0);
    }

    const spacing = rubber ? 0.34 : 1.04;
    const count = Math.ceil(length / (wood ? 0.181 : spacing));
    level(121);

    for (let i = 1; i < count; i++) {
        const span = 0.009 / length;
        const t = i / count;

        skin(
            matte,
            seam,
            [interpolate(a, b, t - span, 0.004), interpolate(a, b, t + span, 0.004)],
            true,
        );
    }

    skin(matte, seam, [split(a), split(b)], true);
    level();
};

const buildAccessStairs = (builder, walk, stair) => {
    const {u, v, landing, stairWidth, z0, inward} = stair;
    const {ground, box, matte} = builder;
    const top = ground(u, v) + 1.285;
    const low = ground(landing, v) + 0.045;
    buildFootbridgeStairFlight(builder, landing, low, v, u, top, stairWidth, 8);

    box(
        matte,
        tactile,
        landing + inward * 0.066,
        low + (top - low) * 0.135,
        v,
        0.102,
        0.024,
        stairWidth - 0.18,
    );

    box(matte, tactile, u - inward * 0.298, top + 0.013, v, 0.119, 0.021, stairWidth - 0.18);

    const foot = walk.ends.find(end => end.side === Math.sign(v));
    const onIsland = z0 === v;
    const end = foot.hasSteps ? foot.edge + 1.48 : foot.edge + foot.side * (foot.length + 1.02);
    const target = onIsland ? 0 : end;
    const start = inward * walk.width * 0.5;

    const section = t => {
        const x = mix(start, landing, t);
        const z = mix(target, z0, Math.min(1, t * 1.6));

        return [-1, 1].map(s => {
            const w = z + (v - z0) * Math.max(0, 4 * t - 3) + (s * stairWidth) / 2;
            const rise = onIsland ? 0.112 * Math.max(0, 1 - t * 1.7) : 0;
            return [x, ground(x, w) + 0.044 + rise, w];
        });
    };

    const n = Math.ceil(Math.abs(landing - start) / 1.45);
    let p = section(0);

    for (let i = 1; i <= n; i++) {
        const q = section(i / n);
        builder.skin(matte, concrete, [p, q], inward < 0);
        p = q;
    }

    if (!onIsland && !foot.hasSteps) {
        const edge = foot.edge + foot.side * foot.length;

        const line = z =>
            [-1, 1].map(s => [(s * walk.width) / 2, ground((s * walk.width) / 2, z) + 0.039, z]);

        builder.skin(
            matte,
            asphalt,
            [line(edge), line(target + (foot.side * stairWidth) / 2)],
            foot.side > 0,
        );
    }
};

export const buildPedestrianDeck = (builder, walk) => {
    const {tracks, width, ends} = walk;
    const {ground, y, box, matte, rod, metal, level} = builder;

    for (const stair of walk.stairs) {
        buildAccessStairs(builder, walk, stair);
    }

    const kerbs = [-width / 2, width / 2];

    const section = (track, offset) =>
        kerbs.map(x => [
            x,
            track.y - y + 0.163 + x * track.slope,
            track.center + track.skew * x + offset * track.scale,
        ]);

    // slots at the gauge faces leave the steel rail heads above the rubber inserts
    for (const [i, track] of tracks.entries()) {
        panels(builder, section(track, -0.645), section(track, 0.645), true);

        if (i) {
            panels(builder, section(tracks[i - 1], 0.827), section(track, -0.827), walk.hasLights);
        }
    }

    for (const end of ends) {
        const {side, edge, length} = end;
        const track = side < 0 ? tracks[0] : tracks.at(-1);
        const first = section(track, side * 0.827);
        const last = kerbs.map(x => [x, ground(x, edge) + 0.092, edge]);

        const ramp = kerbs.map(x => [
            x,
            ground(x, edge + side * length) + 0.023,
            edge + side * length,
        ]);

        if (end.hasSteps) {
            panels(builder, last, first, false, true);
            const top = ground(0, edge) + 0.101;
            const bottom = ground(0, edge - length) + 0.024;

            for (let i = 0; i < 8; i++) {
                const v = edge - ((i + 0.5) * length) / 8;
                const y0 = mix(top, bottom, i / 8);
                box(matte, 0xb7_94_62, 0, y0 - 0.058, v, width, 0.113, length / 8 + 0.007);

                for (const s of [-1, 1]) {
                    box(
                        metal,
                        0x88_72_5c,
                        s * width * 0.45,
                        y0 - 0.198,
                        v,
                        0.094,
                        0.312,
                        length / 8,
                    );
                }
            }

            const x = width / 2;

            rod(
                metal,
                steel,
                [x, top + 0.98, edge],
                [x, bottom + 1, edge - length],
                0.056,
                0.056,
                7,
            );

            for (const t of [0, 0.5, 1]) {
                box(
                    metal,
                    steel,
                    x,
                    mix(top, bottom, t) + 0.436,
                    edge - length * t,
                    0.059,
                    1.128,
                    0.059,
                );
            }

            continue;
        }

        if (side < 0) {
            surface(builder, ramp, last, asphalt);
            panels(builder, last, first, !walk.hasTimber, walk.hasTimber);
        } else {
            panels(builder, first, last, !walk.hasTimber, walk.hasTimber);
            surface(builder, last, ramp, asphalt);
        }

        if (walk.name === 'factory') {
            for (const x of kerbs) {
                const y0 = ground(x, end.at);

                for (let i = 0; i < 6; i++) {
                    box(
                        metal,
                        i % 2 ? tactile : graphite,
                        x,
                        y0 + i * 0.14 + 0.07,
                        end.at,
                        0.158,
                        0.143,
                        0.158,
                    );
                }
            }

            continue;
        }

        const band = t => interpolate(last, ramp, t / length, 0.007);
        const rows = [band(0.06), band(0.51)];
        builder.skin(matte, tactile, rows, side > 0);

        const railColor = walk.name === 'valentinovka' ? 0xb8_89_44 : steel;

        for (const [i, x] of kerbs.entries()) {
            const a = last[i],
                b = ramp[i];

            const pt = (t, h) => [x, mix(a[1], b[1], t) + h, mix(a[2], b[2], t)];

            for (const h of [0.288, 0.931]) {
                rod(metal, h > 0.9 ? red : railColor, pt(0, h), pt(1, h), 0.065, 0.065, 6);
            }

            for (const t of [0, 0.5, 1]) {
                box(metal, railColor, ...pt(t, 0.43), 0.061, 1.036, 0.061);
            }

            level(157);

            for (const t of [0.25, 0.75]) {
                rod(metal, 0xf5_f2_e6, pt(t - 0.114, 0.931), pt(t + 0.114, 0.931), 0.071, 0.071, 6);

                for (const sign of [-1, 1]) {
                    rod(
                        metal,
                        railColor,
                        pt(t + sign * 0.22, 0.29),
                        pt(t - sign * 0.22, 0.931),
                        0.034,
                        0.034,
                        5,
                    );
                }
            }

            level();
        }

        level(78);

        for (let i = 0; i < 4; i++) {
            const [a, b] = band(0.109 + 0.116 * i);
            rod(matte, 0xf6_ce_5c, a, b, 0.024, 0.024, 5);
        }

        level();
    }
};
