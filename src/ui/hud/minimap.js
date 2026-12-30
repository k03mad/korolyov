import {TAU, clamp} from '../../core/planar.js';

export const mapPalette = {spot: '#63e7cf', pin: '#ffbd56'};
const routeInk = '#ffc451';

const stroke = (ctx, points, color, width) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();

    for (const p of points) {
        ctx.lineTo(p.x, p.z);
    }

    ctx.stroke();
};

const oval = (ctx, x, z, r, c) => {
    ctx.beginPath();
    ctx.arc(x, z, r, 0, TAU);
    ctx.fillStyle = c;
    ctx.fill();
};

export const drawMapArrow = (ctx, x, z, a, scale) => {
    ctx.save();
    ctx.translate(x, z);
    ctx.rotate(a);
    ctx.scale(scale, scale);
    ctx.beginPath();
    ctx.moveTo(0, -1.16);
    ctx.lineTo(0.9, 0.91);
    ctx.lineTo(0, 0.58);
    ctx.lineTo(-0.9, 0.91);
    ctx.closePath();
    ctx.lineWidth = 0.165;
    ctx.strokeStyle = '#0b1626';
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.restore();
};

export const drawMapLine = (ctx, points, k, ink = routeInk) => {
    if (!points?.length) {
        return;
    }

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    stroke(ctx, points, '#43200fc9', k * 1.72);
    stroke(ctx, points, ink, k);
};

const drawMinimap = (ctx, world, car, goal, route, rotation) => {
    const k = clamp(1.088 - car.speed * 0.01, 0.492, 1.08);
    ctx.clearRect(0, 0, 424, 424);
    ctx.save();
    ctx.translate(212, 212);
    ctx.beginPath();
    ctx.arc(0, 0, 208, 0, TAU);
    ctx.fillStyle = 'rgba(6,14,24,.82)';
    ctx.fill();
    ctx.strokeStyle = '#ffffff91';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.clip();
    const north = -car.yaw - rotation;
    ctx.rotate(north);
    ctx.save();
    ctx.scale(k, k);
    ctx.translate(-car.x, -car.z);
    ctx.lineJoin = 'round';
    world.baseMap.draw(ctx);
    drawMapLine(ctx, route?.points, 8.52 / k);

    for (const obj of world.capital.spots) {
        if (Math.hypot(car.x - obj.x, car.z - obj.z) * k > 209) {
            continue;
        }

        oval(ctx, obj.x, obj.z, 10.9 / k, '#0d162a');
        oval(ctx, obj.x, obj.z, 7.53 / k, mapPalette[obj.kind]);
    }

    if (goal) {
        const dx = goal.x - car.x,
            dz = goal.z - car.z;

        const ratio = Math.min(1, 182 / k / Math.max(1, Math.hypot(dx, dz)));

        const x = car.x + dx * ratio,
            z = car.z + dz * ratio;

        oval(ctx, x, z, 15.2 / k, '#fff');
        oval(ctx, x, z, 11.8 / k, routeInk);
    }

    ctx.restore();

    for (let n = 0; n < 36; n++) {
        ctx.rotate(TAU / 36);
        ctx.fillStyle = n % 9 === 8 ? '#dce4ecb8' : '#ffffff65';
        ctx.fillRect(-1.32, -207, 2.64, n % 9 === 8 ? 11 : 5);
    }

    ctx.restore();

    const nx = 212 + 183 * Math.sin(north),
        nz = 212 - 183 * Math.cos(north);

    oval(ctx, nx, nz, 19, '#192235e8');
    ctx.font = 'bold 22px Arial';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f8fcff';
    ctx.fillText('С', nx, nz + 8);
    drawMapArrow(ctx, 212, 212, -rotation, 22);
};

// the HUD and dashboard share this canvas, including while the car is stopped
export const createMinimap = (ctx, world, stage) => {
    let last = -Infinity;
    let goal, rotation, route, speed, x, yaw, z;

    return (car, target, angle, time) => {
        if (!world.cut && goal === target) {
            if (time - last < 1 / 30 - 0.001) {
                return;
            }

            if (
                route === stage.route &&
                rotation === angle &&
                Math.abs(car.x - x) < 0.1 &&
                Math.abs(car.z - z) < 0.1 &&
                Math.abs(car.yaw - yaw) < 0.0005 &&
                Math.abs(car.speed - speed) < 0.05
            ) {
                return;
            }
        }

        last = time;
        goal = target;
        ({route} = stage);
        rotation = angle;
        ({x, z, yaw, speed} = car);
        drawMinimap(ctx, world, car, goal, route, rotation);
    };
};
