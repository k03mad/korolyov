import {buildCastTower} from '../../../../city/architecture/apartments/cast-in-place.js';
import {buildConcreteFrame} from '../../../../city/architecture/concrete-frame.js';
import {buildConstructionSite} from '../../../../city/infrastructure/construction/site-fixtures.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {
    kaliningradskaya9Site,
    kaliningradskaya9Towers,
    KALININGRADSKAYA9_FLOOR_HEIGHT,
    KALININGRADSKAYA9_PLINTH_HEIGHT,
    getKaliningradskaya9Height,
} from './houses-9-plan.js';

const iron = 0x49_44_43;
const edge = 0xd6_cf_c6;
const brown = 0xad_73_3c;
const yellow = 0xc9_97_47;
const {PI} = Math;

const raft = (builder, x, z, w, d, h) => {
    const y = builder.ground(x, z);

    builder.pose(x, y, z, 0, () => {
        builder.box(builder.concrete, edge, 0, h * 0.5 - 0.238, 0, w, h + 0.451, d);

        for (const dir of [-1, 1]) {
            const v = d * 0.5 * dir;
            builder.box(builder.matte, brown, 0, h - 0.207, v, w + 0.144, 0.379, 0.189);
            builder.box(builder.matte, yellow, 0, h + 0.038, v, w + 0.172, 0.143, 0.216);
            builder.level(221);
            const n = Math.round(w / 0.623);

            for (let j = 0; j <= n; j++) {
                const u = (j / n - 0.5) * w;
                const rise = 0.784 + 0.103 * Math.sin(x + j * 0.331);

                builder.box(
                    builder.metal,
                    iron,
                    u,
                    h + rise * 0.5,
                    v - 0.621 * dir,
                    0.043,
                    rise,
                    0.041,
                );

                builder.box(
                    builder.metal,
                    iron,
                    u + 0.144,
                    h + rise * 0.451,
                    v - 0.372 * dir,
                    0.044,
                    rise * 0.89,
                    0.041,
                );

                if (j % 2) {
                    builder.box(
                        builder.matte,
                        yellow,
                        u,
                        h * 0.552,
                        v + dir * 0.112,
                        0.126,
                        h + 0.41,
                        0.119,
                    );
                }
            }

            builder.box(builder.metal, iron, 0, h + 0.574, v - 0.621 * dir, w, 0.034, 0.036);
            builder.level();
        }
    });
};

const basement = builder => {
    const {pose, box, level, ground} = builder;

    pose(30.027, 0, -7.016, PI * 0.5, () => {
        buildConcreteFrame(builder, 122.297, 10.863, 1, {
            h: KALININGRADSKAYA9_PLINTH_HEIGHT - 0.156,
            base: 0.156,
            works: 0,
            top: true,
        });
    });

    raft(builder, -12.394, 88.909, 21.434, 8.61, 0.716);
    raft(builder, 14.029, 91.063, 21.862, 9.426, 1.617);
    raft(builder, -8.742, -68.647, 35.446, 6.674, 1.508);
    raft(builder, 41.842, 92.661, 6.858, 6.863, 1.923);
    const a = -35.408;

    for (const z of [111.692, 123.859]) {
        const y = ground(a, z);
        box(builder.metal, iron, a, y + 1.763, z, 0.243, 3.719, 0.233);
        box(builder.lamp, builder.light(0xff_95_41), a, y + 3.717, z, 0.169, 0.217, 0.168);
    }

    level(351);

    for (const dir of [-1, 1]) {
        const x = -29.555,
            z = 117.814 + dir * 6.084;

        box(builder.metal, iron, x, ground(x, z) + 1.286, z, 10.843, 2.426, 0.152);
        box(builder.corrugated, 0x82_a5_9a, x, ground(x, z) + 1.284, z, 10.893, 2.271, 0.21);

        box(
            builder.metal,
            iron,
            x,
            ground(x, z) + 1.253,
            z - dir * 0.152,
            10.789,
            0.124,
            0.122,
            0,
            0,
            0.207 * dir,
        );
    }

    level();
};

export const registerKaliningradskaya9Sites = site => {
    const origin = createSiteFrame(...kaliningradskaya9Site.origin);
    buildConstructionSite(site, origin, kaliningradskaya9Site, 136);
    site(origin, basement, 777, 113);

    for (const [j, [x, z, a, w, d, n]] of kaliningradskaya9Towers.entries()) {
        site(
            createSiteFrame(...origin.at(x, z), origin.a + a),
            p => {
                buildCastTower(
                    p,
                    w,
                    d,
                    n,
                    KALININGRADSKAYA9_PLINTH_HEIGHT,
                    KALININGRADSKAYA9_FLOOR_HEIGHT,
                    1.352 + j * 0.452,
                );
            },
            getKaliningradskaya9Height(n) > 20 ? 1697 : 1042,
            24,
        );
    }
};
