import {Vector3} from 'three';

import {getGamepad, getButtonMask, readAxis} from '../../core/gamepad.js';
import {clamp, damp, angle} from '../../core/planar.js';
import {getLocationName} from '../../maps/korolyov/data/address-index.js';
import {formatDistance} from '../distance.js';
import {icon, syncFullscreenButtons} from '../interface.js';

import './free-flight.css';

const vertical = Math.PI * 0.5 - 0.0001;
const directions = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'];

const movement = new Set([
    'KeyW',
    'KeyA',
    'KeyS',
    'KeyD',
    'KeyE',
    'KeyQ',
    'Space',
    'KeyZ',
    'ShiftLeft',
    'ShiftRight',
    'ArrowLeft',
    'ArrowUp',
    'ArrowDown',
    'ArrowRight',
]);

const label = (el, text) => {
    if (el.textContent !== text) {
        el.textContent = text;
    }
};

const panel = (car, leave, pause) => {
    const root = document.createElement('section');
    root.id = 'flight';
    root.setAttribute('aria-label', 'Свободный полёт');

    root.innerHTML = `
    <div class="flyBar">
      <div class="flyStatus">
        <b class="flyHeading"><span>С</span>${icon('bearing')}</b>
        <div><strong>Королёв</strong>
          <div class="flyStats"><span class="altitude"></span><span class="toCar"></span></div>
        </div>
      </div>
      <div class="flyActions">
        <button data-return>${icon('car')}<span>К машине</span><kbd>Esc</kbd></button>
        <button data-icon="screen"></button>
        <button data-hold title="Пауза · P" aria-label="Пауза">${icon('pause')}</button>
      </div>
    </div>
    <div class="flyKeys">
      <span><kbd>WASD</kbd> Полёт</span><span><kbd>Q</kbd><kbd>E</kbd> Вниз и вверх</span>
      <span><kbd>Shift</kbd> Быстрее</span><span><kbd>Мышь</kbd> Потянуть для обзора</span>
    </div>
    <div class="flyTouch">
      <button class="flyStick" aria-label="Движение"><i></i></button>
      <div class="flyLift">
        <button data-fast aria-pressed="false" aria-label="Ускорение">${icon('boost')}</button>
        <button data-lift="1" aria-label="Выше">${icon('down')}</button>
        <button data-lift="-1" aria-label="Ниже">${icon('down')}</button>
      </div>
    </div>`;

    const get = sel => root.querySelector(sel);
    get('[data-return]').addEventListener('click', leave);
    get('[data-hold]').addEventListener('click', pause);
    const heading = get('.flyHeading');
    const rose = heading.querySelector('svg');
    const name = get('strong');
    const compass = heading.querySelector('span');
    const altitude = get('.altitude');
    const distance = get('.toCar');
    const stick = get('.flyStick');
    const fast = get('[data-fast]');
    const touch = get('.flyTouch');
    const move = {side: 0, ahead: 0, up: 0, fast: false};

    fast.addEventListener('click', () => {
        move.fast = !move.fast;
        fast.setAttribute('aria-pressed', String(move.fast));
    });

    for (const b of root.querySelectorAll('[data-lift]')) {
        b.addEventListener('pointerdown', event => {
            event.preventDefault();
            b.setPointerCapture(event.pointerId);
            move.up = Number(b.dataset.lift);
        });

        b.addEventListener('lostpointercapture', () => {
            if (move.up === Number(b.dataset.lift)) {
                move.up = 0;
            }
        });
    }

    let finger, rect;

    const handleStickMove = event => {
        if (event.pointerId !== finger) {
            return;
        }

        const u = (event.clientX - rect.x - rect.width * 0.5) / (rect.width * 0.329);
        const v = (event.clientY - rect.y - rect.height * 0.5) / (rect.height * 0.329);
        const l = Math.max(1, Math.hypot(u, v));
        move.side = u / l;
        move.ahead = -v / l;
        stick.firstElementChild.style.transform = `translate(${move.side * 95}%,${-move.ahead * 95}%)`;
    };

    stick.addEventListener('pointerdown', event => {
        if (finger !== null && finger !== undefined) {
            return;
        }

        event.preventDefault();
        stick.setPointerCapture((finger = event.pointerId));
        rect = stick.getBoundingClientRect();
        handleStickMove(event);
    });

    stick.addEventListener('pointermove', handleStickMove);

    const stopStick = () => {
        finger = null;
        move.ahead = 0;
        move.side = 0;
        stick.firstElementChild.style.transform = '';
    };

    const stop = () => {
        stopStick();
        move.up = 0;
    };

    stick.addEventListener('lostpointercapture', event => {
        if (finger === event.pointerId) {
            stopStick();
        }
    });

    const hint = get('.flyKeys');

    const gamepad = () => {
        hint.innerHTML =
            '<span>LS · Полёт</span><span>RS · Обзор</span><span>LT / RT · Высота</span><span>X · Быстрее</span><span>B · К машине</span>';
    };

    let delay = 10;
    let cooldown = 0;
    let px = Infinity;
    let pz = Infinity;
    let used = false;

    const update = (eye, plan, dt, pad) => {
        if (!used && pad) {
            used = true;
            gamepad();
            delay = 9;
            hint.classList.remove('dim');
        }

        if (delay > 0 && (delay -= dt) <= 0) {
            hint.classList.add('dim');
        }

        cooldown -= dt;

        if (cooldown > 0 || root.classList.contains('clearSky')) {
            return;
        }

        cooldown = 0.103;
        const {x, z, ground, y, yaw} = eye;
        const updateHeading = (Math.round((yaw * 180) / Math.PI) + 360) % 360;
        label(compass, directions[Math.round(updateHeading / 45) % 8]);
        rose.style.transform = `rotate(${updateHeading}deg)`;
        label(altitude, `Высота ${formatDistance(y - ground)}`);
        label(distance, `До машины ${formatDistance(Math.hypot(car.x - x, car.z - z, car.y - y))}`);

        if ((x - px) ** 2 + (z - pz) ** 2 < 6 ** 2) {
            return;
        }

        px = x;
        pz = z;
        const point = plan.locate(x, z, ground);

        label(
            name,
            point && point.dist < 135 ? getLocationName(point, x, z) || 'Королёв' : 'Королёв',
        );
    };

    return {
        root,
        move,
        update,
        stop,
        toggle() {
            root.classList.toggle('clearSky');
            delay = 8;
            hint.classList.remove('dim');
        },
        touch() {
            touch.classList.add('visible');
            hint.hidden = true;
        },
    };
};

