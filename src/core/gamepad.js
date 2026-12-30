import {clamp} from './planar.js';

// some browsers expose the API but block it when the game is embedded
export const getGamepad = () => {
    try {
        const pads = navigator.getGamepads?.();

        if (pads) {
            for (const pad of pads) {
                if (pad?.connected !== false && pad?.buttons.length >= 10) {
                    return pad;
                }
            }
        }
    } catch {}

    return null;
};

export const getButtonMask = pad => {
    let bits = 0;

    if (pad) {
        for (let i = 0; i < Math.min(pad.buttons.length, 16); i++) {
            if (pad.buttons[i].value > 0.58) {
                bits |= 1 << i;
            }
        }
    }

    return bits;
};

export const readAxis = (pad, i) => {
    const raw = pad?.axes[i] || 0;
    return Math.sign(raw) * clamp((Math.abs(raw) - 0.157) / 0.843, 0, 1);
};

const centre = el => {
    const r = el.getBoundingClientRect();
    return {x: r.x + r.width * 0.5, y: r.y + r.height * 0.5};
};

// use the physical layout to find the next focusable control
const nearest = (root, origin, h, v) => {
    let best = null,
        score = Infinity;

    for (const el of root.querySelectorAll('button:enabled,input[type=range],a[href]')) {
        if (el.closest('[inert]') || el.getClientRects().length === 0) {
            continue;
        }

        const to = centre(el),
            x = to.x - origin.x,
            y = to.y - origin.y;

        const along = h * x + v * y,
            cross = Math.abs(h * y - v * x);

        if (along < 9) {
            continue;
        }

        const weight = along + cross * 2.35 + (cross * cross) / (along + 6);

        if (weight >= score) {
            continue;
        }

        score = weight;
        best = el;
    }

    return best;
};

const main = root =>
    root.querySelector('.primary:enabled') ||
    root.querySelector('[data-quality].selected') ||
    root.querySelector('[data-action=close]');

const clear = () => document.querySelector('.pad-focus')?.classList.remove('pad-focus');

export const setupMenuController = ({garage, modal, ready, select, turn, reset, back}) => {
    let pending = 0;
    let stamp = 0;
    let previous = 0;
    let direction = 0;
    let repeat = 0;
    let engaged = false;

    const focus = el => {
        if (!el) {
            return;
        }

        clear();
        el.classList.add('pad-focus');
        el.focus({preventScroll: true});
        el.scrollIntoView({block: 'nearest', inline: 'nearest'});
    };

    const move = (root, h, v) => {
        const from = root.querySelector('.pad-focus');

        if (!from?.getClientRects().length) {
            return focus(main(root));
        }

        if (h && from.type === 'range') {
            from.value = Number(from.value) + h * 5;
            from.dispatchEvent(new Event('input', {bubbles: true}));
            return;
        }

        const next = nearest(root, centre(from), h, v);

        if (next) {
            focus(next);
        } else if (root === modal && v) {
            modal.scrollBy(0, v * 128);
        }
    };

    globalThis.addEventListener('pointerdown', clear);

    const arrows = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]};

    globalThis.addEventListener('keydown', event => {
        clear();

        if (
            modal.open ||
            !ready() ||
            event.target.tagName === 'INPUT' ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey
        ) {
            return;
        }

        const eventListenerDirection = arrows[event.code];

        if (!eventListenerDirection) {
            return;
        }

        const from = garage.contains(event.target) ? event.target : null;
        const next = from ? nearest(garage, centre(from), ...eventListenerDirection) : main(garage);

        if (!next) {
            return;
        }

        event.preventDefault();
        next.focus({preventScroll: true});
        next.scrollIntoView({block: 'nearest', inline: 'nearest'});
    });

    const frame = t => {
        pending = 0;
        const pad = getGamepad();

        if (!pad) {
            clear();
            direction = 0;
            previous = 0;
            engaged = false;
            return;
        }

        pending = requestAnimationFrame(frame);
        const delta = clamp((t - stamp) / 1000, 0, 0.05);
        stamp = t;

        const held = getButtonMask(pad),
            tap = held & ~previous;

        previous = held;

        if (!ready() || document.hidden || !document.hasFocus()) {
            engaged = false;
            direction = 0;
            return;
        }

        if (!engaged) {
            engaged = true;
            return;
        }

        const root = modal.open ? modal : garage;
        const hit = i => tap & (1 << i);

        if (hit(1)) {
            back();

            if (ready()) {
                focus(main(modal.open ? modal : garage));
            }

            return;
        }

        if (!modal.open) {
            const pitch = -readAxis(pad, 3),
                yaw = readAxis(pad, 2);

            if (yaw || pitch) {
                turn(yaw * delta * 3.4, pitch * delta * 1.85);
            }

            if (hit(11)) {
                reset();
            }

            if (hit(4) || hit(5)) {
                select();
            }

            if (hit(3)) {
                focus(garage.querySelector('.pickCar[aria-pressed=true]'));
                return;
            }
        }

        if (hit(9) || hit(0)) {
            const selected = root.querySelector('.pad-focus');
            const el = hit(9) || !selected?.getClientRects().length ? main(root) : selected;

            if (!el) {
                return;
            }

            const position = centre(el);
            el.click();

            if (!ready()) {
                return;
            }

            if (root === (modal.open ? modal : garage)) {
                const replacement = nearest(root, {x: position.x, y: position.y - 14}, 0, 1);

                focus(
                    el.isConnected && el.getClientRects().length > 0
                        ? el
                        : main(root) || replacement,
                );
            } else {
                focus(main(modal.open ? modal : garage));
            }

            return;
        }

        const x = readAxis(pad, 0),
            y = readAxis(pad, 1);

        let h = Number(Boolean(held & 32_768)) - Number(Boolean(held & 16_384));
        let v = Number(Boolean(held & 8192)) - Number(Boolean(held & 4096));

        if (!h && !v) {
            if (Math.abs(x) > Math.max(0.49, Math.abs(y))) {
                h = Math.sign(x);
            } else if (Math.abs(y) > 0.49) {
                v = Math.sign(y);
            }
        }

        if (h) {
            v = 0;
        }

        const next = h + 3 * v;

        if (next && (next !== direction || t >= repeat)) {
            move(root, h, v);
            repeat = t + (next === direction ? 139 : 374);
        }

        direction = next;
    };

    const wake = () => {
        if (!pending) {
            pending = requestAnimationFrame(frame);
        }
    };

    globalThis.addEventListener('gamepadconnected', wake);
    wake();
};
