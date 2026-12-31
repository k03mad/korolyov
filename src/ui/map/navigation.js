import * as T from 'three';

import {getDirections, getRoadSpawn} from '../../city/roads/directions.js';
import {angle, clamp} from '../../core/planar.js';
import {createCanvasTexture, mesh, basic} from '../../engine/geometry/primitives.js';
import {getLocationName} from '../../maps/korolyov/data/address-index.js';
import {formatDistance} from '../distance.js';
import {signpost} from '../hud/lane-icons.js';
import {$} from '../interface.js';

import {createAtlasPanel} from './atlas.js';
import {drawRoute} from './route-guide.js';

const distanceSq = (a, b) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2;

const update = (node, text) => {
    if (node.textContent !== text) {
        node.textContent = text;
    }
};

const targetSize = p => p.road.width * 0.5 + 4.4;

const mat = (color, opt) =>
    basic(color, {
        transparent: true,
        opacity: 0.83,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -2,
        ...opt,
    });

const createRouteMarkers = world => {
    const flags = createCanvasTexture(128, 512, (ctx, a, h) => {
        const gradient = ctx.createLinearGradient(0, 0, 0, h);
        gradient.addColorStop(0, '#ffffff00');
        gradient.addColorStop(0.71, '#ffffffb6');
        gradient.addColorStop(1, '#ffffffff');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, a, h);
        ctx.fillStyle = '#fff';

        for (let i = 342; i >= 95; i -= 92) {
            ctx.beginPath();

            for (const [x, y] of [
                [6, 30],
                [64, 0],
                [122, 30],
                [122, 53],
                [64, 23],
                [6, 53],
            ]) {
                ctx.lineTo(x, i + y);
            }

            ctx.closePath();
            ctx.fill();
        }
    });

    const group = new T.Group();
    world.floor.add(group);
    const flag = mat(0xff_9a_2c, {map: flags});
    const posts = [-1, 1].map(s => mesh(group, new T.PlaneGeometry(1.05, 6.8), flag, s, 3.4, 0));
    const glow = mat(0xff_af_3f);
    const strip = mesh(group, new T.PlaneGeometry(2, 0.5), glow, 0, 0.045, 0);
    strip.rotation.x = -Math.PI * 0.5;

    const chevrons = createCanvasTexture(160, 160, ctx => {
        ctx.fillStyle = '#ffe18e';
        ctx.beginPath();

        for (const [x, y] of [
            [7, 115],
            [80, 21],
            [153, 115],
            [153, 147],
            [80, 77],
            [7, 147],
        ]) {
            ctx.lineTo(x, y);
        }

        ctx.closePath();
        ctx.fill();
    });

    const arrows = new T.InstancedMesh(
        new T.PlaneGeometry(1.68, 3.1).rotateX(-Math.PI * 0.5),
        mat(0xff_c3_3e, {map: chevrons, opacity: 0.72}),
        24,
    );

    world.floor.add(arrows);
    arrows.frustumCulled = false;
    const pose = new T.Object3D();
    let prev;

    return (car, t, goal, route) => {
        group.visible = Boolean(goal) && distanceSq(car, goal) < 280 * 280;

        if (group.visible) {
            group.position.set(goal.x, goal.road.alt(goal.d), goal.z);

            group.rotation.set(
                world.height
                    ? Math.atan((goal.road.alt(goal.d + 2) - goal.road.alt(goal.d - 2)) * 0.25)
                    : 0,
                -goal.a,
                0,
                'YXZ',
            );

            const size = goal.road.width * 0.5 - 0.3;
            posts[0].position.x = -size;
            posts[1].position.x = size;
            strip.scale.x = size;
            glow.opacity = 0.85 + Math.sin(t * 3.1) * 0.12;
        }

        arrows.visible = Boolean(route) && route.length > 10;

        if (!arrows.visible || prev === route) {
            return;
        }

        prev = route;
        let n = 0;

        drawRoute(route.steps, (p, d) => {
            if (n === 24) {
                return;
            }

            pose.position.set(p.x, world.land(p.x, p.z) + p.h + 0.064, p.z);
            pose.rotation.set(world.height ? p.tilt : 0, -p.a, 0, 'YXZ');
            const width = 1 - 0.286 * clamp((d - 86) / 52, 0, 1);
            pose.scale.set(width, 1, width);
            pose.updateMatrix();
            arrows.setMatrixAt(n++, pose.matrix);
        });

        arrows.count = n;
        arrows.instanceMatrix.needsUpdate = true;
    };
};

