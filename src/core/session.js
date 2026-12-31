import * as T from 'three';

import {lensSweep, overFence, reverseSweep, CAMERA_TURN_DURATION} from '../engine/camera/chase.js';
import {
    waterVisibility,
    DISTANT_SCENERY,
    DRIVER_DETAIL,
    MIRROR_DETAIL,
    STREET_DETAIL,
    prepareShadows,
    prepareLandmarks,
    fitCanvas,
} from '../engine/camera/visibility.js';
import {createDrivingEffects} from '../engine/effects/driving.js';
import {createOptics} from '../engine/effects/optics.js';
import {vec, disposeGroup} from '../engine/geometry/primitives.js';
import {createCarReflections} from '../engine/materials/car-paint.js';
import {prepareCity} from '../maps/korolyov/index.js';
import {createVehicleState, updateVehiclePhysics} from '../physics/vehicle-dynamics.js';
import {formatDistance} from '../ui/distance.js';
import {createFreeFlight} from '../ui/flight/free-flight.js';
import {createMinimap} from '../ui/hud/minimap.js';
import {icon, $, $$, syncFullscreenButtons} from '../ui/interface.js';
import {createNavigation} from '../ui/map/navigation.js';
import {createCockpit} from '../vehicles/interior/cockpit.js';
import {createVehicleControls} from '../vehicles/interior/controls.js';

import {getGamepad, getButtonMask, readAxis} from './gamepad.js';
import {clamp, damp, angle, mix} from './planar.js';
import {buildWorld} from './world.js';

const FRAME_INTERVAL_MS = 1000 / 90;

const DRIVING_KEYS = new Set([
    'KeyW',
    'KeyS',
    'KeyA',
    'KeyD',
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'Space',
    'KeyF',
]);

const POSE_CHANNELS = [
    'x',
    'y',
    'z',
    'vx',
    'vy',
    'vz',
    'turn',
    'steer',
    'rack',
    'pitch',
    'bank',
    'roll',
    'squat',
    'heave',
    'heat',
    'slip',
    'travel',
    'turnTravel',
    'frontTravel',
    'rearTravel',
    'rearArc',
    'frontSlip',
    'rearSlip',
    'frontSpin',
    'rearSpin',
    'rearDrive',
    'slide',
    'speed',
    'forward',
    'rpm',
    'film',
    'ground',
    'shoulder',
];

// smooth only continuous channels, leaving controls and discrete events with their owner
const interpolatePose = (out, a, b, t) => {
    for (const key of POSE_CHANNELS) {
        out[key] = mix(a[key], b[key], t);
    }

    out.yaw = a.yaw + angle(b.yaw - a.yaw) * t;
    return out;
};

// report the slowest frame as well as the average rate, without reading the GPU
const createFrameMeter = node => {
    let start;
    let last;
    let count = 0;
    let peak = 0;

    const reset = () => {
        last = undefined;
        start = undefined;
        peak = 0;
        count = 0;
        node.hidden = true;
    };

    const sample = now => {
        if (last === undefined) {
            last = now;
            start = now;
            return;
        }

        peak = Math.max(peak, now - last);
        last = now;
        count++;

        if (now - start < 995) {
            return;
        }

        node.textContent = `${Math.round((1000 * count) / (now - start))} FPS  ·  до ${Math.round(peak)} мс`;
        node.classList.toggle('slow', peak > 35);
        node.hidden = false;
        peak = 0;
        count = 0;
        start = now;
    };

    return {sample, reset};
};

const createHud = () => {
    $('#play').insertAdjacentHTML(
        'beforeend',
        `
    <div id="overlay" class="inCity">
      <div id="objective">
        <small>Королёв</small>
        <div id="goal"></div>
        <div id="subgoal"></div>
      </div>
      <div class="top-tools">
        <button id="atlas" aria-label="Карта города" title="Карта · Tab">${icon('book')}<kbd>Tab</kbd></button>
        <button id="cam" aria-label="Сменить камеру" title="Камера · C">${icon('camera')}<kbd>C</kbd></button>
        <button id="takeoff" aria-label="Свободный полёт" title="Свободный полёт · G">${icon('flight')}<kbd>G</kbd></button>
        <button id="reset" aria-label="Вернуть машину" title="Вернуть машину · R">${icon('reset')}<kbd>R</kbd></button>
        <button data-icon="screen"></button>
        <button id="pause" aria-label="Пауза" title="Пауза · Esc">${icon('pause')}<kbd>Esc</kbd></button>
      </div>
      <div id="frameMeter" hidden></div>
      <div id="combo"></div>
      <div id="navigation" hidden></div>
      <div id="marker"></div>
      <canvas id="map" width="424" height="424"></canvas>
      <div id="speed">
        <div class="arrows"><i></i><i></i></div>
        <div class="revs"><i></i></div>
        <div id="gear"></div><b></b><small>км/ч</small>
        <div class="driver-info"><span id="trans">DCT 7</span><span id="revLabel"></span><span id="lightIcon">${icon('beam')}</span></div>
      </div>
      <div id="accessories">
        <button data-control="KeyZ" aria-label="Левый поворотник">${icon('arrow')}</button>
        <button data-control="KeyV" aria-label="Аварийка">${icon('hazard')}</button>
        <button data-control="KeyX" aria-label="Правый поворотник">${icon('arrow')}</button>
        <button data-key="KeyF" aria-label="Сигнал">${icon('horn')}</button>
      </div>
      <div class="hint"></div>
      <div id="touch">
        <aside>${[
            ['KeyA', 'prev'],
            ['KeyD', 'next'],
        ]
            .map(([key, id]) => `<button data-key="${key}">${icon(id)}</button>`)
            .join('')}</aside>
        <aside><button data-key="Space">Ручник</button><button data-key="KeyS">Тормоз</button><button data-key="KeyW">Газ</button></aside>
      </div>
    </div>`,
    );

    syncFullscreenButtons();
    const keys = new Set();
    const touch = new Map();

    for (const button of $$('[data-key]')) {
        button.addEventListener('pointerdown', event => {
            button.setPointerCapture(event.pointerId);
            touch.set(event.pointerId, button.dataset.key);
            button.classList.add('held');
        });

        button.addEventListener('lostpointercapture', event => {
            touch.delete(event.pointerId);
            button.classList.remove('held');
        });
    }

    return {
        keys,
        touch,
        goal: $('#goal'),
        sub: $('#subgoal'),
        gear: $('#gear'),
        speed: $('#speed b'),
        revs: $('.revs i'),
        revLabel: $('#revLabel'),
        meter: $('#speed'),
        combo: $('#combo'),
        marker: $('#marker'),
        hint: $('.hint'),
        overlay: $('#overlay'),
        map: $('#map').getContext('2d'),
    };
};

