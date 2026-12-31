import {random} from '../../../../core/planar.js';

// the birch and pine edges flank the cut, opening out at the valve houses
export const plantChelyuskinskayaWoods = (cityData, tree) => {
    const rnd = random(250_238);
    const {chelyuskinskaya} = cityData.trains;

    const wood = (x, z) => {
        if (
            cityData.courtSurface(x, z, 1.47) ||
            cityData.foot(x, z, 1.26) ||
            cityData.houseAt(x, z, 2.911)
        ) {
            return;
        }

        if (Math.abs(x + 3991.25) < 24 && Math.abs(z + 3987.5) < 24) {
            return;
        }

        if (z < -3910 && z > -4140 && x > -4240 && x < -4028) {
            const across = (x + 4126) * 0.747 - (z + 4008) * 0.665;

            if (across > -44 && across < 41) {
                return;
            }
        }

        const t = rnd();
        let kind;

        if (t < 0.459) {
            kind = t < 0.17 ? 2 : 6;
        } else {
            kind = t < 0.793 ? 1 : 3;
        }

        tree(x, z, 10.8 + rnd() * 11.46, kind, true);
    };

    for (const side of [-1, 1]) {
        const track = chelyuskinskaya[side < 0 ? 3 : 0];

        for (let d = -38; d < track.length + 46; d += 5.318) {
            const clearing = d > 641 && d < 875;
            const strip = clearing ? 18.41 : 10.778;
            const margin = d > 856 && d < 1183 ? 16.8 : strip;
            const depth = side < 0 && d > 833 && d < 1356 ? 134.78 : 67.49;

            for (let r = margin + Math.sin(d * 0.079) * 2.272; r < depth; r += 5.022) {
                if (r > depth * 0.78 && rnd() < 0.359) {
                    continue;
                }

                const m = d + rnd() * 5.28;
                const p = track.at(m, side * (r + rnd() * 5.138));
                wood(p.x + (m - p.d) * p.s, p.z - (m - p.d) * p.c);
            }
        }
    }

    for (const [x, z, width, depth, n] of [
        [-4153, -3980, 69, 106, 119],
        [-4098, -4108, 77, 102, 159],
        [-4224, -4061, 53, 128, 214],
        [-4041, -3927, 51, 111, 113],
        [-4021, -4016, 68, 82, 184],
        [-3971, -3948, 68, 59, 132],
    ]) {
        for (let i = 0; i < n; i++) {
            wood(x + (rnd() - 0.5) * width, z + (rnd() - 0.5) * depth);
        }
    }
};