export const createNavigation = (world, flash) => {
    const {plan, city} = world.capital;
    let goal;
    let route;
    let navigate;
    let arrival = world.startPoint?.arrival;
    let street;
    let delay = 0;
    const nav = $('#navigation');
    const cue = {};
    const show = createRouteMarkers(world);
    nav.innerHTML = '<b></b><div><strong></strong><span></span><i hidden></i></div>';

    const aim = p => {
        world.guide = null;
        goal = p;
        navigate = p ? getDirections(plan, p) : null;
        delay = 0;
        route = null;
    };

    aim(world.startPoint?.goal || null);

    const aligned = (car, p) =>
        Math.abs(car.ground - world.land(car.x, car.z) - p.road.lift(p.d)) < 3.64;

    // two houses often share a driveway, with the opposite wall closer to the car
    const locationName = (car, point) => {
        if (arrival) {
            if (distanceSq(car, arrival) < 8 ** 2) {
                return arrival.name;
            }

            arrival = null;
        }

        return (
            getLocationName(point ?? plan.locate(car.x, car.z, car.ground), car.x, car.z) || city
        );
    };

    const scan = car => {
        street = locationName(car);

        if (navigate) {
            route = navigate(car.x, car.z, car.ground);
        }
    };

    const tick = (car, dt) => {
        delay -= dt;

        if (delay <= 0) {
            scan(car);
            delay = 0.107;
        }

        if (goal && distanceSq(car, goal) < targetSize(goal) ** 2 && aligned(car, goal)) {
            if (goal.address) {
                arrival = {x: car.x, z: car.z, name: goal.name};
                street = goal.name;
            }

            flash('Вы на месте', 1.45);
            aim(null);
        }
    };

    const guidance = car => {
        nav.hidden = !route;
        world.street = street;
        world.guide = route ? cue : null;

        if (!route) {
            return;
        }

        const {ahead, turn, street: nextStreet, toTurn, length} = route;
        const back = ahead !== null && Math.abs(angle(car.yaw - ahead)) > 1.92 && length > 10;
        let symbol = '↑';
        let target = goal.name;
        let info = formatDistance(length);

        if (back) {
            symbol = '↶';
            target = 'Развернитесь';
            info = 'Сейчас';
        } else if (nextStreet && toTurn <= Math.max(244, car.speed * 6)) {
            let turnSymbol;

            if (turn > 0) {
                turnSymbol = turn > 1.07 ? '↱' : '↗';
            } else {
                turnSymbol = turn < -1.07 ? '↰' : '↖';
            }

            symbol = turnSymbol;
            target = nextStreet;
            info = formatDistance(toTurn);
        }

        cue.symbol = symbol;
        cue.info = info;
        cue.target = target;
        cue.distance = length;
        cue.summary = symbol === '↑';
        cue.hint = back ? null : route.hint;
        signpost(nav.lastChild.lastChild, cue.hint);
        update(nav.firstChild, symbol);
        update(nav.lastChild.firstChild, info);
        update(nav.lastChild.children[1], target);
    };

    return {
        tick,
        getCarSwitchPoint(car, view) {
            if (car.air) {
                return null;
            }

            const {x, z, yaw, ground} = car;
            const point = plan.locate(x, z, ground);

            if (!point || point.dist > 126) {
                return null;
            }

            return {
                spawn: {x, z, a: yaw, y: point.road.alt(point.d)},
                place: locationName(car, point),
                arrival,
                view,
                goal,
            };
        },
        location(car) {
            return {street: locationName(car)};
        },
        target() {
            return goal;
        },
        get route() {
            return route;
        },
        showMark(car, t) {
            show(car, t, world.parked ? null : goal, world.parked ? null : route);
        },
        hud(ui, car) {
            const text = street || city;

            if (ui.goal.textContent !== text) {
                ui.goal.classList.add('roadName');
                ui.goal.classList.toggle('extended', text.length > 19);
                ui.goal.textContent = text;
            }

            update(ui.sub, goal ? `${formatDistance(route?.length ?? 0)}   ·   ${goal.name}` : '');

            guidance(car);
        },
        respawn(car) {
            arrival = null;
            delay = 0;
            flash('На дороге');
            return getRoadSpawn(plan, car.x, car.z, car.yaw, world.blocks, car.ground);
        },
        map(dialog, car, place, close) {
            return createAtlasPanel(
                dialog,
                world,
                car,
                {
                    goal,
                    location: locationName(car),
                    choose(p) {
                        aim(p);
                        flash(p ? 'Путь проложен' : 'Маршрут удалён');
                    },
                    travel({spawn, focus, arrival: address, place: name}) {
                        aim(null);
                        arrival = address;
                        place(spawn, focus);
                        flash(name);
                    },
                },
                close,
            );
        },
    };
};