const setText = (node, value) => {
    if (node.textContent !== value) {
        node.textContent = value;
    }
};

export const startSession = async ({
    progress,
    config,
    images,
    renderer,
    carModel,
    sound,
    pause,
    atlas,
}) => {
    await prepareCity(progress);
    await progress(0.49, 'Город и освещение');
    const world = buildWorld(config, images);
    await progress(0.634, 'Автомобиль');
    const {scene} = world;
    const camera = new T.PerspectiveCamera(58, 1, 0.12, 2120);
    camera.layers.enable(DISTANT_SCENERY);
    camera.layers.enable(DRIVER_DETAIL);
    camera.layers.enable(STREET_DETAIL);
    camera.layers.enable(MIRROR_DETAIL);
    const water = waterVisibility(world, renderer, camera);
    const player = carModel.root;
    scene.add(player);
    const fx = createDrivingEffects(world, player);
    const lens = createOptics(world, renderer);
    const reflections = createCarReflections(world, carModel, renderer);
    const view = $('#play');
    const ui = createHud();
    const signals = createVehicleControls(world, sound, ui);
    const {keys, touch} = ui;
    const rateMeter = createFrameMeter($('#frameMeter'));
    let car = createVehicleState(world.spawn);
    let hitGrace = 0;

    let elapsed = 0;

    let hasStarted = false;

    let message = '',
        msgEnd = 0,
        worldTime = 0;

    const flash = (str, dur = 1.6) => {
        message = str;
        msgEnd = worldTime + dur;
    };

    const stage = createNavigation(world, flash);
    const updateMinimap = createMinimap(ui.map, world, stage);

    let clock = performance.now();
    let nextFrameMs = 0;

    let accumulator = 0;

    let raf;

    let paused = false;

    let dead = false;

    let opening = world.area === 0 && !world.startPoint ? 1 : 0;

    let revealAngle = 1.374;

    let parkedView = false;

    let portrait = false;

    let follow = car.yaw;

    let cameraType = 0;

    let orbit = 0;

    let glance = 0;

    let orbitDrag;

    let shake = 0;

    let cameraY = car.y;

    const canvas = renderer.domElement;

    const cabin = createCockpit(
        world,
        renderer,
        sound,
        ui.map.canvas,
        carModel.paint,
        carModel.body,
    );

    let priming = true;

    let reverseView = false;

    let swap = 0;

    let reverseAngle = 0;

    let room = 6.68;

    let roofDrop = 0;

    let flight;
    const insideView = () => !flight && cameraType === 1 && swap < 0.001 && !reverseView;
    world.damage.audio = (clip, listener) => sound.clatter(clip, listener, insideView());

    const chaseArm = lensSweep();

    let sightLine = 0;

    let clearance = 0;

    let fenceLift = 0;

    const place = (spawn, focus) => {
        fx.clear();
        world.cut = true;

        const {film} = car;
        car = spawn.rpm ? spawn : createVehicleState(spawn);

        const c = Math.cos(car.yaw),
            s = Math.sin(car.yaw);

        const height = (dx, dz) => world.height(car.x + dx, car.z + dz, car.ground);
        car.ground = height(0, 0);
        car.y = car.ground;
        car.pitch = Math.atan((height(s * 1.31, -c * 1.31) - height(-s * 1.31, c * 1.31)) / 2.62);

        car.bank = clamp(
            (height(c * 0.815, s * 0.815) - height(-c * 0.815, -s * 0.815)) / 1.63,
            -0.228,
            0.228,
        );

        car.film = film;
        follow = car.yaw;
        parkedView = Boolean(focus) && cameraType === 0;
        portrait = parkedView && focus.portrait;
        opening = parkedView ? 1 : 0;

        if (parkedView) {
            revealAngle = clamp(
                angle(Math.atan2(focus.x - car.x, car.z - focus.z) - car.yaw),
                -1.773,
                1.773,
            );
        }

        signals.reset();
        reverseAngle = 0;
        swap = 0;
        room = portrait ? 12.58 : 6.68;
        reverseView = false;
        cameraY = car.y;
        fenceLift = 0;
        sightLine = 0;
        clearance = 0;
        hitGrace = 0;
        roofDrop = 0;
        glance = 0;
        orbit = 0;
        shake = 0;
        world.visit(car, true);
    };

    const reset = () => {
        place(stage.respawn(car));
    };

    const input = {gas: 0, reverse: 0, hand: false, steer: 0};

    let padBits = getButtonMask(getGamepad());

    let lookStick = 0;

    let tiltStick = 0;

    const setCamera = type => {
        cameraType = type === 1 ? 1 : 0;
        world.cut = true;
        ui.overlay.classList.toggle('inside', insideView());
        cameraY = car.y;
        sightLine = 0;
        clearance = 0;
        glance = 0;
        orbit = 0;
        opening = 0;
        flash(cameraType ? 'Салон' : 'Погоня', 0.87);
    };

    const switchCamera = () => setCamera(1 - cameraType);

    let flightClock = 0;

    let source;

    const leaveFlight = () => {
        if (!flight) {
            return;
        }

        const {x, z} = flight.eye;
        flight.dispose();
        flight = null;
        world.parked = null;

        if (world.canopy) {
            world.canopy.visible = false;
        }

        view.classList.remove('flying');
        padBits = getButtonMask(getGamepad());
        world.cut = true;
        source = null;
        world.visit(car, (x - car.x) ** 2 + (z - car.z) ** 2 > 103 ** 2);
        sound.silence();

        if (!paused) {
            rateMeter.reset();
        }
    };

    const clearControls = () => {
        keys.clear();
        touch.clear();
        orbitDrag = null;

        for (const button of $$('[data-key].held')) {
            button.classList.remove('held');
        }
    };

    const enterFlight = () => {
        if (paused || flight || dead) {
            return;
        }

        clearControls();
        sound.silence();

        flight = createFreeFlight({
            w: world,
            car,
            view,
            canvas,
            camera,
            inside: insideView(),
            keys,
            leave: leaveFlight,
            pause,
        });

        world.parked = {
            ...car,
            vx: 0,
            vy: 0,
            vz: 0,
            speed: 0,
            forward: 0,
            brake: false,
        };

        carModel.move(world.parked, world, worldTime);
        flightClock = 0;
        sightLine = 0;
        fx.clear();
        view.classList.add('flying');
        world.cut = true;
    };

    const key = event => {
        if (paused || event.metaKey || event.ctrlKey || event.altKey) {
            return;
        }

        if (flight && event.code !== 'KeyM' && event.code !== 'KeyN') {
            return flight.key(event);
        }

        if (DRIVING_KEYS.has(event.code)) {
            event.preventDefault();
            keys.add(event.code);
        }

        if (event.repeat) {
            return;
        }

        if (event.code === 'Escape' || event.code === 'KeyP') {
            event.preventDefault();
            pause();
        }

        if (event.code === 'Tab') {
            event.preventDefault();
            atlas();
            return;
        }

        if (event.code === 'KeyR') {
            reset();
        }

        if (event.code === 'KeyC') {
            switchCamera();
        }

        if (event.code === 'KeyG') {
            enterFlight();
        }

        if (event.code === 'KeyZ') {
            signals.select(1, car, worldTime);
        }

        if (event.code === 'KeyX') {
            signals.select(2, car, worldTime);
        }

        if (event.code === 'KeyV') {
            signals.select(3, car, worldTime);
        }

        if (event.code === 'KeyH') {
            ui.overlay.classList.toggle('clean');
        }

        if (event.code === 'KeyN') {
            sound.next();
            flash(sound.title);
        }

        if (event.code === 'KeyM') {
            sound.toggle();
            flash(sound.enabled ? sound.title : 'Радио выключено');
        }
    };

    const down = (a, b) => {
        if (keys.has(a) || (b && keys.has(b))) {
            return true;
        }

        if (touch.size > 0) {
            for (const button of touch.values()) {
                if (button === a || button === b) {
                    return true;
                }
            }
        }

        return false;
    };

    const controls = () => {
        const pad = getGamepad();
        const press = i => pad?.buttons[i]?.value || 0;
        const current = getButtonMask(pad);

        if (pad) {
            for (const [i, code] of [
                [8, 'Tab'],
                [3, 'KeyC'],
                [10, 'KeyG'],
                [1, 'KeyR'],
                [9, 'Escape'],
                [14, 'KeyM'],
                [15, 'KeyN'],
            ]) {
                if (current & ~padBits & (1 << i)) {
                    key(new KeyboardEvent('keydown', {code}));
                }
            }
        }

        if (current & ~padBits & 48) {
            signals.select((current >> 4) & 3, car, worldTime);
        }

        padBits = current;
        lookStick = readAxis(pad, 2);
        tiltStick = readAxis(pad, 3);
        input.gas = Number(down('KeyW', 'ArrowUp')) || clamp((press(7) - 0.039) / 0.961, 0, 1);

        input.reverse =
            Number(down('KeyS', 'ArrowDown')) || clamp((press(6) - 0.039) / 0.961, 0, 1);

        input.steer =
            Number(down('KeyD', 'ArrowRight')) - Number(down('KeyA', 'ArrowLeft')) ||
            readAxis(pad, 0);

        input.horn = down('KeyF') || press(11) > 0.4;
        input.hand = down('Space') || press(0) > 0.4;

        if (input.gas || input.reverse) {
            hasStarted = true;
        }
    };

    if (world.startPoint?.view) {
        setCamera(world.startPoint.view);
    }

    if (world.startPoint) {
        place(world.spawn, world.startPoint.focus);
    }

    const release = event => keys.delete(event.code);

    const focus = () => {
        if (!paused) {
            pause();
        }
    };

    const handlePointerDown = event => {
        if (flight || paused) {
            return;
        }

        canvas.setPointerCapture(event.pointerId);

        orbitDrag = {
            x: event.clientX,
            y: event.clientY,
            angle: orbit + revealAngle * opening * opening * (3 - 2 * opening),
            dip: glance,
        };

        orbit = orbitDrag.angle;
        opening = 0;
    };

    const handlePointerMove = event => {
        if (!orbitDrag) {
            return;
        }

        orbit = orbitDrag.angle + (event.clientX - orbitDrag.x) * (insideView() ? 0.0045 : 0.008);

        if (insideView()) {
            glance = clamp(orbitDrag.dip + (event.clientY - orbitDrag.y) * 0.00285, -0.215, 0.605);
        }
    };

    for (const button of $$('[data-control]')) {
        button.addEventListener('click', () =>
            key(new KeyboardEvent('keydown', {code: button.dataset.control})),
        );
    }

    $('#takeoff').addEventListener('click', enterFlight);

    $('#cam').addEventListener('click', switchCamera);

    $('#pause').addEventListener('click', pause);

    $('#reset').addEventListener('click', () => reset());

    $('#atlas').addEventListener('click', atlas);

    const mini = $('#map');

    mini.addEventListener('click', atlas);

    mini.title = 'Карта города · Tab';

    ui.hint.textContent = 'WASD — ехать   ·   Tab — карта   ·   C — камера';

    const dt = 1 / 120;

    const simulate = () => {
        worldTime += dt;

        if (hasStarted) {
            elapsed += dt;
        }

        const previousGear = car.gear;
        const previousBeat = car.beat;
        world.damage.time = worldTime;
        world.trainStep(worldTime, car);
        world.flow.move(dt, car, worldTime);
        updateVehiclePhysics(car, input, world, dt);
        const strike = car.beat !== previousBeat;

        if (strike) {
            sound.wheelKnock(car, insideView());
        }

        world.damage.step(dt, car);

        if (world.outside(car)) {
            reset();
            return;
        }

        if (car.gear !== previousGear) {
            if (car.speed > 7) {
                sound.effect('shift', 0.41);
            } else if (Math.min(car.gear, previousGear) < 0) {
                sound.playSample(
                    'selector',
                    insideView() ? 0.22 : 0.119,
                    car.gear < 0 ? 0.94 : 1.021,
                );
            }
        }

        hitGrace -= dt;
        const hit = car.impact > 0.81 && hitGrace <= 0;

        if (hit) {
            hitGrace = 0.52;
            sound.crash(car);
        }

        if (car.landed > 2) {
            shake = world.motion ? 0.11 : 0;
            sound.effect('hit', 0.4);
        }

        stage.tick(car, dt);
    };

    const moveSun = pose => {
        const moveSunFocus = world.sun.target.position;

        moveSunFocus.set(
            Math.round(pose.x / 4) * 4,
            Math.round(pose.ground / 4) * 4,
            Math.round(pose.z / 4) * 4,
        );

        world.sun.position.copy(moveSunFocus).add(world.lightOffset);
    };

    const updateCamera = (delta, pose = car, at = worldTime) => {
        const side = pose.forward > 0 ? pose.slip * 0.44 : 0;
        follow += angle(pose.yaw + side - follow) * (1 - Math.exp(-delta * 7.7));

        if (!orbitDrag) {
            orbit = damp(
                orbit,
                lookStick * (cameraType === 1 ? 1.294 : 2.61),
                lookStick ? 8 : 4,
                delta,
            );

            glance = damp(
                glance,
                insideView() ? tiltStick * (tiltStick > 0 ? 0.605 : 0.215) : 0,
                tiltStick ? 8 : 6.4,
                delta,
            );
        }

        const wasInside = insideView();

        // only actual rearward motion changes sides, so braking never flips the camera
        if (!pose.air) {
            if (pose.forward < -0.38 && (input.reverse || pose.forward < -1.15)) {
                reverseView = true;
            }

            if (pose.forward > 0.38 || (input.gas && !input.reverse && pose.forward > -0.15)) {
                reverseView = false;
            }
        }

        swap = clamp(swap + ((reverseView ? 1 : -1) * delta) / CAMERA_TURN_DURATION, 0, 1);
        reverseAngle = reverseSweep(swap);
        const backing = reverseAngle / Math.PI;
        const inside = insideView();

        if (inside !== wasInside) {
            world.cut = true;
        }

        ui.overlay.classList.toggle('inside', inside);

        if (
            parkedView &&
            (pose.speed > 0.46 || input.gas || input.reverse || lookStick || orbitDrag)
        ) {
            parkedView = false;
        }

        if ((hasStarted && !parkedView) || lookStick || cameraType !== 0) {
            opening = Math.max(0, opening - delta * (portrait && world.motion ? 1.77 : 2.7));
        }

        const reveal = opening * opening * (3 - 2 * opening);
        // keep the sculpture above the bonnet while the driver is parked on the avenue
        const updateCameraLens = portrait ? reveal * clamp((camera.aspect - 0.72) * 1.81, 0, 1) : 0;

        const swing =
            (world.motion ? (0.063 - 0.038 * updateCameraLens) * Math.sin(at * 0.62) : 0) * reveal;

        const a =
            follow +
            orbit +
            reverseAngle +
            revealAngle * reveal +
            swing +
            (portrait === 'bench' ? 0.482 : 0.181) * updateCameraLens;

        const s = Math.sin(a);
        const c = Math.cos(a);
        const velocity = clamp(pose.speed / 48, 0, 1);

        let back =
            6.68 + 0.971 * reveal + 4.928 * updateCameraLens + velocity * 0.99 - backing * 0.37;

        let rise =
            3.126 -
            0.38 * reveal +
            0.076 * updateCameraLens +
            velocity * 0.514 +
            backing * 0.567 +
            Math.sin(reverseAngle) * 1.58;

        let postDistance = Infinity;

        if (inside) {
            room = 6.68;
            fenceLift = 0;
            clearance = 0;
        } else {
            const extended = back;
            const slow = clamp((11 - pose.speed) / 6, 0, 1);

            const reach = slow
                ? 2.216 * Math.abs(Math.cos(a - pose.yaw)) +
                  0.962 * Math.abs(Math.sin(a - pose.yaw))
                : 0;

            let fence = 0;
            chaseArm.aim(a, s, c, swap, reverseView, back);

            for (const b of world.nearby(pose.x, pose.z)) {
                if (b.fixture && world.damage.down(b, at)) {
                    continue;
                }

                if (b.moving) {
                    continue;
                }

                const dx = b.x - pose.x,
                    dz = b.z - pose.z;

                if (dx * dx + dz * dz > (back + b.r) ** 2) {
                    continue;
                }

                {
                    const layer = pose.ground - world.land(pose.x, pose.z) - (b.layer || 0);

                    if (layer > b.height + 4.4 || (b.below && layer > 3.64)) {
                        continue;
                    }
                }

                if (b.height < 2 || b.parked) {
                    if (
                        reach &&
                        b.height >= 1.182 &&
                        b.r > 1.073 &&
                        (!b.parked || !world.displaced.has(b))
                    ) {
                        fence = Math.max(fence, overFence(b, dx, dz, s, c, reach, back));
                    }

                    continue;
                }

                if (b.material === 'wood' && b.r < 0.82 && b.height >= 4) {
                    continue;
                }

                if (b.r < 2.1) {
                    // narrow street furniture can pass across the chase lens during a drift
                    const v = dz * c - dx * s;

                    if (
                        v > 1.28 &&
                        v < back + b.r &&
                        Math.abs(dx * c + dz * s) < b.r + 0.244 + 0.183 * (back - v)
                    ) {
                        postDistance = Math.min(postDistance, v - b.r);
                    }

                    continue;
                }

                back = chaseArm.limit(b, dx, dz, back);
            }

            room = Math.min(back, damp(room, back, 4.7, delta));
            rise += Math.max(0, 4.2 - rise) * clamp((extended - room) / 1.988, 0, 1);
            // at walking speed, pull up gently if the post is almost touching the car
            const close = clamp((3.86 - postDistance) * 1.46, 0, 1);
            const tucked = Math.max(0, room - Math.max(1.134, postDistance - 0.79));
            clearance = damp(clearance, tucked * close * slow, close > 0 ? 6.6 : 4, delta);
            back = Math.max(1.134, room - clearance);
            const extra = slow * Math.max(0, fence - rise) * clamp((back - 4.935) * 0.93, 0, 1);

            fenceLift = world.cut
                ? extra
                : damp(fenceLift, extra, fenceLift < extra ? 9 : 5, delta);

            rise += fenceLift;
        }

        const confined = clamp((5.96 - back) / 3.1, 0, 1);
        rise += confined * 3.23;
        const lift = clamp((pose.y - pose.ground) / 18, 0, 1);
        back += lift * 2.7;
        rise += lift * 1.94;
        cameraY = damp(cameraY, pose.y, 36, delta);
        shake = damp(shake, 0, 7, delta);

        const kick =
            world.motion && pose.hitAge < 0.76
                ? Math.min(0.365, pose.hitSpeed * 0.013) * Math.exp(-pose.hitAge * 6.4)
                : 0;

        const recoil = kick * Math.sin(pose.hitAge * 28);
        const hop = kick * Math.cos(pose.hitAge * 36) * 0.376 + shake * Math.cos(at * 36);

        camera.position.set(
            pose.x - s * back - recoil * pose.hitNx,
            cameraY + rise + hop,
            pose.z + c * back - recoil * pose.hitNz,
        );

        const look = (4.06 - backing * 0.32) * (1 - confined * 0.88);

        camera.position.y = Math.max(
            camera.position.y,
            world.height(camera.position.x, camera.position.z) + 1.08,
        );

        if (!inside && world.ceilingAt) {
            // follow the underside immediately, recover gradually during a reverse camera swing
            const drop = Math.max(0, camera.position.y - world.ceilingAt(camera.position));
            roofDrop = Math.max(drop, damp(roofDrop, drop, 10.719, delta));
            camera.position.y -= Math.min(roofDrop, Math.max(drop, rise - 2.614));
        } else {
            roofDrop = 0;
        }

        const slope =
            (Math.sin(pose.pitch) * 0.71 + (world.motion ? pose.squat * 0.119 : 0)) *
            Math.cos(reverseAngle);

        const shift = 0.089 * updateCameraLens * (look + back);

        camera.lookAt(
            pose.x + s * look - c * shift,
            pose.y +
                1.217 +
                0.657 * reveal +
                0.036 * updateCameraLens -
                confined * 1.22 -
                lift * 1.92 +
                slope * (look + back),
            pose.z - c * look - s * shift,
        );

        if (inside) {
            orbit = clamp(orbit, -1.294, 1.294);
            const lean = pose.turn * 0.029;
            const x = pose.x - 0.344 * Math.cos(pose.yaw) + 0.131 * Math.sin(pose.yaw);
            const z = pose.z - 0.344 * Math.sin(pose.yaw) - 0.131 * Math.cos(pose.yaw);
            const yaw = pose.yaw + orbit + pose.slip * 0.131 + lean;
            const response = world.motion ? 1 : 0.31;

            const y =
                pose.y +
                (world.car ? 1.665 : 1.567) +
                response * (pose.heave * 0.52 - pose.roll * 0.176) +
                hop * 0.28;

            camera.position.set(x - recoil * pose.hitNx * 0.27, y, z - recoil * pose.hitNz * 0.27);

            camera.lookAt(
                x + Math.sin(yaw) * 15,
                y + Math.sin(pose.pitch + pose.squat * response * 0.62) * 14 - 1.963,
                z - Math.cos(yaw) * 15,
            );

            camera.rotateX(-glance);
            camera.rotateZ((pose.bank || 0) * 0.62 + pose.roll * 0.43 * response);
        } else if (world.motion) {
            camera.rotateZ(-pose.roll * 0.217);
        }

        let fieldOfView;

        if (inside) {
            fieldOfView = camera.aspect < 1 ? 72 : 54;
        } else {
            fieldOfView = innerWidth < innerHeight ? 72 : 56 + backing * 3 + confined * 18;
        }

        const field = fieldOfView + velocity * (inside ? 2 : 6);

        const closeUp = updateCameraLens * clamp((back - 6.67) / 5.91, 0, 1);
        camera.fov = closeUp > 0.001 ? field - 26.04 * closeUp : damp(camera.fov, field, 6, delta);

        // keep the nearest tyre inside the lower frame as the boom folds in
        if (!inside && back < 6.34) {
            const diff = a - pose.yaw;
            const end = 2.216 * Math.abs(Math.cos(diff)) + 0.914 * Math.abs(Math.sin(diff));

            const margin =
                Math.atan2(camera.position.y - pose.y - 0.155, back - end) -
                (camera.fov * Math.PI) / 360 +
                0.094;

            const q = camera.quaternion;
            const pitch = Math.asin(clamp(2 * (q.y * q.z - q.x * q.w), -1, 1));

            if (margin > pitch) {
                camera.rotateX(-Math.min((6.34 - back) * 0.172, margin - pitch));
            }
        }

        camera.updateProjectionMatrix();
        camera.updateMatrixWorld();
        sightLine = 0;

        if (postDistance < back) {
            const e = camera.matrixWorld.elements;
            const pitch = Math.asin(clamp(e[9], -0.94, 0.94));
            const half = (camera.fov * Math.PI) / 360;
            const y = camera.position.y - pose.y;
            const ground = (y * Math.cos(half)) / Math.max(0.15, Math.sin(pitch + half));
            const diff = a - pose.yaw;
            const reach = 2.284 * Math.abs(Math.cos(diff)) + 0.994 * Math.abs(Math.sin(diff));
            const cp = Math.cos(pitch);
            const buffer = 0.056 + kick + Math.abs(pose.pitch) * 2.27;
            const hood = (back - reach) * cp + (y - 1.36) * e[9] - buffer;
            const pole = (back - postDistance + 0.115) * cp + y * e[9];
            sightLine = Math.max(0.12, Math.min(pole, hood, ground - 0.217));
        }

        moveSun(pose);
    };

    const markerPos = vec();

    const updateHUD = () => {
        const t = stage.target();
        const dist = t ? Math.hypot(t.x - car.x, t.z - car.z) : 0;

        ui.marker.hidden =
            !t ||
            dist < 14 ||
            (orbitDrag !== null && orbitDrag !== undefined) ||
            car.air ||
            dist > 300;

        if (!ui.marker.hidden) {
            const v = markerPos.set(t.x, t.road.alt(t.d) + 4.32, t.z);
            const direction = Math.atan2(t.x - car.x, car.z - t.z);
            const offset = angle(direction - follow - orbit - reverseAngle);
            v.project(camera);
            const outside = Math.abs(offset) > 1.25 || Math.abs(v.x) > 0.88;
            const x = outside ? Math.sign(offset) * 0.85 : clamp(v.x, -0.85, 0.85);
            ui.marker.style.left = `${50 + x * 50}%`;
            ui.marker.style.top = outside ? '46%' : `${clamp(50 - v.y * 50 - 5, 23, 61)}%`;

            setText(
                ui.marker,
                (outside && x < 0 ? '❮  ' : '') +
                    formatDistance(dist) +
                    (outside && x > 0 ? '  ❯' : ''),
            );

            ui.marker.classList.toggle('arrow', !outside);
        }

        setText(ui.speed, String(Math.round(car.speed * 3.6)));
        let gearLabel;

        if (car.gear === -1) {
            gearLabel = 'R';
        } else {
            gearLabel = car.speed < 0.2 ? 'N' : `D${car.gear}`;
        }

        setText(ui.gear, gearLabel);
        ui.revs.style.transform = `scaleX(${clamp(car.rpm / 7100, 0, 1)})`;
        ui.meter.classList.toggle('redline', car.rpm > 6360);
        ui.overlay.classList.toggle('moving', elapsed > 5.5);
        const rev = `${Math.round(car.rpm / 50) * 50} ОБ/МИН`;
        setText(ui.revLabel, rev);
        ui.hint.classList.toggle('gone', elapsed > 5.5);
        stage.hud(ui, car);
        const text = msgEnd > worldTime ? message : '';
        setText(ui.combo, text);
        ui.combo.style.opacity = text ? 1 : 0;

        if (insideView() || !ui.overlay.classList.contains('clean')) {
            updateMinimap(car, t, reverseAngle, worldTime);
        }
    };

    // run the physics at 120 Hz and interpolate only the displayed pose
    const previous = createVehicleState(world.spawn),
        visual = createVehicleState(world.spawn);

    let renderScale = 1;

    const resize = (moving = false) => {
        const width = view.clientWidth;
        const height = view.clientHeight;

        if (!width || !height) {
            return;
        }

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        // resizing a paused WebGL canvas would erase the still behind the menu
        if (moving || paused) {
            return;
        }

        if (fitCanvas(renderer, width, height, world.quality, renderScale)) {
            world.cut = true;
        }
    };

    const stop = () => {
        paused = true;
        flight?.stop();
        clearControls();
        cancelAnimationFrame(raf);
        sound.silence();
    };

    await progress(0.723, 'Свет и отражения');

    view.prepend(canvas);

    renderer.shadowMap.enabled = world.quality !== 0;

    renderer.shadowMap.type = T.PCFShadowMap;

    resize();

    scene.matrixWorldAutoUpdate = false;

    if (world.quality) {
        prepareShadows(scene, lens, camera);
    }

    lens.prepare(scene, camera);

    let removeSamples = prepareLandmarks(world, renderer);

    const render = (pose = car, at = worldTime) => {
        stage.showMark(pose, at);
        // the first frame is hidden, warm both camera paths even when resuming in the cockpit
        const inside = !priming && insideView();

        world.uniforms.chaseEye.value.set(
            camera.position.x,
            camera.position.y,
            camera.position.z,
            inside || flight ? 0 : 1,
        );

        scene.updateMatrixWorld();

        if (priming) {
            priming = false;
            cabin.render(pose, camera, at, 0, lens);
        }

        // a corner mirror needs the same street image from inside the cabin
        if (
            !flight &&
            (!inside ||
                world.roadMirrors?.some(m => (pose.x - m.x) ** 2 + (pose.z - m.z) ** 2 < 32 ** 2))
        ) {
            reflections?.update(pose, at);
        }

        carModel.body.visible = !inside;

        for (const node of carModel.wheels) {
            node.pivot.visible = !inside;
        }

        if (world.reflect && (!water || water.needed())) {
            world.reflect(renderer, camera);
        }

        world.moveSky(camera.position);

        if (!inside && sightLine) {
            camera.near = sightLine;
            camera.updateProjectionMatrix();
            lens.render(scene, camera, pose);
            camera.near = 0.12;
            camera.updateProjectionMatrix();
        } else {
            lens.render(scene, camera, pose);
        }

        removeSamples?.();
        removeSamples = null;

        if (inside) {
            cabin.render(pose, camera, at, orbit, lens, glance);
        }

        world.cut = false;
    };

    const fly = delta => {
        const eye = flight.tick(delta);

        if (!eye) {
            return;
        }

        // stream the environment around the lens and let traffic avoid the real parked car
        world.visit(eye);
        flightClock += delta;

        while (flightClock >= dt) {
            worldTime += dt;
            const t = worldTime;
            world.trainStep(t, eye);
            world.flow.move(dt, eye, t);
            world.damage.time = t;
            world.damage.step(dt, world.parked);
            flightClock -= dt;
        }

        const at = worldTime + flightClock;
        const height = eye.y - eye.ground;

        if (world.canopy) {
            world.canopy.visible = height > 5.6;
        }

        world.flow.display(eye, flightClock / dt, at);
        moveSun(eye);
        fx.observe(eye, delta, at);
        world.animate(at, eye);
        sound.observe(world, eye);
        render(eye, at);
    };

    const frame = now => {
        if (dead || paused) {
            return;
        }

        // keep the fractional deadline across refreshes, but never catch up after a stall
        if (now + 0.1 < nextFrameMs) {
            raf = requestAnimationFrame(frame);
            return;
        }

        if (now - nextFrameMs >= FRAME_INTERVAL_MS) {
            nextFrameMs = now;
        }

        nextFrameMs += FRAME_INTERVAL_MS;
        const delta = clamp((now - clock) / 1000, 0, 0.1);
        clock = now;

        if (!priming) {
            rateMeter.sample(now);
        }

        const scale = lens.adjust?.(delta) ?? 1;

        if (scale !== renderScale) {
            renderScale = scale;
            resize();
        }

        if (!flight) {
            controls();

            if (paused) {
                return;
            }
        }

        if (flight) {
            fly(delta);

            if (!paused && !dead) {
                raf = requestAnimationFrame(frame);
            }

            return;
        }

        accumulator += delta;

        while (accumulator >= dt) {
            if (accumulator < dt * 2) {
                source = car;
                Object.assign(previous, car);
            }

            simulate();
            accumulator -= dt;

            if (dead || paused) {
                return;
            }
        }

        world.visit(car);
        // a respawn or map transfer replaces the vehicle, so never blend across the jump
        const alpha = source === car ? accumulator / dt : 1;
        const at = worldTime - (1 - alpha) * dt;

        const pose =
            alpha === 1 ? car : interpolatePose(Object.assign(visual, car), previous, car, alpha);

        world.flow.display(pose, alpha, at);
        signals.update(car, at, insideView());
        sound.engine(car, input, world, insideView());
        carModel.move(pose, world, at);
        updateCamera(delta, pose, at);
        fx.update(pose, delta, camera, at);
        updateHUD();
        world.animate(at, pose);
        render(pose, at);
        raf = requestAnimationFrame(frame);
    };

    // a first glimpse of a landmark must not trigger image decoding or mipmap generation
    const uploaded = new WeakSet();

    const newMaps = group => {
        const maps = [];

        group.traverse(object => {
            const map = object.material?.map;

            if (!map || map.isRenderTargetTexture || uploaded.has(map)) {
                return;
            }

            uploaded.add(map);
            maps.push(map);
        });

        return maps;
    };

    const maps = newMaps(scene);
    let uploadedAt = performance.now();
    await progress(0.764, 'Материалы');

    for (const [i, map] of maps.entries()) {
        renderer.initTexture(map);

        if (performance.now() - uploadedAt < 43) {
            continue;
        }

        await progress(0.764 + (0.167 * (i + 1)) / maps.length, 'Материалы');
        uploadedAt = performance.now();
    }

    await progress(0.934, 'Выезд');
    cabin.prepare(lens);

    // three links hidden materials here but otherwise looks up their uniforms on first sight
    for (const program of renderer.info.programs) {
        program.getUniforms();
    }

    resize();
    const listeners = new AbortController();
    const {signal} = listeners;
    canvas.addEventListener('pointerdown', handlePointerDown, {signal});
    canvas.addEventListener('pointermove', handlePointerMove, {signal});
    canvas.addEventListener('lostpointercapture', () => (orbitDrag = null), {signal});
    globalThis.addEventListener('keydown', key, {signal});
    globalThis.addEventListener('keyup', release, {signal});
    globalThis.addEventListener('blur', focus, {signal});
    clock = performance.now();
    raf = requestAnimationFrame(frame);

    return {
        resize,
        leaveFlight,
        get flying() {
            return Boolean(flight);
        },
        openMap(dialog, close) {
            return stage.map(dialog, car, place, close);
        },
        get location() {
            return stage.location(car);
        },
        getCarSwitchPoint() {
            return stage.getCarSwitchPoint(car, cameraType);
        },
        pause: stop,
        resume() {
            if (dead || !paused) {
                return;
            }

            padBits = getButtonMask(getGamepad());
            paused = false;
            flight?.resume();
            resize();
            rateMeter.reset();
            nextFrameMs = 0;
            clock = performance.now();
            raf = requestAnimationFrame(frame);
        },
        destroy() {
            dead = true;
            stop();
            flight?.dispose();
            view.classList.remove('flying');
            listeners.abort();
            fx.dispose();
            water?.dispose();
            lens.dispose();
            reflections?.dispose();
            cabin.dispose();
            carModel.body.visible = true;

            for (const wheel of carModel.wheels) {
                wheel.pivot.visible = true;
            }

            scene.remove(player);
            player.rotation.set(0, 0, 0);
            player.position.set(0, 0, 0);
            carModel.move(createVehicleState({x: 0, z: 0}));
            world.cityShadow?.dispose();
            world.lawnMap?.dispose();
            world.wearAtlas?.dispose();

            world.terrainKit?.forEach(mat => {
                mat.map?.dispose();
                mat.dispose();
            });

            world.sun.shadow.dispose();
            world.target?.dispose();
            world.waveSlopes?.dispose();
            world.skyTexture.dispose();
            world.mountainTexture.dispose();
            world.release();
            disposeGroup(scene, new Set([world.lamp, world.env]));
            ui.overlay.remove();
            renderer.shadowMap.enabled = false;
        },
    };
};
