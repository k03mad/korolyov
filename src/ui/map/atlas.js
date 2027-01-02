import townViews from '../../../assets/previews/korolyov-views.webp';
import {getDirections, getTravelOptions} from '../../city/roads/directions.js';
import {getStreetName} from '../../city/roads/network.js';
import {clamp, rect, overlap} from '../../core/planar.js';
import {getLocationName} from '../../maps/korolyov/data/address-index.js';
import {formatDistance} from '../distance.js';
import {mapPalette, drawMapArrow, drawMapLine} from '../hud/minimap.js';
import {icon} from '../interface.js';

import {getMarkerStyle, badge} from './place-icons.js';
import {projectPlaces} from './place-layout.js';

const label = p => (p.address ? 'Адрес' : 'Точка на карте');
const pager = `<div class="paging"><button data-prev aria-label="Предыдущее место">${icon('prev')}</button><button data-next aria-label="Следующее место">${icon('next')}</button></div>`;

const clampCenter = (p, k, w, h, box, zoom) => {
    const fraction = Math.max(0.32, 0.5 - (zoom - 1) * 0.32);

    const left = (w * fraction) / k,
        top = (h * fraction) / k;

    p.x = clamp(p.x, Math.min(box.left + left, box.x), Math.max(box.right - left, box.x));
    p.z = clamp(p.z, Math.min(box.top + top, box.z), Math.max(box.bottom - top, box.z));
};

const extra = (what, text) => `<button class="secondary" data-${what}>${text}</button>`;

const primary = (what, text) => `<button class="primary" data-${what}>${text}</button>`;

