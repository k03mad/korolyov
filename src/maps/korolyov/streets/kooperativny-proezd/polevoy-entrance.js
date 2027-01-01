import {buildResidentialSign} from '../../../../city/infrastructure/residential-sign.js';

import {
    polevoyOrigin,
    visitPolevoyRails,
    accessBarrier,
    workshopBarrier,
    zonePost,
} from './polevoy-plan.js';

const alloy = 0xb2_b4_ae;
const red = 0xad_34_30;
const white = 0xeb_e8_d9;
const {PI} = Math;

const buildRailing = (builder, w, end) => {
    const {ground, rod, metal, drum, level} = builder;
    const count = Math.max(1, Math.round(w / 2.134));
    const step = w / count;

    for (let i = 0; i <= (end ? count : count - 1); i++) {
        const x = i * step - w / 2;
        const y = ground(x, 0);
        drum(metal, alloy, x, y + 0.514, 0, 0.033, 1.135, 0.032, 7);
        level(144);

        for (const h of [0.537, 1.011]) {
            rod(metal, alloy, [x, y + h, -0.047], [x, y + h, 0.047], 0.143, 0.143, 9);
        }

        level();
    }

    for (const h of [0.537, 1.011]) {
        rod(
            metal,
            alloy,
            [-w / 2, ground(-w / 2, 0) + h, 0],
            [w / 2, ground(w / 2, 0) + h, 0],
            0.046,
            0.046,
            6,
        );
    }
};

const buildBarrier = (builder, span, school) => {
    const {box, metal, ground} = builder;
    const paint = school ? white : 0xd9_b8_37;
    const half = span / 2;
    const y = ground(0, 0);

    for (const x of [-half, half]) {
        box(metal, red, x, y + 0.429, 0, 0.112, 1.071, 0.113);
    }

    box(metal, paint, 0, y + 0.88, 0, span, 0.098, 0.082);
    const count = school ? 6 : 9;

    for (let i = 0; i < count; i++) {
        box(metal, red, ((i + 0.5) / count - 0.5) * span, y + 0.881, 0, 0.312, 0.101, 0.09);
    }

    if (!school) {
        box(metal, red, half - 0.242, y + 0.46, 0, 0.526, 0.91, 0.218);
        box(metal, red, 0, y + 0.574, 0, span, 0.092, 0.085);
        box(metal, paint, -0.784, y + 0.727, 0, 0.104, 0.335, 0.089);
        box(metal, paint, 0.749, y + 0.727, 0, 0.104, 0.335, 0.089);
    }
};

const buildSpeedMark = builder => {
    const ink = builder.graphic(
        'polevoy-limit-20',
        256,
        256,
        ctx => {
            ctx.strokeStyle = '#dddcd5';
            ctx.lineWidth = 12;
            ctx.beginPath();
            ctx.arc(128, 128, 115, 0, 2 * PI);
            ctx.stroke();
            ctx.fillStyle = ctx.strokeStyle;
            ctx.font = 'bold 131px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('20', 128, 136);
        },
        true,
    );

    builder.panel(ink, 0xd7_d6_d0, 0, 0.053, 0, 1.811, 2.411, 0, -PI / 2);
};

export const registerPolevoyEntrance = (site, frame, cityData) => {
    const f = frame(...polevoyOrigin);
    const east = point => frame(...f.at(...point), f.a - PI / 2);
    const road = cityData.plan.roads[2185];

    visitPolevoyRails(road, (x, z, a, w, end) =>
        site(frame(x, z, a), b => buildRailing(b, w, end), 324, w / 2 + 0.34),
    );

    site(east(zonePost), b => buildResidentialSign(b, true), 302, 1.417);
    site(east(accessBarrier), b => buildBarrier(b, 3.664, true), 253, 2.19);
    site(east(workshopBarrier), b => buildBarrier(b, 5.249, false), 245, 2.978);

    for (const [d, side] of [
        [160.787, -1],
        [151.32, 1],
    ]) {
        const p = road.at(d, side * 1.692);
        site(frame(p.x, p.z, p.a + (side < 0 ? PI : 0)), buildSpeedMark, 185, 2.389);
    }
};