// keep the observer separate from both the physics body and the navigation cursor
export const createFreeFlight = ({
    w: world,
    car,
    view,
    canvas,
    camera,
    inside,
    keys,
    leave,
    pause,
}) => {
    const ui = panel(car, leave, pause);
    view.append(ui.root);
    syncFullscreenButtons();

    const eye = {
        x: car.x,
        y: car.y,
        z: car.z,
        ground: car.ground,
        yaw: car.yaw,
        vx: 0,
        vy: 0,
        vz: 0,
        speed: 0,
        pitch: 0,
    };

    const direction = camera.getWorldDirection(new Vector3());

    const start = {
        x: camera.position.x,
        y: camera.position.y,
        z: camera.position.z,
        yaw: Math.atan2(direction.x, -direction.z),
        pitch: Math.asin(clamp(direction.y, -1, 1)),
    };

    if (inside) {
        start.x -= Math.sin(start.yaw) * 4.7;
        start.z += Math.cos(start.yaw) * 4.7;
        start.y += 1.47;
        start.pitch = -0.205;
    }

    const original = camera.fov;
    const baseFov = () => (camera.aspect < 1 ? 72 : 61);
    let field = baseFov();
    let lastPad = getButtonMask(getGamepad());
    let drag;
    let yaw = 0;
    let pitch = 0;

    const stop = () => {
        drag = null;
        ui.stop();
        eye.vz = 0;
        eye.vy = 0;
        eye.vx = 0;
        keys.clear();
    };

    const home = () => {
        stop();
        Object.assign(eye, start);
        ({yaw, pitch} = eye);
        camera.fov = baseFov();
        field = camera.fov;
        world.cut = true;
    };

    home();
    const abort = new AbortController();

    const bind = (type, fn) =>
        canvas.addEventListener(type, fn, {signal: abort.signal, passive: false});

    bind('pointerdown', event => {
        if (drag || event.button > 0) {
            return;
        }

        if (event.pointerType === 'touch') {
            ui.touch();
        }

        canvas.setPointerCapture(event.pointerId);
        drag = {id: event.pointerId, x: event.clientX, y: event.clientY, yaw, pitch};
    });

    bind('pointermove', event => {
        if (drag?.id !== event.pointerId) {
            return;
        }

        const ratio = (camera.fov * 0.024) / Math.max(252, canvas.clientHeight);
        yaw = drag.yaw + (event.clientX - drag.x) * ratio;
        pitch = clamp(drag.pitch - (event.clientY - drag.y) * ratio, -vertical, vertical);
    });

    bind('lostpointercapture', event => {
        if (event.pointerId === drag?.id) {
            drag = null;
        }
    });

    bind('wheel', event => {
        if (event.metaKey || event.ctrlKey) {
            return;
        }

        event.preventDefault();

        field = clamp(
            field *
                Math.exp(clamp(event.deltaY * (event.deltaMode ? 0.043 : 0.00143), -0.67, 0.67)),
            18,
            89,
        );
    });

    bind('dblclick', () => {
        field = baseFov();
    });

    const key = event => {
        if (movement.has(event.code)) {
            event.preventDefault();
            keys.add(event.code);
            return;
        }

        if (event.repeat) {
            return;
        }

        if (event.code === 'Escape') {
            event.preventDefault();
            leave();
        }

        if (event.code === 'KeyP') {
            event.preventDefault();
            pause();
        }

        if (event.code === 'KeyR') {
            home();
        }

        if (event.code === 'KeyH') {
            ui.toggle();
        }
    };

    const down = k => (keys.has(k) ? 1 : 0);

    const tick = dt => {
        const gamepad = getGamepad(),
            held = getButtonMask(gamepad),
            tap = held & ~lastPad;

        lastPad = held;

        if (tap & 2) {
            leave();
            return;
        }

        if (tap & 512) {
            pause();
            return;
        }

        if (tap & 8) {
            home();
        }

        const {move} = ui;

        const stickX = readAxis(gamepad, 2),
            stickY = readAxis(gamepad, 3);

        const dx = down('ArrowRight') - down('ArrowLeft') + stickX;
        const dy = down('ArrowUp') - down('ArrowDown') - stickY;
        const turn = camera.fov * 0.0297 * dt;
        yaw += dx * turn;
        pitch = clamp(pitch + dy * turn, -vertical, vertical);
        eye.yaw = angle(eye.yaw + angle(yaw - eye.yaw) * (1 - Math.exp(-31 * dt)));
        eye.pitch = damp(eye.pitch, pitch, 31, dt);
        const ahead = down('KeyW') - down('KeyS') + move.ahead - readAxis(gamepad, 1);
        const side = down('KeyD') - down('KeyA') + move.side + readAxis(gamepad, 0);

        const up =
            Math.max(down('KeyE'), down('Space')) -
            down('KeyQ') +
            move.up +
            (gamepad?.buttons[7]?.value || 0) -
            (gamepad?.buttons[6]?.value || 0);

        const fast = down('ShiftLeft') || down('ShiftRight') || move.fast || held & 4;
        const slow = down('KeyZ') || held & 1;

        let velocityScale;

        if (slow) {
            velocityScale = 2.16;
        } else {
            velocityScale = fast ? 106 : 13.6;
        }

        const velocity = velocityScale / Math.max(1, Math.hypot(ahead, side, up));

        const s = Math.sin(eye.yaw);
        const c = Math.cos(eye.yaw);
        const easing = fast ? 6.28 : 15.72;
        eye.vx = damp(eye.vx, (ahead * s + side * c) * velocity, easing, dt);
        eye.vz = damp(eye.vz, (side * s - ahead * c) * velocity, easing, dt);
        eye.vy = damp(eye.vy, up * velocity * 0.814, easing, dt);

        // slide along the survey border without using vehicle collision, including over water
        const x = eye.x + eye.vx * dt,
            z = eye.z + eye.vz * dt;

        if (!world.offMap(x, eye.z)) {
            eye.x = x;
        }

        if (!world.offMap(eye.x, z)) {
            eye.z = z;
        }

        eye.ground = world.land(eye.x, eye.z);
        eye.y = clamp(eye.y + eye.vy * dt, eye.ground + 0.48, eye.ground + 448);
        camera.position.set(eye.x, eye.y, eye.z);
        camera.rotation.set(eye.pitch, -eye.yaw, 0, 'YXZ');
        camera.fov = damp(camera.fov, field, 16, dt);
        camera.updateProjectionMatrix();
        camera.updateMatrixWorld();
        ui.update(eye, world.capital.plan, dt, held || stickX || stickY);
        return eye;
    };

    return {
        tick,
        key,
        stop,
        eye,
        resume() {
            lastPad = getButtonMask(getGamepad());
        },
        dispose() {
            stop();
            abort.abort();
            ui.root.remove();
            camera.fov = original;
            camera.updateProjectionMatrix();
        },
    };
};
