import {buildYardBins} from '../../../../city/furniture/covered-bins.js';
import {
    buildHelicalSlide,
    buildPlaygroundSwings,
} from '../../parks/playgrounds/playground-equipment.js';

import {bins, sign, slide, swings} from './court-plan.js';
import {buildFamilyClinic} from './family-clinic.js';
import {buildStantsionnaya35} from './houses-35.js';

const iron = 0x44_40_39;

const durylinSign = builder => {
    const {box, metal} = builder;

    for (const s of [-1, 1]) {
        box(metal, 0x93_95_93, 0.817 * s, 1.874, 0, 0.077, 4.427, 0.082);
    }

    const board = builder.graphic('svobodnaya-museum-direction', 768, 354, ctx => {
        ctx.fillStyle = '#eeeede';
        ctx.fillRect(0, 0, 768, 354);
        ctx.strokeStyle = '#363731';
        ctx.lineWidth = 7;
        ctx.strokeRect(7, 7, 754, 340);
        ctx.fillStyle = '#21231f';
        ctx.textAlign = 'left';
        ctx.font = 'bold 59px Arial';
        ctx.fillText('мемориальный', 175, 99, 540);
        ctx.fillText('дом-музей', 175, 191, 510);
        ctx.font = 'bold 61px Arial';
        ctx.fillText('С. Н. ДУРЫЛИНА', 175, 295, 559);
        ctx.beginPath();
        ctx.moveTo(33, 179);
        ctx.lineTo(98, 143);
        ctx.lineTo(98, 165);
        ctx.lineTo(151, 165);
        ctx.lineTo(151, 193);
        ctx.lineTo(98, 193);
        ctx.lineTo(98, 215);
        ctx.fill();
    });

    box(metal, 0x82_81_7a, 0, 3.349, 0.076, 2.526, 1.157, 0.079);
    builder.panel(board, 0xff_ff_ff, 0, 3.349, 0.122, 2.483, 1.137);
};

const clinicFence = builder => {
    const {box, metal, level} = builder;

    for (const s of [-1, 1]) {
        const count = 21;
        const w = 36.242 / count;

        for (let i = 0; i < count; i++) {
            const x = (i - 10) * w;
            const z = 9.517 * s;
            const y = builder.ground(x, z);
            box(metal, iron, x - w / 2, y + 0.734, z, 0.078, 2.113, 0.081);

            for (const h of [0.135, 1.422, 1.654]) {
                box(metal, iron, x, y + h, z, w, 0.039, 0.042);
            }

            level(129);

            for (let j = 1; j < 10; j++) {
                const u = x + w * (j / 10 - 0.5);
                box(metal, iron, u, y + 0.917, z, 0.026, 1.611, 0.024);

                if (j % 2) {
                    builder.drum(metal, iron, u, y + 1.732, z, 0.053, 0.153, 0.009, 5);
                }
            }

            level();
        }
    }
};

export const registerStationHouses = (block, site, frame, cityData) => {
    block(
        8445,
        (builder, b) => {
            buildFamilyClinic(builder, b);
            clinicFence(builder);
        },
        0,
        843,
    );

    block(8421, buildStantsionnaya35);
    block(8631, buildStantsionnaya35);
    site(frame(...sign), durylinSign, 215);
    const {x, z, a} = cityData.architecture[8421];
    const court = frame(x, z, a);

    for (const [[u, v, turn], draw] of [
        [slide, buildHelicalSlide],
        [bins, buildYardBins],
        [swings, buildPlaygroundSwings],
    ]) {
        site(frame(...court.at(u, v), a + turn), draw, 319, 7);
    }
};
