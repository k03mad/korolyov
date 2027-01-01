import {buildRoadSignGroup} from '../../../../city/roads/restriction-signs.js';

import {matrosovaSigns, mirrors} from './matrosova-plan.js';
import {buildMatrosovaPlayground} from './matrosova-playground.js';
import {westCourtOrigin} from './west-courts-plan.js';

const paintWarning = (ctx, w, h) => {
    ctx.save();
    ctx.scale(w / 256, h / 256);
    ctx.strokeStyle = '#ffffff';
    ctx.fillStyle = '#ffffff';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const line = (width, ...points) => {
        ctx.lineWidth = width;
        ctx.beginPath();

        for (const p of points) {
            ctx.lineTo(...p);
        }

        ctx.stroke();
    };

    line(12, [128, 14], [244, 237], [12, 237], [128, 14]);

    const runner = (x, y, k) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(k, k);
        ctx.beginPath();
        ctx.arc(-7, -17, 9, 0, Math.PI * 2);
        ctx.fill();
        line(12, [0, 0], [11, 28]);
        line(7, [-23, 13], [-17, -2], [0, 1], [9, 9], [28, 11]);
        line(9, [-7, 63], [-8, 39], [10, 27], [21, 47], [41, 48]);
        ctx.restore();
    };

    runner(107, 128, 1.24);
    runner(154, 154, 0.892);
    ctx.restore();
};

const paintApproach = (builder, station, dir, school) => {
    const r = builder.data.plan.roads[2222];

    const icon = builder.graphic(
        school ? 'school-road-triangle' : 'stroiteley-20',
        256,
        256,
        school
            ? paintWarning
            : (ctx, w, h) => {
                  ctx.strokeStyle = '#ffffff';
                  ctx.lineWidth = 13;
                  ctx.beginPath();
                  ctx.arc(w * 0.5, h * 0.5, 119, 0, Math.PI * 2);
                  ctx.stroke();
                  ctx.fillStyle = '#ffffff';
                  ctx.textAlign = 'center';
                  ctx.font = 'bold 142px Arial';
                  ctx.fillText('20', 128, 179, 174);
              },
        true,
    );

    const point = (u, v) => {
        const d = station + (v - 0.5) * dir * (school ? 4.514 : 3.846);
        const p = r.at(d, dir * (1.742 + 2.071 * (u - 0.5)));
        const [x, z] = builder.f.local(p.x, p.z);
        return [x, builder.ground(x, z) + r.lift(d) + 0.036, z, u, v];
    };

    builder.skin(icon, 0xde_db_cd, [
        [point(0, 0), point(1, 0)],
        [point(0, 1), point(1, 1)],
    ]);
};

const hood = (r, depth) =>
    Array.from({length: 15}, (_, j) => {
        const angle = (j / 14 - 0.5) * 2.617;
        return [r * Math.sin(angle), 2.829 + r * Math.cos(angle), depth];
    });

const buildParkingMirrors = builder => {
    const {box, metal, matte, drum, orb, pose, skin, ground} = builder;
    const steel = 0x8d_92_94;
    const rim = 0xc9_91_50;

    for (const [x, z, a] of mirrors) {
        pose(x, ground(x, z), z, a, () => {
            drum(metal, steel, 0, 1.286, 0, 0.057, 3.012, 0.051, 9);
            box(metal, steel, 0, 2.77, 0.093, 0.092, 0.138, 0.222);
            orb(metal, rim, 0, 2.829, 0.215, 0.411, 0.414, 0.138, 15);
            orb(builder.glass, 0xdc_e1_e4, 0, 2.829, 0.247, 0.39, 0.395, 0.147, 17);

            skin(matte, rim, [hood(0.416, 0.176), hood(0.439, 0.43)]);
        });
    }

    const [x, z] = mirrors[0];

    pose(x, ground(x, z), z, -Math.PI * 0.5, () => {
        box(metal, steel, -0.347, 1.837, 0, 0.836, 0.839, 0.047);
        box(matte, 0xf6_f5_ed, -0.347, 1.837, 0.034, 0.802, 0.804, 0.025);
        box(matte, 0x20_51_ac, -0.347, 1.837, 0.053, 0.746, 0.748, 0.023);
        builder.panel(builder.letters('P'), 0xff_ff_ff, -0.347, 1.846, 0.077, 1.268, 0.761);
    });
};

const buildCrossingDetails = builder => {
    buildRoadSignGroup(builder, matrosovaSigns);
    builder.level(168);
    paintApproach(builder, 154.394, 1, true);
    paintApproach(builder, 272.512, -1, false);
    buildParkingMirrors(builder);
    builder.level();
};

export const registerMatrosovaCorner = (site, frame) => {
    const f = frame(...westCourtOrigin);
    site(f, buildCrossingDetails, 373, 117);
    site(f, buildMatrosovaPlayground, 391, 145);
};
