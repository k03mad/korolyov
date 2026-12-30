import {clamp} from '../../core/planar.js';
import {MAX_SPEED_KMH} from '../../physics/vehicle-dynamics.js';
import {createLaneDisplay} from '../../ui/hud/lane-icons.js';

const tools = ctx => {
    const label = (
        msg,
        x,
        y,
        k = 27,
        color = 'white',
        weight = 500,
        align = 'center',
        max = 900,
    ) => {
        ctx.fillStyle = color;
        ctx.font = `${weight} ${k}px Arial`;
        ctx.textAlign = align;
        ctx.fillText(msg, x, y, max);
    };

    const fill = (color, x, y, w, h, r = 0) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);
        ctx.fill();
    };

    const line = (color, width, ...points) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath();
        points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
    };

    return {label, fill, line};
};

const gear = pose => {
    if (pose.gear === -1) {
        return 'R';
    }

    return pose.speed < 0.2 ? 'N' : `D${pose.gear}`;
};

const temperature = '+19 °С';

const clock = t => {
    const n = (767 + Math.floor(t / 60)) % 1440;
    return `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
};

const telltales = (ctx, world, pose) => {
    const {line, fill, label} = tools(ctx);
    ctx.save();

    const x = world.car ? 432 : 394,
        y = world.car ? 67 : 44;

    const beam = world.highBeam ? '#51a1ff' : '#76eda6';
    ctx.lineWidth = 4;
    ctx.strokeStyle = beam;
    ctx.beginPath();
    ctx.ellipse(x, y, 11.8, 11.8, 0, -1.47, 1.47);
    ctx.closePath();
    ctx.stroke();

    for (let i = -1; i <= 1; i++) {
        line(beam, 3.8, [x - 4, y + i * 8], [x - 19, y + i * 8 + (world.highBeam ? 0 : 6)]);
    }

    if (pose.brake) {
        const u = world.car ? 585 : 637;
        label('!', u, y + 10, 29, '#ff4538', 700);

        for (const dir of [-1, 1]) {
            const a = dir === 1 ? 0 : Math.PI;
            ctx.beginPath();
            ctx.arc(u, y, 15, a - 1.153, a + 1.153);
            ctx.strokeStyle = '#ff4932';
            ctx.lineWidth = 3.1;
            ctx.stroke();
        }
    }

    if (Math.abs(pose.slip) > 0.259 && pose.speed > 5) {
        label('ESP', world.car ? 644 : 710, y + 11, 21, '#ffa04c', 650);
    }

    for (const s of [-1, 1]) {
        if ((world.indicators || 0) & (s < 0 ? 1 : 2)) {
            const telltalesX = 512 + (world.car ? 213 : 347) * s;
            ctx.fillStyle = '#56ffab';
            ctx.beginPath();

            for (const [a, b] of [
                [-25, -9],
                [0, -9],
                [0, -23],
                [28, 0],
                [0, 23],
                [0, 9],
                [-25, 9],
            ]) {
                ctx.lineTo(telltalesX + a * s, y + 14 + b);
            }

            ctx.fill();
        }
    }

    if (world.car) {
        fill('#193143', 121, 314, 782, 4);
        fill('#54cdeb', 121, 314, 782 * pose.boost, 4);
    }

    ctx.restore();
};

const glyph = (ctx, pose, world) => {
    const {fill, line} = tools(ctx);
    const coat = ctx.createLinearGradient(449, 0, 575, 0);

    for (const [t, col] of [
        [0, '#274565'],
        [0.163, '#7c9aab'],
        [0.341, '#d7e3e1'],
        [0.624, '#c7dce9'],
        [0.855, '#7494ad'],
        [1, '#213c51'],
    ]) {
        coat.addColorStop(t, col);
    }

    const light = pose.brake ? '#ff3e1a' : '#d13c30';

    if (world.car) {
        fill('#112030', 450, 219, 124, 13, 6);

        for (const s of [-1, 1]) {
            fill('#11151d', s < 0 ? 462 : 540, 191, 21, 30, 4);
        }

        fill(coat, 462, 141, 100, 73, 11);
        fill('#192c3a', 469, 149, 86, 33, 6);
        fill('#384e65', 475, 152, 74, 7, 3);
        fill('#1f2c3a', 464, 197, 96, 11, 4);

        for (const s of [-1, 1]) {
            fill(light, s < 0 ? 465 : 547, 176, 12, 22, 4);
        }

        fill('#41586b', 488, 178, 48, 29, 6);
        fill('#b4c6cf', 491, 180, 42, 19, 4);
        fill('#fff5d5', 499, 188, 26, 6);
        line('#e1e7f8', 3, [473, 209], [551, 209]);
    } else {
        fill('#111521', 448, 96, 128, 172, 46);
        fill(coat, 464, 101, 96, 157, 31);
        fill('#12202b', 472, 126, 80, 107, 22);
        fill('#2b414e', 481, 130, 62, 16, 6);
        fill(coat, 478, 162, 68, 57, 9);
        line('#526d7d', 3, [483, 229], [541, 229]);

        for (const s of [-1, 1]) {
            fill('#ddeffc', s < 0 ? 473 : 526, 114, 25, 7, 4);
            fill(light, s < 0 ? 471 : 530, 240, 23, 9, 3);
            fill('#78899a', s < 0 ? 455 : 553, 145, 16, 9, 4);
        }
    }
};

export const drawInstrumentCluster = (ctx, pose, world, t) => {
    const {label, fill, line} = tools(ctx);
    const speed = Math.round(pose.speed * 3.6);
    const rpm = (pose.rpm / 1000).toFixed(1);
    const gearText = gear(pose);
    const grade = ctx.createLinearGradient(0, 0, 0, 352);
    grade.addColorStop(0, world.car ? '#040810' : '#06080b');
    grade.addColorStop(0.71, world.car ? '#101e31' : '#0a0c12');
    grade.addColorStop(1, '#060a12');
    fill(grade, 0, 0, 1024, 352);
    const distance = `${(Math.abs(pose.travel) / 1000).toFixed(1).replace('.', ',')} км`;

    if (world.car) {
        const off = clamp(pose.steer, -1, 1) * 37;

        for (const s of [-1, 1]) {
            const road = ctx.createLinearGradient(0, 90, 0, 310);
            road.addColorStop(0, '#1c3551');
            road.addColorStop(1, '#7b9abb');

            line(
                road,
                6,
                [512 + off + 41 * s, 108],
                [512 + off * 0.65 + 79 * s, 139],
                [512 + 161 * s, 263],
            );

            line(
                '#203854',
                9,
                [512 + off + 21 * s, 93],
                [512 + off * 0.65 + 56 * s, 117],
                [512 + 185 * s, 256],
            );

            line(
                '#476484',
                3,
                [512 + off + 62 * s, 113],
                [512 + 206 * s, 230],
                [512 + 342 * s, 234],
            );

            const bar = 512 + 218 * s;
            label(s < 0 ? speed : rpm, bar, 185, s < 0 ? 104 : 80, '#f3fcff', 650);
            label(s < 0 ? 'км/ч' : '×1000 об/мин', bar, 218, 23, '#b3cde4', 500);
            const val = clamp(s < 0 ? speed / MAX_SPEED_KMH : pose.rpm / 7000, 0, 1);

            for (let j = 0; j < 20; j++) {
                let barColor;

                if (j < val * 20) {
                    barColor = j >= 16 ? '#ff7857' : '#6fd5ff';
                } else {
                    barColor = '#203b52';
                }

                fill(barColor, bar - 104 + j * 10, 240, 6, 6 + j * 0.29);
            }
        }

        glyph(ctx, pose, world);
        label(gearText, 512, 88, 56, 'white', 700);
        label(temperature, 358, 77, 22, '#bccce0');
        label(clock(t), 674, 77, 23, '#bccce0');
        label(distance, 252, 297, 23, '#bdcada', 600);
        label('AWD', 774, 297, 23, pose.rearDrive > 0.05 ? '#9ee3ff' : '#bacbd6', 600);

        for (let i = 0; i < 6; i++) {
            fill(pose.rearDrive * 12 > i ? '#82d6ef' : '#24394d', 704 + i * 3, 290 - i * 2, 9, 6);
        }
    } else {
        // central status silhouette, green speed ring and separate trip computer
        const x = 267;
        const y = 168;
        const start = Math.PI * 0.751;
        const progress = clamp(speed / MAX_SPEED_KMH, 0, 1);

        for (const [col, amt, width] of [
            ['#343d49', 1, 5],
            ['#abbec9', 1, 2],
            ['#76edbd', progress, 8],
        ]) {
            ctx.beginPath();
            ctx.strokeStyle = col;
            ctx.lineWidth = width;
            ctx.arc(x, y, 123, start, start + amt * 1.516 * Math.PI);
            ctx.stroke();
        }

        for (let j = 0; j <= 32; j++) {
            const a = start + (Math.PI * 1.516 * j) / 32;
            const pt = r => [x + Math.cos(a) * r, y + Math.sin(a) * r];

            line(
                j / 32 < progress ? '#73d8a8' : '#7b8998',
                j % 4 ? 1.85 : 3,
                pt(117),
                pt(j % 4 ? 113 : 107),
            );
        }

        label(speed, x, y + 21, 97, '#f9fcff', 650);
        label('км/ч', x, y + 56, 25, '#b4bec9');
        label(clock(t), 253, 325, 24, '#cbd4e2');
        glyph(ctx, pose, world);
        label(gearText, 512, 73, 65, '#fbfff7', 700);
        label('UNI-S', 512, 307, 27, '#c7ced9', 600);
        label('ПОЕЗДКА', 745, 85, 23, '#a5bac6', 500);
        label(distance, 745, 133, 41, '#e7edf1', 600, 'center', 244);
        line('#474e58', 2, [627, 153], [864, 153]);
        label(rpm, 687, 218, 64, '#f7f9ff', 650);
        label('×1000', 799, 192, 21, '#c6cede');
        label('об/мин', 799, 219, 19, '#c6cede');

        for (let j = 0; j < 23; j++) {
            const active = pose.rpm > j * 302;

            let segmentColor;

            if (active) {
                segmentColor = j >= 20 ? '#ff694d' : '#bbdfed';
            } else {
                segmentColor = '#293446';
            }

            fill(segmentColor, 634 + j * 9.8, 236, 6, 11, 2);
        }

        label(temperature, 744, 311, 29, '#d1dce8');

        for (let i = 0; i < 9; i++) {
            const innerX = 73 + (i - 4) ** 2 * 0.719,
                innerY = 248 - i * 19;

            let gaugeColor;

            if (i === 0) {
                gaugeColor = '#e65337';
            } else {
                gaugeColor = i < 6 ? '#ebf3fc' : '#47505b';
            }

            fill(gaugeColor, innerX, innerY, 15, 12, 3);

            let boostColor;

            if (i > 7 && pose.boost > 0.93) {
                boostColor = '#ec7747';
            } else {
                boostColor = i < pose.boost * 9 ? '#e3eff3' : '#47505b';
            }

            fill(boostColor, 1009 - innerX, innerY, 15, 12, 3);
        }
    }

    telltales(ctx, world, pose);
};

export const drawNavigationDisplay = (ctx, map, pose, world, sound, time) => {
    const {label, fill, line} = tools(ctx);

    const dark = world.car ? '#080f19' : '#0a0b0f',
        glow = world.car ? '#68bbff' : '#ff765e';

    const grad = ctx.createLinearGradient(25, 6, 803, 426);
    grad.addColorStop(0, world.car ? '#0c1825' : '#16171c');
    grad.addColorStop(1, dark);
    fill(grad, 0, 0, 840, 426);
    fill('#090c10', 0, 0, 61, 426);

    for (const [i, s] of ['⌂', '▶', '♬', '✦', '☷'].entries()) {
        label(s, 32, 55 + i * 73, 29, i === 1 ? glow : '#dfe9f8');
    }

    const track = sound.enabled ? sound.title : 'Радио выкл.';

    const screen = (x, y, r) => {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, r, r, 15);
        ctx.clip();
        fill('#162834', x, y, r, r);
        ctx.drawImage(map, x - r * 0.158, y - r * 0.158, r * 1.316, r * 1.316);
        ctx.restore();
    };

    if (world.guide) {
        // follow the same turn and distance as the HUD even in the clean cabin view
        const {info, target, symbol, distance} = world.guide;
        const blue = world.car ? '#8fd4ff' : '#ffb478';
        const panel = ctx.createLinearGradient(360, 51, 360, 382);
        panel.addColorStop(0, world.car ? '#1a354c' : '#2b282d');
        panel.addColorStop(1, world.car ? '#0c1826' : '#17191e');
        screen(77, 51, 356);
        fill(panel, 442, 51, 379, 356, 11);
        label(world.street || world.place, 79, 34, 25, '#dbe6ee', 550, 'left', 539);
        label(`${clock(time)}     ${temperature}`, 810, 34, 22, '#ebf3f6', 550, 'right');
        const {hint} = world.guide;
        label(symbol, 522, hint ? 124 : 176, hint ? 91 : 112, blue, 700);
        label(info, 693, hint ? 120 : 155, 57, 'white', 650, 'center', 225);
        label(target, 632, hint ? 188 : 243, 37, 'white', 620, 'center', 349);

        if (hint) {
            createLaneDisplay(ctx, hint, blue);
        }

        line('#698696', 1.8, [466, 278], [794, 278]);
        const {summary} = world.guide;
        label(summary ? 'Пройдено' : 'До цели', 477, 322, 24, '#c7dce3', 500, 'left');
        const metres = summary ? Math.abs(pose.travel) : distance;

        label(
            metres > 999
                ? `${(metres / 1000).toFixed(1).replace('.', ',')} км`
                : `${Math.round(metres)} м`,
            477,
            372,
            38,
            blue,
            650,
            'left',
            171,
        );

        label(Math.round(pose.speed * 3.6), 719, 362, 59, '#eff8ff', 700, 'center', 109);
        label('км/ч', 788, 361, 19, '#c4cbd7');
        return;
    }

    if (world.car) {
        label('●  LTE     ▮▮▮▮', 117, 38, 17, '#afc9df');

        label(
            `Снаружи автомобиля   ${temperature}      ${clock(time)}`,
            798,
            38,
            19,
            '#e1e9fa',
            600,
            'right',
        );

        for (let i = 0; i < 3; i++) {
            const innerGrad = ctx.createLinearGradient(0, 62, 0, 350);
            innerGrad.addColorStop(0, '#182940');
            innerGrad.addColorStop(0.62, '#0e1b31');
            innerGrad.addColorStop(1, '#1e2f44');
            fill(innerGrad, 73 + i * 249, 65, 236, 266, 10);
        }

        label('Навигация', 191, 97, 20, '#dddfe4');
        screen(88, 109, 205);
        label('Музыка', 440, 97, 20, '#dbe7fd');
        const aura = ctx.createRadialGradient(440, 199, 0, 440, 199, 98);
        aura.addColorStop(0, '#a24827');
        aura.addColorStop(0.95, '#bc513400');
        fill(aura, 340, 99, 200, 193);

        for (let j = 0; j < 29; j++) {
            const height = sound.enabled
                ? 12 +
                  Math.abs(31 * Math.cos(time * 3.8 + j * 0.13) + 13 * Math.cos(j * 2.7 + time * 5))
                : 3;

            fill('#ff9166', 359 + j * 5.7, 195 - height * 0.5, 2.4, height);
        }

        label(track, 440, 276, 24, '#fafcfc', 600, 'center', 201);
        label('◀     ▮▮     ▶', 440, 310, 18, '#95c9de');
        label('Поездка', 691, 97, 20, '#dbe7fd');
        label(world.street || world.place, 691, 139, 23, 'white', 600, 'center', 205);
        label(Math.round(pose.speed * 3.6), 676, 230, 83, '#d7f0ff', 700, 'center', 151);
        label(gear(pose), 775, 222, 31, '#83cef9', 650);
        label('км/ч', 676, 265, 23, '#bed2e9');
        label(`${(Math.abs(pose.travel) / 1000).toFixed(1)} км`, 691, 309, 20, '#b8c5d0');
        fill('#020407', 61, 350, 779, 76);

        label(
            '−    22.0°    +       ✣      A/C       AUTO       ✣       −    22.0°    +',
            439,
            398,
            21,
            '#c7c9d6',
            650,
            'center',
            714,
        );
    } else {
        label(
            `Маршрут  /  ${world.street || world.place}`,
            91,
            39,
            23,
            '#e1e4e6',
            600,
            'left',
            487,
        );

        label(`▮▮▮    4G     ${temperature}`, 799, 39, 22, '#d8dcf0', 600, 'right');
        screen(82, 68, 301);
        fill('#202128', 396, 69, 250, 302, 16);
        fill('#291b1c', 659, 69, 158, 302, 16);
        label(track, 520, 118, 25, '#ffffff', 600, 'center', 225);

        for (let i = 0; i < 31; i++) {
            const height =
                5 +
                (sound.enabled
                    ? Math.abs(
                          26 * Math.sin(i * 24 + time * 5) + 14 * Math.sin(i * 0.68 - time * 8),
                      )
                    : 0);

            fill(glow, 424 + i * 6.4, 222 - height, 4, 2 * height, 1);
        }

        label('◀      ▮▮      ▶', 521, 328, 24);
        label(clock(time), 739, 143, 41, '#fcfcff', 700);
        label(Math.round(pose.speed * 3.6), 739, 243, 54, '#ffffff', 700);
        label(`км/ч   ·   ${gear(pose)}`, 739, 292, 22, '#fcd7c2');
        line('#fd3a37', 3, [425, 278], [615, 278]);
        line('#fafafa', 4, [381, 400], [514, 400]);
    }
};
