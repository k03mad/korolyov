import {buildDepartureBoard} from '../stations/concourses.js';

const graphite = 0x2a_2d_32;

const drawStationClock = (ctx, seconds) => {
    ctx.fillStyle = '#e0dfd6';
    ctx.fillRect(0, 0, 192, 192);
    ctx.save();
    ctx.translate(96, 96);
    ctx.fillStyle = '#282a2b';

    for (let i = 0; i < 60; i++) {
        const hour = i % 5 === 0;
        ctx.fillRect(hour ? -2.7 : -1.2, -87, hour ? 5.4 : 2.4, hour ? 15 : 6);
        ctx.rotate(Math.PI / 30);
    }

    for (const [period, length, width] of [
        [43_200, 48, 8],
        [3600, 69, 6],
        [60, 79, 2],
    ]) {
        ctx.save();
        ctx.rotate(((seconds % period) * 2 * Math.PI) / period);

        if (period === 60) {
            ctx.fillStyle = '#c83329';
        }

        ctx.fillRect(-width * 0.5, -length, width, length + 11);
        ctx.restore();
    }

    ctx.restore();
};

export const buildPlatformClock = builder => {
    const {box, metal, panel} = builder;
    box(metal, 0x88_8d_8f, 1.614, 1.657, 0, 0.118, 3.407, 0.131);
    box(metal, graphite, 0.067, 3.331, 0, 3.183, 0.106, 0.103);
    box(metal, graphite, -1.167, 2.911, 0, 0.715, 0.729, 0.181);
    const dial = builder.graphic('podlipki-clock', 192, 192, null, true);

    for (const dir of [-1, 1]) {
        panel(dial, 0xff_ff_ff, -1.167, 2.911, dir * 0.095, 0.583, 0.583, dir === 1 ? 0 : Math.PI);
    }

    let updateBoard;

    builder.pose(
        0.321,
        2.911,
        0,
        0,
        () => {
            updateBoard = buildDepartureBoard(builder, 0, 0, 0, 0);
        },
        0.497,
    );

    const ctx = dial.map.image.getContext('2d');

    const update = time => {
        updateBoard(time);
        // the analogue dial runs on Moscow time, train arrivals follow the simulation
        const seconds = Math.floor(Date.now() / 1000) + 3 * 3600;

        if (dial.userData.seconds !== seconds) {
            dial.userData.seconds = seconds;
            drawStationClock(ctx, seconds);
            dial.map.needsUpdate = true;
        }
    };

    update(0);
    return update;
};
