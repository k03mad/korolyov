import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

const ochre = 0xe7_b8_62;
const porcelain = 0xf1_ef_e6;
const grey = 0x65_65_69;
const slate = 0x38_78_74;
const oak = 0x55_32_26;
const {PI} = Math;

const lunette = (builder, x, y, z, r, glass = false) => {
    const {box, matte, metal, skin, rod} = builder;

    const arc = Array.from({length: 19}, (_, i) => [
        x + r * Math.cos((i * PI) / 18),
        y + r * Math.sin((i * PI) / 18),
        z,
    ]);

    skin(matte, glass ? 0x44_4c_4f : porcelain, [arc, arc.map(([u]) => [u, y - 0.041, z])]);

    if (glass) {
        for (let i = 3; i < 18; i += 3) {
            rod(metal, grey, [x, y, z + 0.086], arc[i], 0.054, 0.055);
        }

        for (let i = 1; i <= 18; i++) {
            rod(matte, porcelain, arc[i - 1], arc[i], 0.212, 0.337);
        }

        box(matte, porcelain, x, y, z, 2 * r + 0.313, 0.189, 0.448);
    }
};

const doors = (builder, x, y, z, tint) => {
    const {box, matte, glass, metal} = builder;
    box(matte, 0x38_36_34, x, y + 1.348, z, 2.117, 2.724, 0.384);

    for (const s of [-1, 1]) {
        box(matte, tint, x + s * 0.49, y + 1.292, z + 0.148, 0.948, 2.527, 0.144);
        box(glass, 0x40_46_4a, x + s * 0.491, y + 1.836, z + 0.239, 0.673, 1.027, 0.046);
        box(metal, 0xb7_94_56, x + s * 0.142, y + 1.152, z + 0.309, 0.045, 0.584, 0.096);
    }
};

const portico = builder => {
    const {box, rod, matte, metal, level, panel, letters} = builder;
    const pitch = 3.331;
    const span = pitch * 10;
    box(matte, porcelain, 0, 4.001, 1.019, span + 0.37, 0.412, 2.416);
    box(matte, porcelain, 0, 16.743, 1.047, span + 0.343, 0.774, 2.395);
    box(matte, porcelain, 0, 18.469, 0.93, span, 2.918, 2.603);
    box(metal, slate, 0, 18.164, 1.017, span + 0.327, 0.175, 2.709);

    for (const [i, w] of [
        span * 0.93,
        span * 0.77,
        span * 0.539,
        span * 0.279,
        span * 0.103,
    ].entries()) {
        const y = 20.12 + 0.381 * i;
        box(matte, porcelain, 0, y, 1.067, w, 0.418, 2.291);
        box(metal, slate, 0, y + 0.201, 1.084, w + 0.101, 0.069, 2.467);
    }

    panel(
        letters('МОСКОВСКИЙ   ЛЕСОТЕХНИЧЕСКИЙ   ИНСТИТУТ'),
        0x8e_53_3e,
        0,
        19.147,
        2.254,
        22.25,
        0.588,
    );

    for (let i = 0; i < 10; i++) {
        const x = (i - 4.5) * pitch;

        const shaft = (r, b, h) =>
            rod(matte, porcelain, [x, b, 1.323], [x, h, 1.323], r * 2, r * 2, 16);

        box(matte, porcelain, x, 4.259, 1.323, 1.77, 0.218, 1.776);
        shaft(0.731, 4.284, 4.617);
        shaft(0.557, 4.586, 15.683);
        shaft(0.663, 15.653, 16.203);
        box(matte, porcelain, x, 16.24, 1.323, 1.826, 0.299, 1.784);
        level(217);

        for (let j = 0; j < 8; j++) {
            const t = j * PI * 0.25;
            const at = (d, h) => [x + d * Math.cos(t), h, 1.323 + d * Math.sin(t)];
            rod(matte, porcelain, at(0.541, 15.483), at(0.884, 16.113), 0.266, 0.155, 6);
        }

        level();
    }

    for (let i = -4; i <= 4; i++) {
        const x = pitch * i;
        lunette(builder, x, 7.292, 0.204, 0.984);

        if (Math.abs(i) <= 1) {
            box(matte, grey, x, 2.123, 0.212, 2.642, 3.396, 0.064);
            doors(builder, x, 0.612, 0.386, 0x3c_3c_3e);
        }
    }

    buildStoop(builder, 0, 0.404, 12.489, 0.61, 4, 0.144, 1.676, false);
    box(metal, slate, 0, 4.176, 2.284, span + 0.432, 0.113, 0.222);

    for (const s of [-1, 1]) {
        box(metal, 0x24_3d_52, s * 1.665, 2.319, 0.304, 0.891, 1.022, 0.111);
        box(metal, 0xe3_c0_73, s * 1.665, 2.725, 0.369, 0.679, 0.095, 0.041);
    }
};

