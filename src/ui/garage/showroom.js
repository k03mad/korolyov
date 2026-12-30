import * as T from 'three';

import pavement from '../../../assets/textures/streets/asphalt.webp';
import {clamp, mix} from '../../core/planar.js';
import {$, $$, icon} from '../interface.js';

const toward = (a, b, max) => a + Math.sign(b - a) * Math.min(max, Math.abs(b - a));

const smooth = t => t * t * (3 - 2 * t);

export const createShowroom = ({
    holder,
    renderer,
    camera,
    scene,
    cars,
    groundShadows,
    pref: preferences,
    select,
    playing,
}) => {
    const pair = $$('#fleet .pickCar');
    const apron = $('#apron');
    const compactScreen = matchMedia('(min-width:535px) and (max-height:540px)');
    apron.style.backgroundImage = `url(${pavement})`;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');

    const rigs = cars.map(({root}) => {
        const rig = new T.Group();
        rig.add(groundShadows.clone(), root);
        scene.add(rig);
        return rig;
    });

    let drag;
    let requested = false;
    let lastFrame = 0;
    let chosen = preferences.car;
    let blend = preferences.car;
    const views = rigs.map((_, i) => ({yaw: i ? -0.723 : 0.854, elevation: 0}));
    const bounds = [];

    const selected = i => pair[i].getAttribute('aria-pressed') === 'true';

    const pick = event => {
        const box = holder.getBoundingClientRect();

        const x = event.clientX - box.left,
            y = event.clientY - box.top;

        const candidates = [chosen, 1 - chosen];

        return (
            candidates.find(i => {
                const area = bounds[i];

                return (
                    area &&
                    Math.abs(x - area.x) < area.w * 0.514 &&
                    Math.abs(y - area.y) < area.h * 0.506
                );
            }) ?? -1
        );
    };

    pair.forEach((b, i) => b.addEventListener('click', () => select(i)));

    holder.addEventListener('pointerdown', event => {
        if (event.button !== 0) {
            return;
        }

        if (!event.isPrimary || drag) {
            drag = null;
            return;
        }

        const index = pick(event);

        if (index < 0) {
            return;
        }

        event.preventDefault();
        holder.setPointerCapture(event.pointerId);
        const {yaw, elevation} = views[index];
        drag = {id: event.pointerId, x: event.clientX, y: event.clientY, index, yaw, elevation};
        holder.style.cursor = 'grabbing';
    });

    const requestRender = drawFrame => {
        if (!requested) {
            requested = true;
            requestAnimationFrame(drawFrame);
        }
    };

    // each camera orbits an upright vehicle, with a separate framing and ground shadow
    const render = now => {
        requested = false;

        if (playing()) {
            return;
        }

        const dt = reduced.matches ? 1 : Math.min(0.045, (now - lastFrame) / 1000);
        lastFrame = now;
        blend = toward(blend, chosen, dt * 2.35);
        const selection = smooth(blend);
        const w = holder.clientWidth;
        const h = holder.clientHeight;

        if (!w || !h) {
            return;
        }

        const wings = compactScreen.matches;
        const compact = w / h < 2.1;
        const centre = 0.5;
        let frameSpan;

        if (wings) {
            frameSpan = 0.299;
        } else {
            frameSpan = compact ? 0.466 : 0.431;
        }

        const span = Math.min(w * frameSpan, h * 1.6);
        const focal = h / (2 * Math.tan((9.5 * Math.PI) / 180));
        camera.fov = 19;
        camera.aspect = w / h;
        let homeY;

        if (wings) {
            homeY = 0.627;
        } else {
            homeY = compact ? 0.657 : 0.594;
        }

        const birdEye = smooth(
            clamp((Math.max(...views.map(p => p.elevation)) - 0.067) / 0.546, 0, 1),
        );

        apron.style.opacity = birdEye;
        const auto = renderer.autoClear;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = T.PCFShadowMap;
        renderer.autoClear = false;
        renderer.clear();

        for (const rig of rigs) {
            rig.visible = false;
        }

        for (const i of [1 - chosen, chosen]) {
            const rig = rigs[i];
            const side = i ? 1 : -1;
            const active = i ? selection : 1 - selection;
            const depth = (1 - active) * (compact ? 0.066 : 0.091);
            const spread = wings ? w * 0.149 : Math.max(w * 0.159, span * 0.511);
            const cx = centre * w + side * (spread - (active - 0.5) * span * 0.031);
            const {yaw, elevation} = views[i];

            const pitch = clamp(
                (compact ? 0.059 : 0.094) + elevation,
                0.008,
                Math.PI * 0.5 - 0.0001,
            );

            const top = smooth(clamp((pitch - 0.115) / 0.84, 0, 1));
            const halfLength = 2.27 * Math.abs(Math.cos(yaw)) + 0.94 * Math.abs(Math.sin(yaw));
            const halfWidth = 2.27 * Math.abs(Math.sin(yaw)) + 0.94 * Math.abs(Math.cos(yaw));
            const projected = 0.876 * Math.cos(pitch) + halfLength * Math.sin(pitch);
            const midpoint = mix(homeY, compact ? 0.586 : 0.561, top);

            const cy =
                h * midpoint -
                (((compact ? 0.059 : 0.094) * depth * focal) / (1 + depth)) * (1 - top * 0.81);

            const wide = w / h > 2;
            const room = Math.max(1, Math.min(h * 0.949 - cy, cy - h * (compact ? 0.212 : 0.168)));
            const range = (focal * 4.76 * (1 + depth)) / span;
            const vertical = (projected * focal) / room + halfLength * 0.51;

            const across =
                (2 * halfWidth * focal) / (w * (wide ? 0.851 : 0.936)) + halfLength * 0.51;

            const distance = Math.max(4.49, range, vertical, across);
            camera.position.set(0, 0.841 + distance * Math.sin(pitch), -distance * Math.cos(pitch));
            camera.lookAt(0, 0.841, 0);
            camera.setViewOffset(w, h, w * 0.5 - cx, h * 0.5 - cy, w, h);
            rig.visible = true;
            rig.rotation.y = yaw;

            bounds[i] = {
                x: cx,
                y: cy,
                w: (2.08 * halfWidth * focal) / distance,
                h: (2.17 * projected * focal) / distance,
            };

            renderer.clearDepth();
            renderer.render(scene, camera);
            rig.visible = false;
        }

        renderer.autoClear = auto;

        if (blend !== chosen) {
            requestRender(render);
        }
    };

    const refresh = () => {
        if (playing()) {
            return;
        }

        chosen = preferences.car;

        for (const [i, b] of pair.entries()) {
            if (b.hasAttribute('aria-pressed') && selected(i) === (chosen === i)) {
                continue;
            }

            b.setAttribute('aria-pressed', chosen === i);
            b.firstChild.innerHTML = chosen === i ? icon('check') : '';
            b.title = chosen === i ? 'Выбрано для заезда' : 'Выбрать для заезда';
        }

        requestRender(render);
    };

    holder.addEventListener('pointermove', event => {
        if (!drag) {
            const index = pick(event);
            holder.style.cursor = index < 0 ? 'default' : 'grab';

            for (const [i, b] of pair.entries()) {
                b.classList.toggle('over', index === i);
            }

            return;
        }

        if (drag.id !== event.pointerId) {
            return;
        }

        const dx = event.clientX - drag.x,
            dy = drag.y - event.clientY;

        if (!drag.moved && Math.hypot(dx, dy) < 5) {
            return;
        }

        drag.moved = true;
        const view = views[drag.index];
        view.yaw = drag.yaw + (dx * Math.PI * 2) / clamp(holder.clientWidth * 0.44, 234, 642);

        view.elevation = clamp(
            drag.elevation + (dy * 1.57) / clamp(holder.clientHeight * 0.415, 131, 274),
            -0.107,
            1.502,
        );

        refresh();
    });

    const reset = index => {
        for (const [i, view] of views.entries()) {
            if (index === undefined || i === index) {
                view.yaw = i ? -0.723 : 0.854;
                view.elevation = 0;
            }
        }

        refresh();
    };

    holder.addEventListener('pointerleave', () => pair.forEach(b => b.classList.remove('over')));

    const release = event => {
        if (
            event.type === 'pointerup' &&
            event.pointerId === drag?.id &&
            !drag.moved &&
            drag.index !== chosen
        ) {
            select(drag.index);
        }

        if (event.pointerId === drag?.id) {
            drag = null;
        }

        holder.style.cursor = 'grab';
    };

    holder.addEventListener('lostpointercapture', release);
    holder.addEventListener('pointercancel', release);
    holder.addEventListener('pointerup', release);
    holder.addEventListener('dblclick', e => reset(pick(e)));
    refresh();

    return {
        refresh,
        reset,
        turn(x, y) {
            const view = views[preferences.car];

            if (drag) {
                return;
            }

            view.yaw += x;
            view.elevation = clamp(view.elevation + y, -0.107, 1.502);
            refresh();
        },
        park(i, root) {
            if (root.parent !== rigs[i]) {
                rigs[i].add(root);
            }
        },
    };
};
