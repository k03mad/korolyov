// the survey splits each park crossing at the feet of the stairs
export const prepareGreenwayStairs = (cityData, frame, block) => {
    const flights = [];

    const addFlight = (x, z, dx, dz, w, timber, side) => {
        const l = Math.hypot(dx, dz);
        const f = frame(x + dx * 0.5, z + dz * 0.5, Math.atan2(-dx, dz));
        const h = (u, t) => cityData.parkGround(...f.at(u, l * (t - 0.5)));
        const sill = t => Math.max(h(w * 0.5, t), h(-w * 0.5, t), h(0, t));
        const bottom = sill(0) + 0.012;
        const top = sill(1) + 0.012;
        const count = Math.ceil((top - bottom) / 0.162);
        const rise = (top - bottom) / count;
        const steps = [{z: -l * 0.5, y: bottom}];

        // keep every riser the same height and extend the treads over the rounded shoulders
        for (let i = 0; i < count; i++) {
            const lower = bottom + rise * i;
            let a = 0;
            let b = 1;

            for (let j = 0; j < 12; j++) {
                const t = (a + b) * 0.5;

                if (sill(t) < lower + rise * 0.29) {
                    a = t;
                } else {
                    b = t;
                }
            }

            steps.push({z: l * ((a + b) * 0.5 - 0.5), y: lower + rise});
        }

        steps.push({z: l * 0.5, y: top});
        flights.push({f, w, steps, timber, side});

        for (const s of [-1, 1]) {
            for (let i = 0; i < 5; i++) {
                const innerX = s * (w * 0.5 - 0.028),
                    innerZ = l * (0.2 * i - 0.4);

                const b = block(f, innerX, innerZ, 0.103, l * 0.2 + 0.026, 1.052, 'rail');

                if (b) {
                    b.layer = -cityData.valley.depth(b.x, b.z);
                }
            }
        }
    };

    for (const [id, left, right, w, timber] of [
        [1282, 1280, 1283, 2.38, false],
        [1284, 1079, 1285, 2.27, true],
        [1114, 1112, 1091, 2.415, false],
    ]) {
        const landing = cityData.plan.sides[id],
            row = landing[1];

        landing[2] = w * 0.5;

        for (const high of [left, right]) {
            const path = cityData.plan.sides[high][1];
            const delta = high === left ? 0 : row.length - 2;

            const x = row[delta] * 0.1,
                z = row[delta + 1] * 0.1;

            const dx = path[high === left ? path.length - 2 : 0] * 0.1 - x,
                dz = path[high === left ? path.length - 1 : 1] * 0.1 - z;

            addFlight(x, z, dx, dz, w, timber, high === left ? 1 : -1);
        }
    }

    for (const [id, trail] of cityData.plan.greenwayTrails) {
        if (!trail.flights) {
            continue;
        }

        const row = cityData.plan.sides[id][1];

        for (const [low, high] of trail.flights) {
            const x = row[2 * low] * 0.1;
            const z = row[2 * low + 1] * 0.1;

            addFlight(
                x,
                z,
                row[2 * high] * 0.1 - x,
                row[2 * high + 1] * 0.1 - z,
                trail.radius * 2,
                true,
                0,
            );
        }
    }

    return flights;
};

const rust = 0x59_49_40;
const coated = 0x36_48_46;
const zinc = 0x83_85_81;

const foot = (p, k) => [k, p.y - 0.034, p.z];

export const buildGreenwayStairFlight = (builder, building) => {
    const {box, rod, matte, concrete, metal} = builder;
    const {steps, w, timber, side} = building;

    const rail = timber ? rust : coated,
        tread = timber ? 0x92_62_3f : 0xb5_af_a3;

    const face = timber ? matte : concrete;
    const count = steps.length - 1;
    const points = steps.map(({z, y}) => ({z, y: y - builder.y}));

    for (let i = 0; i < count; i++) {
        const a = points[i];
        const q = points[i + 1];
        const d = q.z - a.z;
        const z = a.z + d * 0.5;
        const {y} = a;
        box(face, timber ? 0x58_42_36 : 0x86_7b_70, 0, y - 0.248, z, w, 0.493, d + 0.008);
        box(face, tread, 0, y - 0.028, z, w + 0.023, 0.058, d + 0.018);
        box(matte, timber ? 0x4d_39_2f : 0x64_5e_56, 0, y - 0.069, a.z - 0.005, w, 0.023, 0.013);

        if (timber) {
            box(matte, 0x44_38_32, 0, y + 0.004, z, w, 0.006, 0.009);
        }
    }

    // tubes for a pram and a bicycle, laid on the projecting nosings
    builder.level(154);

    for (const s of [-1, 1]) {
        const x = (w * 0.5 - 0.049) * s;

        for (let i = 0; i < count; i++) {
            const a = points[i],
                q = points[i + 1];

            const bar = (h, col, diameter) =>
                rod(metal, col, [x, a.y + h, a.z], [x, q.y + h, q.z], diameter, diameter, 6);

            const beam = (k, h) => [k, a.y + h, a.z];
            rod(matte, timber ? 0x69_46_34 : 0x69_64_60, foot(a, x), foot(q, x), 0.137, 0.128);
            bar(1.007, rail, 0.059);
            bar(0.548, rail, 0.035);
            bar(0.274, rail, 0.023);

            if (i % 4 === 0 || i === count - 1) {
                box(metal, rail, x, a.y + 0.471, a.z, 0.051, 1.096, 0.049);
                box(metal, zinc, x, a.y + 0.017, a.z, 0.138, 0.034, 0.117);
            }

            if (!timber) {
                const lane = side * (w * 0.5 - 0.626) + s * 0.267;
                const base = beam(lane, 0.032);
                rod(metal, zinc, base, [lane, q.y + 0.032, q.z], 0.182, 0.018);

                for (const sign of [-1, 1]) {
                    const k = lane + sign * 0.087;
                    rod(metal, 0x57_59_5b, beam(k, 0.046), [k, q.y + 0.046, q.z], 0.016, 0.043);
                }
            }
        }
    }

    builder.level();
};