const mainHall = (builder, b) => {
    const {box, matte, metal, pose} = builder;

    tracedWalls(builder, b, 18.339, ochre, (i, w) => {
        const rear = i === 9 || i === 10 || i === 11;
        const narrow = w < 5;
        const n = i === 2 ? 15 : Math.max(1, Math.round(w / 3.243));
        const width = narrow || rear ? 0 : 1.689;
        const tile = wallFinish.stucco;

        casements(builder, 0, 0.118, w, 1, {
            n,
            width,
            base: 0.403,
            h: 3.629,
            tint: grey,
            tile,
            kind: wallStyle.transom,
            cap: 0.057,
            height: 1.993,
        });

        casements(builder, 0, 0.117, w, 3, {
            n,
            width,
            base: 4.064,
            h: 4.032,
            tint: ochre,
            tile,
            kind: wallStyle.transom,
            cap: 2.182,
            height: 2.213,
            pipe: !narrow,
            plinth: 0,
        });

        for (const y of [4.066, 16.323, 18.173]) {
            box(matte, porcelain, 0, y, 0.171, w + 0.154, y > 16 ? 0.392 : 0.179, 0.487);
        }

        box(metal, slate, 0, 18.367, 0.172, w + 0.232, 0.116, 0.562);

        if (i === 2) {
            portico(builder);
        }

        if (i === 0 || i === 4 || i === 5 || i === 15) {
            for (let k = 1; k < n; k += 3) {
                box(matte, porcelain, w * (k / n - 0.5), 10.267, 0.21, 0.861, 12.468, 0.323);
            }
        }
    });

    pose(0, 0, -22.481, 0, () => buildSlateRoof(builder, 154.384, 18.232, 18.42, 3.067, slate, 0));
    pose(0, 0, -24.077, 0, () => buildSlateRoof(builder, 36.57, 22.071, 19.061, 3.389, slate, 0));

    for (const s of [-1, 1]) {
        pose(68.11 * s, 0, 1.18, PI * 0.5, () =>
            buildSlateRoof(builder, 65.821, 18.417, 18.4, 3.014, slate, 2),
        );
    }

    for (const s of [-1, 1]) {
        box(matte, 0x66_6a_6c, s * 19.817, 19.827, -14.518, 4.25, 3.159, 4.076);
        box(metal, slate, s * 19.817, 21.417, -14.518, 4.464, 0.179, 4.333);
    }
};

const residenceEntrance = builder => {
    const {box, matte} = builder;
    box(matte, porcelain, 0, 3.682, 0.416, 10.447, 7.079, 0.633);
    box(matte, porcelain, 0, 7.217, 0.561, 10.697, 0.274, 0.992);
    box(matte, porcelain, 0, 7.039, 0.441, 10.572, 0.096, 0.947);

    for (const s of [-1, 1]) {
        for (const x of [2.216, 5.028]) {
            box(matte, porcelain, s * x, 3.665, 0.724, 0.453, 6.53, 0.565);
        }

        casements(builder, s * 3.584, 0.844, 2.41, 2, {
            n: 1,
            width: 1.393,
            base: 0.521,
            h: 3.18,
            height: 1.721,
            tint: porcelain,
            tile: wallFinish.stucco,
            kind: wallStyle.transom,
            cap: 0.14,
        });

        box(matte, porcelain, s * 1.315, 1.945, 0.846, 0.29, 3.293, 0.393);
    }

    doors(builder, 0, 0.469, 0.931, oak);
    box(matte, porcelain, 0, 3.437, 0.93, 3.264, 0.217, 0.574);
    lunette(builder, 0, 4.593, 0.884, 1.176, true);
    buildStoop(builder, 0, 0.991, 3.961, 0.477, 3, 0.148, 1.035);
    ramp(builder, 1.957, 1.409, 0.463, 3.133);
};

const residence = (builder, b) => {
    const {box, matte, pose} = builder;
    const tint = 0xe6_c2_83;

    tracedWalls(builder, b, 16.531, tint, (i, w) => {
        casements(builder, 0, 0.108, w, 5, {
            n: i === 6 ? 25 : Math.round(w / 3.228),
            width: 1.581,
            height: 1.755,
            h: 3.127,
            base: 0.573,
            cap: 0.325,
            kind: wallStyle.transom,
            tint,
            tile: wallFinish.stucco,
            pipe: true,
        });

        for (const y of [0.591, 6.844, 12.969, 16.257]) {
            box(matte, porcelain, 0, y, 0.179, w + 0.217, y > 16 ? 0.312 : 0.122, 0.338);
        }

        if (i === 6) {
            residenceEntrance(builder);
        }
    });

    pose(0, 0, -10.02, 0, () =>
        buildSlateRoof(builder, 79.073, 20.36, 16.564, 2.969, 0xb7_ba_b8, 3),
    );

    for (const s of [-1, 1]) {
        pose(s * 30.47, 0, 0, PI * 0.5, () =>
            buildSlateRoof(builder, 40.48, 18.097, 16.557, 2.956, 0xb7_ba_b8, 1),
        );
    }
};

export const registerInstituteBuildings = block => {
    block(1425, mainHall, PI * 0.5, 2136);
    block(1422, residence, 0, 1325);
};
