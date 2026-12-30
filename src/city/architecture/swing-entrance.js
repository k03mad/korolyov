import * as T from 'three';

import {createGeometryBuilder} from '../../engine/geometry/assembly.js';

// a pair of steel leaves rotates into the yard, clear of the street and of the footway
export const buildSwingEntrance = (builder, arched = false, half = 3.128) => {
    const {box, metal} = builder;
    const leaves = [];
    const fence = 0x32_33_36;

    for (const s of [-1, 1]) {
        const x = half * s,
            y = builder.ground(x, 0);

        box(metal, fence, x, y + 0.846, 0, 0.172, 2.117, 0.168);
        box(metal, 0x53_57_56, x, y + 1.926, 0, 0.231, 0.108, 0.223);

        const door = new T.Group(),
            q = createGeometryBuilder(door);

        builder.g.add(door);
        door.position.set(x, y + 0.117, 0);
        const width = half - 0.094;

        const tip = (t, h = 0) => [
            -s * width * t,
            1.392 + h + (arched ? 0.27 * Math.sin(t * 1.571) : 0),
            0,
        ];

        for (let i = 0; i < 18; i++) {
            const t = (i + 0.5) / 18;
            q.rod(metal, fence, [-s * t * width, 0, 0], tip(t), 0.034, 0.036);
            q.rod(metal, fence, tip(i / 18), tip((i + 1) / 18), 0.055, 0.061);
        }

        q.box(metal, fence, -s * width * 0.5, 0.029, 0, width, 0.061, 0.071);
        q.box(metal, fence, -s * width * 0.5, 0.526, 0, width, 0.047, 0.046);
        q.rod(metal, fence, [-s * width, 0.02, 0], tip(1), 0.072, 0.061);

        if (!arched) {
            q.rod(metal, fence, [0, 0.059, 0], tip(0.988), 0.042, 0.057);
        }

        if (s === 1) {
            q.box(metal, 0xb2_23_24, -0.67 * width, 1.099, 0.044, 1.087, 0.457, 0.056);

            q.panel(
                builder.letters('ВЪЕЗД ТОЛЬКО'),
                0xff_fb_f0,
                -0.67 * width,
                1.198,
                0.078,
                0.953,
                0.108,
            );

            q.panel(
                builder.letters('ДЛЯ ЖИТЕЛЕЙ'),
                0xff_fb_f0,
                -0.67 * width,
                1.013,
                0.078,
                0.953,
                0.107,
            );
        }

        q.finish();
        leaves.push([door, s]);
    }

    let opened = 0;
    let last = -1;
    const {x, z, c, s} = builder.f;

    return (time, car) => {
        const dx = car.x - x,
            dz = car.z - z;

        const along = dx * c + dz * s,
            depth = dz * c - dx * s;

        const approach = Math.max(0, Math.sign(depth) * ((car.vx || 0) * s - (car.vz || 0) * c));
        const speed = Math.hypot(car.vx || 0, car.vz || 0);

        const near =
            Math.abs(along) < 5.96 && Math.abs(depth) < 9.871 + approach * 0.856 + 3.358 * opened;

        const onStreet = depth > 0 && Math.abs(along) < 7.46 && depth < 13.117 && speed < 9.36;
        const dt = Math.max(0, Math.min(0.091, time - last));
        opened = Math.max(0, Math.min(1, opened + dt * (near || onStreet ? 1.787 : -1.152)));

        if (Math.abs(depth) < 6.164 + speed * 0.112 && Math.abs(along) < 4.618) {
            opened = 1;
        }

        last = time;

        for (const [door, k] of leaves) {
            door.rotation.y = -k * 1.541 * opened * opened * (3 - 2 * opened);
        }
    };
};
