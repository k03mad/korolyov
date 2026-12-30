import * as T from 'three';

import './ui/base.css';
import './ui/garage/garage.css';
import './ui/garage/car-switcher.css';
import './ui/map/atlas.css';
import './ui/settings/menus.css';
import lightRig from '../assets/textures/environment/softboxes.webp';
import upholstery from '../assets/textures/vehicles/upholstery.webp';

import {AudioMixer} from './audio/mixer.js';
import {setupMenuController} from './core/gamepad.js';
import {startSession} from './core/session.js';
import {loadTextures} from './core/textures.js';
import {fitCanvas} from './engine/camera/visibility.js';
import {createGlowTexture, mesh} from './engine/geometry/primitives.js';
import {preloadCity, loadCityMap} from './maps/korolyov/index.js';
import {showLoadingScreen, renderCarSwitcher, showCarPreviews} from './ui/garage/car-switcher.js';
import {isSoftwareRenderer, showGraphicsWarning} from './ui/garage/graphics-warning.js';
import {createGarageMenu} from './ui/garage/menu.js';
import {loadPreferences, savePreferences} from './ui/garage/preferences.js';
import {createShowroom} from './ui/garage/showroom.js';
import {$, $$, icon, neighbourhoods, notify, syncFullscreenButtons} from './ui/interface.js';
import {createAtlasPanel} from './ui/map/atlas.js';
import {
    renderAboutMenu,
    renderHelpMenu,
    renderSettingsMenu,
    renderPauseMenu,
    getTripImage,
    updateAudioControls,
} from './ui/settings/menus.js';
import {loadFabrics} from './vehicles/interior/fabrics.js';
import {createCar, carPaints} from './vehicles/player-car.js';

const preferences = loadPreferences();

let activeConfig = null,
    closeMap = null;

const saveGaragePreferences = () => savePreferences(preferences);

const modal = $('#modal');

const createRenderer = () => {
    try {
        return new T.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
        });
    } catch (err) {
        modal.innerHTML =
            '<h2>Для игры нужен WebGL 2</h2><p>Проверьте аппаратное ускорение в браузере или откройте файл в Chrome на компьютере с поддержкой WebGL 2.</p><button class="primary">Повторить запуск</button>';

        modal.querySelector('button').addEventListener('click', () => location.reload());
        modal.addEventListener('cancel', event => event.preventDefault());
        modal.showModal();
        throw err;
    }
};

const renderer = createRenderer();