export const createAtlasPanel = (dialog, cityMap, car, actions, close) => {
    const {spots, plan, first} = cityMap.capital;
    const launch = Boolean(actions.launch);

    const sorted = spots.toSorted(
        (a, b) => Math.hypot(car.x - a.x, car.z - a.z) - Math.hypot(car.x - b.x, car.z - b.z),
    );

    let chosen = launch ? first : actions.goal || sorted[0],
        poses,
        side = 0;

    const {box} = cityMap.baseMap;
    const focus = {x: box.x, z: box.z};
    let zoom = 1;
    let overview = true;
    let selectedRoute;
    let dirty = true;

    let bearing = '',
        maxZoom = 52;

    let width = 0;
    let height = 0;
    let scale = 0;
    let focusZoom = 1;
    const houseNumbers = [];
    let views = [];
    let tools = [];
    let raf;
    const find = s => dialog.querySelector(s);
    const heading = launch ? 'Точка старта' : 'Карта города';
    dialog.setAttribute('aria-label', heading);

    dialog.innerHTML = `
    <div class="mapHead">
      ${launch ? `<button type="button" class="backToSetup" data-close>${icon('prev')}В гараж</button>` : ''}
      <div class="mapHeading"><small>${launch ? 'Королёв' : 'Открытый мир'}</small><h2>${launch ? heading : 'Королёв'}</h2></div>
      ${
          launch
              ? '<span class="mapGuide">Нажмите на стрелку, чтобы сменить направление</span>'
              : `
      <button class="tool" data-close title="Закрыть карту" aria-label="Закрыть карту">${icon('close')}</button>`
      }
    </div>
    <div class="atlasGrid">
      <div class="atlasView">
        <canvas role="img" aria-label="Карта Королёва" aria-keyshortcuts="R"></canvas>
        <div class="mapAim" hidden></div>
        <div class="mapTip" hidden></div>
        <div class="mapTools">
          <button data-zoom="2" title="Приблизить" aria-label="Приблизить">+</button>
          <button data-zoom=".5" title="Отдалить" aria-label="Отдалить">−</button>
          <button data-here title="${launch ? 'К начальной точке' : 'Показать машину'}" aria-label="${launch ? 'К начальной точке' : 'Показать машину'}">${icon('compass')}</button>
        </div>
        <div class="mapScale"></div>
        <a class="cartographer" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>
      </div>
      <aside class="mapLegend">
        <div class="tourImage" hidden></div>
        <div class="selection" aria-live="polite"></div>
        <div class="mapInfo"></div>
        <div class="mapActions"></div>
        ${launch ? '' : `<div class="you"><i></i>${actions.location}</div>`}
      </aside>
    </div>`;

    const canvas = find('canvas'),
        ctx = canvas.getContext('2d');

    const view = find('.atlasView');
    const controls = find('.mapActions');
    const key = x => dialog.querySelector(`[data-${x}]`);

    const pixels = (x, z) => [
        width * 0.5 + scale * (x - focus.x),
        height * 0.5 + scale * (z - focus.z),
    ];

    const world = (x, y) => ({
        x: focus.x + (x - width * 0.5) / scale,
        z: focus.z + (y - height * 0.5) / scale,
    });

    const point = event => {
        const pointBox = canvas.getBoundingClientRect();
        return {x: event.clientX - pointBox.left, y: event.clientY - pointBox.top};
    };

    const showBearing = () => {
        const {a} = poses[side];
        const index = ((Math.round((a * 4) / Math.PI) % 8) + 8) % 8;

        const direction = [
            'север',
            'северо-восток',
            'восток',
            'юго-восток',
            'юг',
            'юго-запад',
            'запад',
            'северо-запад',
        ][index];

        const lock = poses.length === 1;
        bearing = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'][index];

        canvas.setAttribute(
            'aria-label',
            `Карта Королёва. ${chosen.name}. Машина направлена на ${direction}.${
                lock ? '' : ' Нажмите R или стрелку машины, чтобы сменить направление.'
            }`,
        );
    };

    // a few street names are wider than the whole side panel in the display font
    const fitTitle = () => {
        const fitTitleHeading = find('.selection h3');

        if (!fitTitleHeading) {
            return;
        }

        fitTitleHeading.style.fontSize = '';
        const fitTitleWidth = find('.selection').clientWidth;

        if (!fitTitleWidth || fitTitleHeading.scrollWidth <= fitTitleWidth) {
            return;
        }

        // oxlint-disable-next-line unicorn/prefer-number-coercion -- computed font sizes include the px suffix
        let size = Number.parseFloat(getComputedStyle(fitTitleHeading).fontSize);

        while (size > 14 && fitTitleHeading.scrollWidth > fitTitleWidth) {
            size = Math.max(
                14,
                Math.floor((size * (fitTitleWidth - 5)) / fitTitleHeading.scrollWidth),
            );

            fitTitleHeading.style.fontSize = `${size}px`;
        }
    };

    const hint = find('.mapTip');

    const aim = find('.mapAim');

    let over;

    const leave = () => {
        over = null;
        aim.hidden = true;
        hint.hidden = true;
        canvas.style.cursor = '';
    };

    const draw = () => {
        if (!dirty) {
            return;
        }

        dirty = false;
        leave();
        const ratio = Math.min(2, window.devicePixelRatio);
        scale = zoom * focusZoom;
        clampCenter(focus, scale, width, height, box, zoom);

        if (width < 32 || height < 32) {
            return;
        }

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.fillStyle = '#192532';
        ctx.fillRect(0, 0, width, height);
        ctx.save();
        ctx.translate(width / 2, height / 2);
        ctx.scale(scale, scale);
        ctx.translate(-focus.x, -focus.z);
        cityMap.baseMap.draw(ctx, focus, scale, width, height);

        if (selectedRoute) {
            drawMapLine(ctx, selectedRoute.points, 4.23 / scale);
        }

        if (chosen?.address) {
            const b = chosen.address;
            ctx.beginPath();

            for (const path of b.loops) {
                ctx.moveTo(path[0] * 0.1, path[1] * 0.1);

                for (let i = 2; i < path.length; i += 2) {
                    ctx.lineTo(path[i] * 0.1, path[i + 1] * 0.1);
                }

                ctx.closePath();
            }

            ctx.fillStyle = '#ffae4ab8';
            ctx.fill('evenodd');
            ctx.lineWidth = 2 / scale;
            ctx.strokeStyle = '#ffde9a';
            ctx.stroke();
        }

        const target = chosen.focus || chosen.address;

        if (target && Math.hypot(target.x - poses[side].x, target.z - poses[side].z) * scale > 27) {
            ctx.strokeStyle = '#ffdda5';
            ctx.fillStyle = '#ffdda5';
            ctx.lineWidth = 1.6 / scale;
            ctx.setLineDash([3 / scale, 4 / scale]);
            ctx.beginPath();
            ctx.moveTo(poses[side].x, poses[side].z);
            ctx.lineTo(target.x, target.z);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(target.x, target.z, 3 / scale, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        // reserve the destination and pins before drawing street names on a busy map
        const [x, y] = pixels(car.x, car.z);
        const spawn = poses[side];

        const showDriver = !launch && Math.hypot(car.x - spawn.x, car.z - spawn.z) * scale > 34;

        const occupied = showDriver ? [...tools, rect(x, y, 28, 28)] : [...tools];

        const room = tag =>
            !occupied.some(
                b =>
                    (b.x - tag.x) ** 2 + (b.z - tag.z) ** 2 < (b.r + tag.r) ** 2 && overlap(b, tag),
            );

        // сначала оставляем место под стрелку машины и её подпись
        const [sx, sy] = pixels(spawn.x, spawn.z);

        const active = chosen.kind === 'spot' ? chosen : null;

        const visible = (u, v, r) => u >= r && u <= width - r && v >= r && v <= height - r;

        const onMap = b =>
            visible(b.x, b.z, 14) && b.x >= b.w * 0.5 + 4 && b.x <= width - b.w * 0.5 - 4;

        views = [];
        houseNumbers.length = 0;

        let caption;

        const drawHeading = `${chosen.name}  ·  ${bearing}`;

        if (visible(sx, sy, -18)) {
            occupied.push(rect(sx, sy, 45, 45));
            ctx.font = 'bold 12px Arial';
            const span = Math.min(width - 12, Math.ceil(ctx.measureText(drawHeading).width) + 19);
            const u = clamp(sx, span * 0.5 + 6, width - span * 0.5 - 6);
            const dy = Math.cos(spawn.a) < -0.56 ? -38 : 38;

            const options = [
                rect(u, sy + dy, span, 23),
                rect(u, sy - dy, span, 23),
                rect(sx + 25 + span * 0.5, sy, span, 23),
                rect(sx - 25 - span * 0.5, sy, span, 23),
            ];

            caption =
                options.find(b => onMap(b) && room(b)) || options.find(bounds => onMap(bounds));

            if (caption) {
                occupied.push(caption);
            }
        }

        const layout = projectPlaces(
            spots,
            active,
            pixels,
            scale,
            width,
            height,
            occupied,
            matchMedia('(pointer:coarse)').matches,
        );

        const reserveLabel = (fitsX, fitsY, name, a = 0) => {
            if (fitsX < -72 || fitsY < -72 || fitsX > width + 72 || fitsY > height + 72) {
                return false;
            }

            const tag = rect(fitsX, fitsY, ctx.measureText(name).width + 8, 17, a);

            if (!layout.fits(tag) || !room(tag)) {
                return false;
            }

            occupied.push(tag);
            return tag;
        };

        ({views} = layout);

        for (const {x: viewsX, y: viewsY, u, v, size, item, selected} of views) {
            if ((viewsX - u) ** 2 + (viewsY - v) ** 2 <= (size + 1) ** 2) {
                continue;
            }

            const color = getMarkerStyle(item.type)[1];
            ctx.strokeStyle = selected ? color : `${color}ba`;
            ctx.lineWidth = selected ? 1.622 : 1.168;
            ctx.beginPath();
            ctx.moveTo(u, v);
            ctx.lineTo(viewsX, viewsY);
            ctx.stroke();
            ctx.fillStyle = ctx.strokeStyle;
            ctx.beginPath();
            ctx.arc(u, v, 1.71, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.font = `650 ${Math.floor(clamp(scale * 86, 10, 16))}px Arial`;

        const text = (textX, textY, word, col) => {
            ctx.lineWidth = 3.1;
            ctx.strokeStyle = '#13202ccc';
            ctx.lineJoin = 'round';
            ctx.strokeText(word, textX, textY);
            ctx.fillStyle = col;
            ctx.fillText(word, textX, textY);
        };

        for (const [districtsX, z, title] of plan.districts) {
            const [u, v] = pixels(districtsX, z);

            if (reserveLabel(u, v, title.toUpperCase())) {
                text(u, v, title.toUpperCase(), zoom > 1.36 ? '#97aebb' : '#8396a3');
            }
        }

        if (zoom > 2.15) {
            ctx.font = '500 12px Arial';
            const labelled = new Map();

            for (const road of cityMap.baseMap.names || plan.roads) {
                if (road.length < Math.min(800, 94 / scale) || road.bridge) {
                    continue;
                }

                const spacing = Math.max(93, 232 / scale);

                for (
                    let d = Math.min(spacing * 0.461, road.length * 0.5);
                    d < road.length;
                    d += spacing
                ) {
                    const p = road.at(d),
                        [drawX, drawY] = pixels(p.x, p.z);

                    const a = p.a - Math.PI / 2 + (p.s < 0 ? Math.PI : 0),
                        name = getStreetName(road, d);

                    if (drawX < 18 || drawY < 12 || drawX > width - 18 || drawY > height - 12) {
                        continue;
                    }

                    if (
                        labelled
                            .get(name)
                            ?.some(
                                localP =>
                                    (localP.x - drawX) ** 2 + (localP.y - drawY) ** 2 < 374 ** 2,
                            )
                    ) {
                        continue;
                    }

                    if (!reserveLabel(drawX, drawY, name, a)) {
                        continue;
                    }

                    if (!labelled.has(name)) {
                        labelled.set(name, []);
                    }

                    labelled.get(name).push({x: drawX, y: drawY});
                    ctx.save();
                    ctx.translate(drawX, drawY);
                    ctx.rotate(a);
                    text(0, 0, name, '#e2eef6');
                    ctx.restore();
                }
            }
        }

        if (scale > 0.749) {
            ctx.font = '600 11px Arial';

            cityMap.baseMap.labels?.(focus, width, height, scale, b => {
                const [u, v] = pixels(b.x, b.z);

                const bounds = reserveLabel(u, v, b.number);

                if (bounds) {
                    houseNumbers.push({u, v, halfWidth: bounds.w * 0.5 - 3, building: b});
                    text(u, v, b.number, '#bacbd6');
                }
            });
        }

        const dot = (dotX, dotY, size, color) => {
            ctx.beginPath();
            ctx.arc(dotX, dotY, size, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
        };

        for (const {x: viewsX, y: viewsY, item, size, selected} of views) {
            const {type, name} = item;

            if (selected) {
                dot(viewsX, viewsY, size + 3.16, '#fff6da');
                dot(viewsX, viewsY, size + 1.93, '#0b1626');
            }

            badge(ctx, viewsX, viewsY, size, type);

            if (selected || scale < 0.22) {
                continue;
            }

            ctx.font = 'bold 12px Arial';
            const w = ctx.measureText(name).width;

            if (viewsX < w * 0.5 + 3 || viewsX > width - w * 0.5 - 3) {
                continue;
            }

            for (const u of [viewsY + size + 11, viewsY - size - 11]) {
                if (u < 9 || u > height - 9 || !reserveLabel(viewsX, u, name)) {
                    continue;
                }

                text(viewsX, u, name, getMarkerStyle(type)[1]);
                break;
            }
        }

        const color = active
            ? getMarkerStyle(active.type)[1]
            : mapPalette[chosen.kind] || '#ffbd56';

        if (visible(sx, sy, -58)) {
            ctx.save();
            ctx.translate(sx, sy);
            ctx.rotate(spawn.a);
            const beam = ctx.createRadialGradient(0, 0, 14, 0, 0, 54);
            beam.addColorStop(0, `${color}c4`);
            beam.addColorStop(1, `${color}00`);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, 54, -2.14, -1.002);
            ctx.fillStyle = beam;
            ctx.fill();
            ctx.restore();
            dot(sx, sy, 22, `${color}42`);
            dot(sx, sy, 18, color);
            dot(sx, sy, 15.6, '#101523');
            drawMapArrow(ctx, sx, sy, spawn.a, 10.6);

            if (caption) {
                const {x: captionX, z, w, l: h} = caption;
                ctx.fillStyle = '#0b1628ef';
                ctx.strokeStyle = `${color}a6`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.roundRect(captionX - w / 2, z - h / 2, w, h, 7);
                ctx.fill();
                ctx.stroke();
                ctx.font = 'bold 12px Arial';
                ctx.fillStyle = '#fff';
                ctx.fillText(drawHeading, captionX, z + 0.5, w - 12);
            }
        }

        if (showDriver) {
            dot(x, y, 15, '#2ba4fc78');
            drawMapArrow(ctx, x, y, car.yaw, 10.3);
        }

        const block = [2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2].find(b => b * scale <= 98) || 1;
        const meter = find('.mapScale');
        meter.style.width = `${block * scale}px`;
        meter.textContent = formatDistance(block);
    };

    const invalidate = () => {
        if (!dirty) {
            raf = requestAnimationFrame(draw);
        }

        dirty = true;
    };

    const moveTo = (p, fit = false) => {
        overview = false;
        focus.x = p.x;
        focus.z = p.z;

        if (fit) {
            zoom = Math.max(2.42, zoom);
        }

        invalidate();
    };

    const reverse = () => {
        if (poses.length !== 2) {
            return;
        }

        side = 1 - side;
        showBearing();
        const pose = poses[side];
        const [x, y] = pixels(pose.x, pose.z);

        if (x < 41 || x > width - 49 || y < 41 || y > height - 76) {
            moveTo(pose);
        }

        invalidate();
    };

    const resize = () => {
        fitTitle();
        width = view.clientWidth;
        height = view.clientHeight;
        const base = view.getBoundingClientRect();
        tools = [rect(width * 0.03 + 44, height * 0.97 - 9, 94, 26)];

        for (const node of view.querySelectorAll('.mapTools,.cartographer')) {
            const b = node.getBoundingClientRect();

            if (b.width) {
                tools.push(
                    rect(
                        b.left - base.left + b.width / 2,
                        b.top - base.top + b.height / 2,
                        b.width + 6,
                        b.height + 6,
                    ),
                );
            }
        }

        const ratio = Math.min(2, window.devicePixelRatio);
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        focusZoom = Math.min(width / box.width, height / box.height);
        maxZoom = Math.max(52, 4.7 / focusZoom);

        if (overview && width > 0 && height > 0) {
            const sites = [car, chosen, ...spots.map(p => p.focus || p)];

            const xs = sites.map(p => p.x),
                zs = sites.map(p => p.z);

            const l = Math.min(...xs);
            const r = Math.max(...xs);
            const t = Math.min(...zs);
            const b = Math.max(...zs);
            focus.x = (l + r) / 2;
            focus.z = (t + b) / 2;

            zoom = Math.max(
                1,
                Math.min((width - 62) / (r - l), (height - 62) / (b - t)) / focusZoom,
            );
        }

        if (poses) {
            dirty = true;
            draw();
        }
    };

    const adjust = (k, x = width / 2, y = height / 2) => {
        overview = false;
        const a = world(x, y);
        zoom = clamp(zoom * k, 1, maxZoom);
        scale = zoom * focusZoom;
        const b = world(x, y);
        focus.x += a.x - b.x;
        focus.z += a.z - b.z;
        invalidate();
    };

    const nearest = (x, y, touch) => {
        let hit;
        let dist = Infinity;

        for (const viewsView of views) {
            const d = Math.hypot(viewsView.x - x, viewsView.y - y);
            const reach = Math.max(touch ? 21 : 13, viewsView.size + 3);

            if (d < dist && d < reach) {
                dist = d;
                hit = viewsView;
            }
        }

        return hit;
    };

    const overCar = (x, y) => {
        const p = poses[side],
            [u, v] = pixels(p.x, p.z);

        return Math.hypot(u - x, v - y) < 22;
    };

    const hover = (x, y) => {
        const driver = overCar(x, y);
        const hit = driver ? null : nearest(x, y, false);

        if (!hit) {
            leave();

            if (driver && poses.length === 2) {
                canvas.style.cursor = 'pointer';
            }

            return;
        }

        if (over === hit) {
            return;
        }

        over = hit;
        canvas.style.cursor = 'pointer';
        hint.textContent = hit.item.name;
        hint.style.setProperty('--pin', getMarkerStyle(hit.item.type)[1]);
        const diameter = Math.max(11, hit.size * 2 + 5);

        Object.assign(aim.style, {
            left: `${hit.x}px`,
            top: `${hit.y}px`,
            width: `${diameter}px`,
            height: `${diameter}px`,
        });

        aim.hidden = false;
        hint.hidden = false;
        const hw = hint.offsetWidth / 2;
        hint.style.left = `${clamp(hit.x, hw + 4, width - hw - 4)}px`;
        const above = hit.y - diameter * 0.5 - 5 - hint.offsetHeight;
        hint.style.top = `${above > 3 ? above : hit.y + diameter * 0.5 + 5}px`;
    };

    canvas.addEventListener('pointerleave', leave);

    const contacts = new Map();

    let dragged = false,
        pinch = 0;

    canvas.addEventListener('pointerdown', event => {
        leave();
        canvas.setPointerCapture(event.pointerId);
        contacts.set(event.pointerId, point(event));
        dragged = contacts.size > 1;
        pinch = 0;
    });

    canvas.addEventListener('pointermove', event => {
        const {x, y} = point(event),
            q = contacts.get(event.pointerId);

        if (!q) {
            if (event.pointerType === 'mouse' && contacts.size === 0) {
                hover(x, y);
            }

            return;
        }

        if (!dragged && Math.hypot(x - q.x, y - q.y) < 4) {
            return;
        }

        dragged = true;
        contacts.set(event.pointerId, {x, y});

        if (contacts.size === 2) {
            const [l, r] = contacts.values(),
                d = Math.hypot(l.x - r.x, l.y - r.y);

            if (pinch > 0) {
                adjust(d / pinch, (l.x + r.x) / 2, (l.y + r.y) / 2);
            }

            pinch = d;
        } else {
            overview = false;
            focus.x -= (x - q.x) / scale;
            focus.z -= (y - q.y) / scale;
            invalidate();
        }
    });

    const adjacentPlace = dir => {
        const i = sorted.findIndex(p => p === chosen || (p.id && p.id === chosen.id));

        if (i === -1) {
            return dir === 1 ? sorted[0] : sorted.at(-1);
        }

        return sorted[(i + sorted.length + dir) % sorted.length];
    };

    const show = (p, centre = false) => {
        chosen = p;
        poses = getTravelOptions(plan, p, car.yaw, cityMap.nearby);
        side = 0;
        showBearing();
        find('.mapLegend').scrollTop = 0;
        find('.mapInfo').scrollTop = 0;
        const cover = find('.tourImage');
        cover.hidden = true;
        cover.replaceChildren();

        const {kind, name} = p;

        find('.mapLegend').classList.toggle('scenic', kind === 'spot');

        if (centre && (!overview || p.address)) {
            moveTo(p.reverseStart ? poses[0] : p);
        }

        if (!launch) {
            selectedRoute = getDirections(plan, p)(car.x, car.z, car.ground ?? car.y);
        }

        const street = getStreetName(p.road, p.d);
        const gap = p.address ? `${Math.round(p.distance)} м до здания` : '';

        if (p.address && centre) {
            const target = p.focus;

            const dx = target.x - p.x,
                dz = target.z - p.z;

            focus.x = p.x + dx * 0.5;
            focus.z = p.z + dz * 0.5;

            const fit = Math.min(
                width / (Math.abs(dx) + p.address.r + 100),
                height / (Math.abs(dz) + p.address.r + 100),
            );

            zoom = clamp(Math.min(fit, Math.max(1.46, zoom * focusZoom)) / focusZoom, 1, maxZoom);
        }

        const [type, ink] =
            kind === 'spot' ? getMarkerStyle(p.type) : [label(p), mapPalette[kind] || '#fff'];

        const head = find('.selection');

        const getContent = () => {
            if (launch) {
                return '';
            }

            return selectedRoute
                ? `<span>${formatDistance(selectedRoute.length)} от вас</span>`
                : '<span>Нет сквозного проезда</span>';
        };

        head.innerHTML = `${pager}<small></small><h3></h3>${getContent()}`;

        head.querySelector('small').style.color = ink;
        head.querySelector('small').textContent = type;
        head.querySelector('h3').textContent = name;
        const info = find('.mapInfo');
        info.replaceChildren();

        const line = (text, style = '') => {
            if (!text) {
                return;
            }

            const node = document.createElement('p');
            node.className = style;
            node.textContent = text;
            info.append(node);
        };

        if (street !== name) {
            line(gap ? `${street} · ${gap}` : street, 'placeRoad');
        }

        if (kind === 'spot') {
            const rows = spots.length / 4;
            const pic = document.createElement('i');
            pic.style.backgroundImage = `url("${townViews}")`;
            pic.style.backgroundSize = `400% ${rows * 100}%`;

            pic.style.backgroundPosition = `${((p.photo % 4) / 3) * 100}% ${
                (Math.floor(p.photo / 4) / (rows - 1)) * 100
            }%`;

            cover.replaceChildren(pic);
            cover.hidden = false;
            line(p.note);
        }

        controls.innerHTML = launch
            ? primary('launch', `Старт здесь${icon('go')}`)
            : (selectedRoute ? primary('set', 'Проложить путь') : '') +
              extra('travel', `${icon('boost')}<span>Телепорт<span>ироваться</span></span>`) +
              (actions.goal ? extra('unset', 'Убрать маршрут') : '');

        fitTitle();
        key('prev').addEventListener('click', () => show(adjacentPlace(-1), true));
        key('next').addEventListener('click', () => show(adjacentPlace(1), true));

        const startPoint = () => {
            const spawn = poses[side];
            const {x, z} = spawn;

            return {
                spawn,
                place: chosen.name,
                focus: side ? null : chosen.focus,
                arrival: chosen.address ? {x, z, name: chosen.name} : null,
            };
        };

        if (launch) {
            key('launch').addEventListener('click', () => actions.launch(startPoint()));
        } else {
            key('set')?.addEventListener('click', () => {
                actions.choose(chosen);
                close();
            });

            key('travel').addEventListener('click', () => {
                actions.travel(startPoint());
                close();
            });

            key('unset')?.addEventListener('click', () => {
                actions.choose(null);
                close();
            });
        }

        invalidate();
    };

    canvas.addEventListener('pointerup', event => {
        if (!contacts.delete(event.pointerId) || dragged) {
            return;
        }

        const {x, y} = point(event);

        if (overCar(x, y)) {
            return reverse();
        }

        const marker = nearest(x, y, event.pointerType !== 'mouse');
        let hit = marker?.item;
        const p = world(x, y);

        if (!hit && scale > 0.423) {
            // у Г-образного дома край номера может оказаться над двором
            const number = houseNumbers.find(
                t => Math.abs(t.u - x) <= t.halfWidth && Math.abs(t.v - y) <= 6,
            );

            const target = number?.building || p;
            hit = cityMap.capital.addressAt(target.x, target.z);
        }

        if (hit === chosen) {
            return reverse();
        }

        if (hit) {
            return show(hit, true);
        }

        const pointOnRoad = plan.closest(p.x, p.z);

        show({
            ...pointOnRoad,
            kind: 'pin',
            name: getLocationName(pointOnRoad, pointOnRoad.x, pointOnRoad.z) || 'Своя точка',
        });
    });

    canvas.addEventListener('lostpointercapture', event => contacts.delete(event.pointerId));

    canvas.addEventListener(
        'wheel',
        event => {
            event.preventDefault();
            const p = point(event);
            adjust(Math.exp(-clamp(event.deltaY, -150, 150) * 0.004), p.x, p.y);
        },
        {passive: false},
    );

    const zoomButton = k => {
        if (k > 1 && overview) {
            moveTo(poses[side]);
        }

        adjust(k);
    };

    for (const b of dialog.querySelectorAll('[data-zoom]')) {
        b.addEventListener('click', () => zoomButton(Number(b.dataset.zoom)));
    }

    key('here').addEventListener('click', () => (launch ? show(first, true) : moveTo(car, true)));

    key('close').addEventListener('click', close);
    const defaultAction = () => controls.querySelector('.primary') || key('travel');

    const onKey = event => {
        if (event.metaKey || event.ctrlKey || event.altKey) {
            return;
        }

        if (event.code === 'KeyR' && !event.repeat) {
            event.preventDefault();
            reverse();
            return;
        }

        if (!launch && event.code === 'Tab' && !event.repeat && !event.defaultPrevented) {
            event.preventDefault();
            close();
        }

        if (
            event.code === 'Enter' &&
            !event.repeat &&
            !event.defaultPrevented &&
            !event.target.closest?.('button,a')
        ) {
            event.preventDefault();
            defaultAction().click();
        }

        if (event.code === 'Equal') {
            zoomButton(1.35);
        }

        if (event.code === 'Minus') {
            adjust(1 / 1.35);
        }

        if (event.code === 'ArrowRight' || event.code === 'ArrowLeft') {
            event.preventDefault();
            show(adjacentPlace(event.code === 'ArrowRight' ? 1 : -1), true);
            defaultAction().focus({preventScroll: true});
        }
    };

    globalThis.addEventListener('keydown', onKey);
    const observer = new ResizeObserver(resize);
    observer.observe(view);
    resize();
    show(chosen);
    draw();

    if (launch) {
        defaultAction().focus({preventScroll: true});
    }

    return () => {
        observer.disconnect();
        globalThis.removeEventListener('keydown', onKey);
        cancelAnimationFrame(raf);
        dialog.removeAttribute('aria-label');
        dialog.replaceChildren();
    };
};
