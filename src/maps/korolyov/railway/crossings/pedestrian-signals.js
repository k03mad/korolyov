import {Group} from 'three';

import {createGeometryBuilder} from '../../../../engine/geometry/assembly.js';
import {drawPedestrianSignal} from '../../../../traffic/simulation/traffic-lights.js';

const graphite = 0x29_2a_27;
const white = 0xf0_ed_dc;

const warning = builder =>
    builder.graphic('rail warning', 288, 376, (ctx, w, h) => {
        ctx.fillStyle = '#f9f4e3';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#b72922';
        ctx.fillRect(6, 6, w - 12, h * 0.31);
        ctx.textAlign = 'center';
        ctx.font = '900 47px Arial';
        ctx.fillStyle = 'white';
        ctx.fillText('ВНИМАНИЕ!', w / 2, 80, w - 24);
        ctx.fillStyle = '#282220';
        ctx.font = '900 67px Arial';
        ctx.fillText('БЕРЕГИСЬ', w / 2, 227, w - 20);
        ctx.fillText('ПОЕЗДА', w / 2, 325, w - 20);
    });

const noRunning = builder =>
    builder.graphic('rail no running', 288, 376, (ctx, w, h) => {
        ctx.fillStyle = '#eeeada';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#bd352b';
        ctx.fillRect(6, h - 96, w - 12, 90);
        ctx.lineWidth = 19;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#28261f';
        ctx.beginPath();
        ctx.moveTo(88, 126);
        ctx.lineTo(116, 83);
        ctx.lineTo(156, 121);
        ctx.lineTo(134, 164);
        ctx.lineTo(84, 193);
        ctx.moveTo(135, 104);
        ctx.lineTo(179, 135);
        ctx.lineTo(221, 118);
        ctx.moveTo(145, 144);
        ctx.lineTo(172, 174);
        ctx.lineTo(196, 216);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(164, 76, 19, 0, Math.PI * 2);
        ctx.fillStyle = '#28261f';
        ctx.fill();
        ctx.strokeStyle = '#bd352b';
        ctx.lineWidth = 24;
        ctx.beginPath();
        ctx.arc(144, 139, 116, 0, Math.PI * 2);
        ctx.moveTo(63, 58);
        ctx.lineTo(225, 220);
        ctx.stroke();
    });

export const buildPedestrianSignals = (builder, walk) => {
    const {w, g, box, metal, matte, panel, drum, level, ground, light, graphic, pose} = builder;
    const lamps = walk.hasLights ? [new Group(), new Group()] : [];
    const lenses = lamps.map(group => createGeometryBuilder(group));

    for (const {at, post, side} of walk.ends) {
        const y = ground(post, at);
        const angle = side > 0 ? 0 : Math.PI;
        const height = walk.hasLights ? 3.13 : 1.817;
        drum(metal, 0x88_8c_8c, post, y + height / 2 - 0.05, at, 0.062, height + 0.12, 0.057, 8);

        pose(post, y, at, angle, () => {
            box(metal, graphite, 0, 1.486, 0.072, 0.407, 0.54, 0.047);

            panel(
                walk.name === 'arcade' ? noRunning(builder) : warning(builder),
                white,
                0,
                1.486,
                0.101,
                0.394,
                0.524,
            );

            if (!walk.hasLights) {
                return;
            }

            box(matte, graphite, 0, 2.573, 0.112, 0.39, 0.833, 0.256);
            box(metal, 0x66_6c_69, 0, 2.55, -0.062, 0.127, 0.73, 0.114);
            level(198);

            for (const h of [2.383, 2.764]) {
                builder.orb(matte, 0x0d_12_11, 0, h, 0.24, 0.158, 0.159, 0.031, 12);
                box(metal, graphite, 0, h + 0.174, 0.343, 0.356, 0.031, 0.26);
            }

            level();
        });

        for (const [i, lens] of lenses.entries()) {
            const go = i === 0;

            const face = graphic(
                go ? 'rail walk' : 'rail stop',
                96,
                96,
                ctx => drawPedestrianSignal(ctx, go),
                true,
            );

            const h = y + (go ? 2.383 : 2.764);

            lens.panel(
                face,
                light(0xff_ff_ff, 2.142),
                post,
                h,
                at + side * 0.279,
                0.393,
                0.393,
                angle,
            );

            lens.panel(
                builder.shadow,
                light(go ? 0x24_f9_60 : 0xff_29_15, 1.558),
                post,
                h,
                at + side * 0.293,
                0.65,
                0.65,
                angle,
            );
        }
    }

    if (!walk.hasLights) {
        return;
    }

    for (const [i, lens] of lenses.entries()) {
        lens.finish();
        g.add(lamps[i]);
    }

    return () => {
        const stop = w.isTrainApproaching(walk.passages);
        lamps[0].visible = !stop;
        lamps[1].visible = stop;
    };
};