const startGame = () => {
    const canvas = renderer.domElement,
        holder = $('#showroom');

    canvas.style.height = '100%';
    canvas.style.width = '100%';
    holder.append(canvas);
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(19, 1, 0.05, 110);
    const lamp = createGlowTexture();
    const studioFill = new T.HemisphereLight(0xec_f3_ff, 0x62_66_77, 0.97);
    scene.add(studioFill);
    let keyLight;

    for (const [color, power, x, y, z] of [
        [0xe3_ef_ff, 2.16, -5, 7, -4],
        [0xff_cc_9a, 2.24, 4, 3, 6],
        [0xf0_f6_ff, 1.29, 5, 7, -7],
        [0xca_de_ff, 0.77, -6, 3, 2],
    ]) {
        const light = new T.DirectionalLight(color, power);
        light.position.set(x, y, z);
        scene.add(light);
        keyLight ??= light;
    }

    const garage = {
        requestRender() {
            garage.showroom.refresh();
        },
    };

    const softboxes = new T.TextureLoader().load(lightRig, texture => {
        texture.wrapS = T.RepeatWrapping;
        texture.mapping = T.EquirectangularReflectionMapping;
        texture.colorSpace = T.SRGBColorSpace;
        garage.requestRender();
    });

    loadFabrics(upholstery, garage.requestRender);

    const cars = [0, 1].map(n => createCar(n, lamp));

    // the floor and key light stay in world space while each car turns
    keyLight.castShadow = true;

    Object.assign(keyLight.shadow.camera, {
        left: -4.3,
        right: 4.3,
        top: 4.3,
        bottom: -4.3,
        near: 0.1,
        far: 23,
    });

    keyLight.shadow.camera.updateProjectionMatrix();

    keyLight.shadow.bias = -0.0002;

    keyLight.shadow.normalBias = 0.007;

    const floor = mesh(
        scene,
        new T.PlaneGeometry(12, 12),
        new T.ShadowMaterial({
            opacity: 0.49,
            color: 0x03_06_15,
            transparent: true,
            depthWrite: false,
        }),
    );

    floor.rotation.x = -Math.PI * 0.5;

    floor.receiveShadow = true;

    floor.renderOrder = 2;

    const groundShadows = new T.Group();

    for (const x of [-0.795, 0.795]) {
        for (const z of [-1.34, 1.34]) {
            const shade = mesh(
                groundShadows,
                new T.PlaneGeometry(1.024, 1.158),
                new T.MeshBasicMaterial({
                    map: lamp,
                    color: 0,
                    depthWrite: false,
                    transparent: true,
                    opacity: 0.995,
                }),
                x,
                0.004,
                z,
            );

            shade.rotation.x = -Math.PI * 0.5;
            shade.renderOrder = 3;
        }
    }

    for (const [size, depth, alpha] of [
        [4.39, 7.88, 0.689],
        [3.32, 6.14, 0.988],
        [2.468, 5.77, 0.926],
    ]) {
        const shade = mesh(
            groundShadows,
            new T.PlaneGeometry(size, depth),
            new T.MeshBasicMaterial({
                map: lamp,
                color: 0x01_02_05,
                depthWrite: false,
                transparent: true,
                opacity: alpha,
            }),
            0,
            0.003,
            0,
        );

        shade.rotation.x = -Math.PI * 0.5;
        shade.renderOrder = 1;
    }

    let game = null;
    let pendingMap = 0;
    let requestId = 0;
    let activePanel = '';
    let isLoading = false;
    let roadside;
    let helpSource = '';
    let helpPage = matchMedia('(pointer:coarse)').matches ? 2 : 0;
    const sound = new AudioMixer(preferences);

    const labels = {
        about: 'О проекте',
        pit: 'Выбор машины',
        settings: 'Звук и графика',
        help: 'Управление',
        pause: 'Пауза',
    };

    const handleResize = () => {
        if (game) {
            return game.resize();
        }

        if (!$('#play').hidden) {
            return;
        }

        // the garage renders on demand, so a smaller map keeps a cast shadow even on low
        const scale = preferences.quality === 0 ? 0.5 : 1;
        keyLight.shadow.mapSize.setScalar(1024 * scale);
        keyLight.shadow.radius = 5.1 * scale;
        fitCanvas(renderer, holder.clientWidth, holder.clientHeight, preferences.quality);
        garage.requestRender();
    };

    const cancelMapLoad = () => {
        pendingMap = 0;
        $('#start').disabled = false;
        $('#start').removeAttribute('aria-busy');
    };

    const syncGarage = () => {
        preloadCity(() => !isLoading && !game);
        $('#garage').dataset.car = preferences.car;

        if (pendingMap) {
            cancelMapLoad();
        }

        garage.refreshMenu();
        scene.environment = softboxes;
        scene.environmentIntensity = 1.381;
        scene.environmentRotation.y = -1.35;
        studioFill.intensity = 0.936;
        floor.material.opacity = 0.624;

        for (const [i, vehicle] of cars.entries()) {
            garage.showroom.park(i, vehicle.root);
            vehicle.finish.showroom(softboxes, scene.environmentRotation.y);
            vehicle.lights({studio: true});
            const [, color, metalness, roughness] = carPaints[i][preferences.colors[i]];
            vehicle.paint.color.set(color);

            if (vehicle.rimInsert) {
                vehicle.rimInsert.color.set(preferences.colors[i] === 2 ? 0xe6_3c_1a : 0x12_14_18);
            }

            vehicle.paint.metalness = metalness;
            vehicle.paint.roughness = roughness;
        }

        saveGaragePreferences();
        garage.requestRender();
    };

    const leaveMap = () => {
        closeMap?.();
        closeMap = null;
        modal.className = '';
        modal.close();
        activePanel = '';

        if (game) {
            game.resume();
        } else {
            $('#start').focus({preventScroll: true});
        }
    };

    const syncAudioControls = () => {
        sound.sync();
        updateAudioControls(sound);
        saveGaragePreferences();
    };

    const openAtlas = () => {
        if (!game || activePanel === 'atlas') {
            return;
        }

        game.pause();
        activePanel = 'atlas';
        modal.className = 'atlas';

        if (!modal.open) {
            modal.showModal();
        }

        closeMap = game.openMap(modal, leaveMap);
    };

    const openPanel = type => {
        if (type === 'help' && activePanel !== 'help') {
            helpSource = activePanel;
        }

        activePanel = type;
        let body = '';
        modal.className = type;

        if (type === 'settings') {
            body = renderSettingsMenu(preferences, activeConfig?.quality);
        }

        if (type === 'about') {
            body = renderAboutMenu();
        }

        if (type === 'help') {
            body = renderHelpMenu(helpPage);
        }

        if (type === 'pause') {
            body = renderPauseMenu(
                activeConfig,
                game.location,
                Boolean(game.getCarSwitchPoint()),
                game.flying,
            );
        }

        if (type === 'pit') {
            body = renderCarSwitcher(roadside);
        }

        modal.innerHTML = `<div class="heading"><h2 id="panelTitle">${labels[type]}</h2><button class="tool" data-action="close" aria-label="Закрыть">${icon('close')}</button></div>${body}`;
        modal.setAttribute('aria-labelledby', 'panelTitle');

        if (type === 'pause') {
            getTripImage(activeConfig);
        }

        if (type === 'settings') {
            updateAudioControls(sound);
        }

        if (type === 'pit') {
            const sub = document.createElement('small');
            sub.textContent = `${game.location.street} · Останетесь здесь`;
            $('dialog .heading').prepend(sub);
            showCarPreviews(modal, roadside);
        }

        if (!modal.open) {
            modal.showModal();
        }

        modal.scrollTop = 0;
    };

    const pauseGame = () => {
        if (!game || modal.open) {
            return;
        }

        game.pause();
        openPanel('pause');
    };

    const returnToGarage = () => {
        cancelMapLoad();
        closeMap?.();
        closeMap = null;
        $('#garage').scrollTop = 0;
        modal.close();
        activePanel = '';
        game?.destroy();
        game = null;
        activeConfig = null;
        $('#play').hidden = true;
        $('#garage').hidden = false;
        holder.append(canvas);

        syncGarage();
        handleResize();
        syncAudioControls();
    };

    const startDrive = async (point, area) => {
        if (isLoading || game) {
            return;
        }

        isLoading = true;
        const button = $('#start');
        button.disabled = true;

        const config = {
            ...preferences,
            motion: !matchMedia('(prefers-reduced-motion: reduce)').matches,
            area,
            place: neighbourhoods[area],
            lamp,
        };

        if (point) {
            config.startPoint = point;
            config.place = point.place;
        }

        const reveal = showLoadingScreen(config);
        $('#garage').inert = true;
        button.setAttribute('aria-busy', 'true');
        sound.unlock();
        syncAudioControls();

        try {
            const images = await loadTextures(config, reveal.progress);

            await new Promise(resolve =>
                requestAnimationFrame(() => requestAnimationFrame(resolve)),
            );

            $('#garage').hidden = true;
            $('#play').hidden = false;
            activeConfig = config;

            game = await startSession({
                progress: reveal.progress,
                config,
                images,
                renderer,
                carModel: cars[preferences.car],
                sound,
                pause: pauseGame,
                atlas: openAtlas,
            });

            sound.playSample('ignition', 0.568, preferences.car ? 0.94 : 1.04);
        } catch (err) {
            console.error(err);
            returnToGarage();
            notify('Не удалось начать поездку.');
        } finally {
            $('#garage').inert = false;
            requestAnimationFrame(() => requestAnimationFrame(reveal));
            isLoading = false;
            button.disabled = false;
            button.removeAttribute('aria-busy');
        }
    };

    const selectStart = async () => {
        if (isLoading || game || modal.open || pendingMap) {
            return;
        }

        const ticket = ++requestId;
        pendingMap = ticket;
        const active = () => ticket === pendingMap && !game && !isLoading;
        const button = $('#start');
        button.disabled = true;
        button.setAttribute('aria-busy', 'true');

        try {
            const map = await loadCityMap(active);

            if (!map || !active() || modal.open) {
                return;
            }

            const {starts, first} = map.capital;
            const car = {...first, yaw: first.a};
            activePanel = 'atlas';
            modal.className = 'atlas startingMap';
            modal.replaceChildren();
            modal.showModal();

            closeMap = createAtlasPanel(
                modal,
                map,
                car,
                {
                    launch(pin, spawn, turned) {
                        let nearest = 0;
                        let best = Infinity;

                        for (const [i, p] of starts.entries()) {
                            const gap = (p.x - spawn.x) ** 2 + (p.z - spawn.z) ** 2;

                            if (gap < best) {
                                nearest = i;
                                best = gap;
                            }
                        }

                        leaveMap();

                        startDrive(
                            {spawn, place: pin.name, focus: turned ? null : pin.focus},
                            nearest,
                        );
                    },
                },
                leaveMap,
            );
        } catch (err) {
            if (!active()) {
                return;
            }

            if (activePanel === 'atlas') {
                leaveMap();
            }

            console.error(err);
            notify('Не удалось открыть карту.');
        } finally {
            if (pendingMap === ticket) {
                cancelMapLoad();
            }
        }
    };

    garage.refreshMenu = createGarageMenu(preferences, syncGarage, selectStart);

    const switchCar = n => {
        if (isLoading || game) {
            return;
        }

        preferences.car = typeof n === 'number' ? n : 1 - preferences.car;
        syncGarage();
    };

    garage.showroom = createShowroom({
        holder,
        renderer,
        camera,
        scene,
        cars,
        groundShadows,
        pref: preferences,
        select: switchCar,
        playing: () => Boolean(game) || $('#play').hidden === false,
    });

    // update framing while dragging, allocate the new buffers once the window settles
    let resizeTimer;

    globalThis.addEventListener('resize', () => {
        clearTimeout(resizeTimer);

        if (game) {
            game.resize(true);
        } else {
            garage.requestRender();
        }

        resizeTimer = setTimeout(handleResize, 112);
    });

    $$('[data-icon]').forEach(x => (x.innerHTML = icon(x.dataset.icon)));

    const showGarage = () => {
        $('#garage').inert = false;
        isLoading = false;
        syncGarage();
        handleResize();

        requestAnimationFrame(() => {
            const splash = $('#startup');
            splash.classList.add('ready');
            setTimeout(() => splash.remove(), 246);
        });
    };

    sound.onTrack = syncAudioControls;

    syncAudioControls();

    // a touch or stylus activates audio on release, a mouse does so on press
    const startAudio = event => {
        if (event.target.closest?.('#radio,#skip') || sound.ctx?.state === 'running') {
            return;
        }

        if (event.type === 'pointerdown' && event.pointerType !== 'mouse') {
            return;
        }

        if (navigator.userActivation && !navigator.userActivation.isActive) {
            return;
        }

        sound.unlock();
        syncAudioControls();
    };

    document.addEventListener('pointerdown', startAudio);

    document.addEventListener('pointerup', startAudio);

    document.addEventListener('fullscreenchange', syncFullscreenButtons);

    document.addEventListener('click', async event => {
        const button = event.target.closest('button');

        if (!button) {
            return;
        }

        sound.effect('click');

        if (button.dataset.icon !== 'screen') {
            return;
        }

        try {
            await (document.fullscreenElement
                ? document.exitFullscreen()
                : document.documentElement.requestFullscreen());
        } catch {
            notify('Полный экран недоступен в этом браузере');
        }
    });

    $('#radio').addEventListener('click', () => sound.toggle());

    $('#skip').addEventListener('click', () => sound.next());

    const dismissPanel = () => {
        if (activePanel === 'help' && helpSource === 'settings') {
            return openPanel('settings');
        }

        if (activePanel === 'atlas') {
            leaveMap();
            return;
        }

        if (game && activePanel !== 'pause') {
            return openPanel('pause');
        }

        modal.close();
        activePanel = '';

        if (game) {
            game.resume();
        }
    };

    globalThis.addEventListener(
        'keydown',
        event => {
            if (
                !modal.open ||
                (event.code !== 'Escape' && !(activePanel === 'pause' && event.code === 'KeyP'))
            ) {
                return;
            }

            // a second Escape can otherwise force the native dialog to close while paused
            event.preventDefault();
            event.stopImmediatePropagation();

            if (!event.repeat) {
                dismissPanel();
            }
        },
        true,
    );

    modal.addEventListener('cancel', event => {
        event.preventDefault();

        if (event.cancelable) {
            dismissPanel();
        }
    });

    modal.addEventListener('close', () => {
        if (!modal.open) {
            modal.removeAttribute('aria-labelledby');
        }

        if (!modal.open && activePanel) {
            dismissPanel();
        }
    });

    modal.addEventListener('click', event => {
        if (activePanel === 'atlas') {
            return;
        }

        if (event.target === modal) {
            const b = modal.getBoundingClientRect();

            if (
                event.clientX < b.left ||
                event.clientX > b.right ||
                event.clientY < b.top ||
                event.clientY > b.bottom
            ) {
                dismissPanel();
            }

            return;
        }

        const b = event.target.closest('button');

        if (!b) {
            return;
        }

        const {quality, action} = b.dataset;

        if (b.dataset.keys !== undefined) {
            helpPage = Number(b.dataset.keys);
            return openPanel('help');
        }

        if (action === 'map') {
            return openAtlas();
        }

        if (action === 'flight' || action === 'land') {
            if (action === 'flight') {
                game.enterFlight();
            } else {
                game.leaveFlight();
            }

            return dismissPanel();
        }

        if (action === 'pit') {
            roadside = {car: preferences.car, colors: preferences.colors};
            return openPanel('pit');
        }

        if (activePanel === 'pit') {
            if (action === 'close') {
                return dismissPanel();
            }

            if (action === 'apply-roadside') {
                const point = game.getCarSwitchPoint();

                if (!point) {
                    return dismissPanel();
                }

                if (preferences.car === roadside.car) {
                    activePanel = '';
                    modal.close();
                    game.resume();
                    return;
                }

                preferences.car = roadside.car;
                const {area} = activeConfig;
                returnToGarage();
                return startDrive(point, area);
            }

            if (b.dataset.seat !== undefined) {
                roadside.car = Number(b.dataset.seat);
            }

            const at = modal.scrollTop;
            openPanel('pit');
            modal.scrollTop = at;
            return;
        }

        if (quality !== undefined) {
            preferences.quality = Number(quality);
            saveGaragePreferences();

            if (!game) {
                handleResize();
            }

            for (const note of $$('[data-preset]')) {
                note.hidden = Number(note.dataset.preset) !== preferences.quality;
            }

            const pending = modal.querySelector('.pendingQuality');

            if (pending) {
                pending.hidden = preferences.quality === activeConfig?.quality;
            }

            for (const node of $$('[data-quality]')) {
                const active = Number(node.dataset.quality) === preferences.quality;
                node.setAttribute('aria-pressed', String(active));
                node.classList.toggle('selected', active);
            }
        }

        if (action === 'close' || action === 'resume') {
            dismissPanel();
        }

        if (action === 'garage') {
            returnToGarage();
        }

        if (action === 'again') {
            const {area} = activeConfig;
            returnToGarage();
            startDrive(null, area);
        }

        if (action === 'settings' || action === 'help') {
            openPanel(action);
        }
    });

    modal.addEventListener('input', event => {
        const {vol} = event.target.dataset;

        if (!vol) {
            return;
        }

        preferences[vol] = Number(event.target.value);

        if (vol === 'music') {
            preferences.muted = !preferences.music;
        }

        sound.unlock();
        syncAudioControls();
    });

    $$('[data-popup]').forEach(b => b.addEventListener('click', () => openPanel(b.dataset.popup)));

    const goBack = () => {
        if (modal.open) {
            return dismissPanel();
        }

        if (pendingMap) {
            cancelMapLoad();
        }

        garage.showroom.reset();
    };

    setupMenuController({
        garage: $('#garage'),
        modal,
        ready: () => !isLoading && (!game || modal.open),
        select: switchCar,
        turn: garage.showroom.turn,
        reset: garage.showroom.reset,
        back: goBack,
    });

    globalThis.addEventListener('keydown', event => {
        if (modal.open || game || isLoading || event.repeat) {
            return;
        }

        if (event.code === 'Escape') {
            event.preventDefault();
            goBack();
            return;
        }

        if (event.code === 'KeyN') {
            sound.unlock();
            sound.next();
        }

        if (event.code === 'KeyM') {
            $('#radio').click();
        }

        if (event.code === 'Enter' && document.activeElement === document.body) {
            event.preventDefault();
            selectStart();
        }
    });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden && game) {
            pauseGame();
        }

        sound.paused = document.hidden;
        sound.sync();
    });

    showGarage();
};

if (isSoftwareRenderer(renderer.getContext())) {
    showGraphicsWarning(modal, startGame);
} else {
    startGame();
}
