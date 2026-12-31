import {createFeatureIndex} from '../../../city/spatial-index.js';
import {forEachFootprintEdge} from '../buildings/footprints.js';
import {
    energiaWalks,
    ENERGIA_CIRCLE_X,
    ENERGIA_CIRCLE_Z,
    ENERGIA_CIRCLE_RADIUS,
} from '../landmarks/energia/square-plan.js';
import {getWaterChannelWidth} from '../terrain/water.js';

const box = {
    left: -6570,
    right: 5000,
    top: -5530,
    bottom: 3510,
    x: -785,
    z: -1010,
    width: 11_570,
    height: 9040,
};

const range = 4096 / box.width;

const colours = [
    '#215477',
    '#203d35',
    '#223b38',
    '#24473d',
    '#223b38',
    '#38423e',
    '#293a4c',
    '#2d4354',
    '#35564a',
    '#305044',
    '#222d39',
    '#242f3a',
    '#1e2b39',
    '#203041',
    '#223638',
    '#263e39',
    '#1b2633',
    '#3d4651',
];

const ink = ['#445465', '#657b8c', '#8295a1', '#bca786', '#ebbc71'];

const shape = (ctx, p) => {
    ctx.moveTo(p[0] * 0.1, p[1] * 0.1);

    for (let i = 2; i < p.length; i += 2) {
        ctx.lineTo(p[i] * 0.1, p[i + 1] * 0.1);
    }
};

const way = (ctx, pts) => {
    ctx.moveTo(pts[0].x, pts[0].z);

    for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x, pts[i].z);
    }
};

const layers = [12, 10, 11, 14, 13, 15, 4, 1, 2, 3, 5, 16, 8, 9, 7, 6, 17, 0];

// keep long riverbanks, footpaths and tracks sharp when zooming down to a single yard
const outlines = (rows, draw) => {
    const paths = rows.map(([kind, points, holes]) => {
        let x = Infinity;
        let z = x;
        let u = -x;
        let v = -x;

        for (let i = 0; i < points.length; i += 2) {
            x = Math.min(x, points[i]);
            u = Math.max(u, points[i]);
            z = Math.min(z, points[i + 1]);
            v = Math.max(v, points[i + 1]);
        }

        const path = new Path2D();
        shape(path, points);

        if (Array.isArray(holes)) {
            for (const p of holes) {
                shape(path, p);
            }
        }

        return {path, kind, key: holes, x: 0.1 * x, z: 0.1 * z, u: 0.1 * u, v: 0.1 * v};
    });

    return (g, x, z, w, l) => {
        for (const p of paths) {
            if (p.x > x + w || p.u < x - w || p.z > z + l || p.v < z - l) {
                continue;
            }

            draw(g, p.path, p.kind, p.key);
        }
    };
};

let saved;

export const getKorolyovMapChart = cityData => {
    if (saved) {
        return saved;
    }

    const {plan, architecture, zones, rails, corridors, registry} = cityData;
    plan.districts = cityData.districts.map(([name, x, z]) => [0.1 * x, 0.1 * z, name]);
    const roads = plan.roads.toSorted((a, b) => a.rank - b.rank);
    const names = roads.filter(r => r.ni || r.labelled);
    names.sort((a, b) => b.rank - a.rank || b.length - a.length);

    let layer;
    let streetIndex;
    let paint;

    const mapPaths = () => {
        const land = outlines(
            layers.flatMap(k => zones.filter(p => p[0] === k)),
            (ctx, path, k) => {
                ctx.fillStyle = colours[k];
                ctx.fill(path, 'evenodd');
            },
        );

        const water = outlines(
            corridors.filter(([type]) => type === 1 || type === 7),
            (ctx, path, kind, name) => {
                ctx.strokeStyle = colours[0];
                ctx.lineWidth = getWaterChannelWidth(kind, name);
                ctx.stroke(path);
            },
        );

        const lanes = plan.sides.filter((_, i) => i !== 696 && i !== 697 && i !== 699 && i !== 707);
        const garden = (x, z) => cityData.energySquare.at(x, z).map(q => q * 10);

        for (const [x, z, u, v] of energiaWalks) {
            lanes.push([1, [...garden(x, z), ...garden(u, v)]]);
        }

        lanes.push([
            1,
            Array.from({length: 25}, (_, j) => {
                const a = (j * Math.PI) / 12;

                return garden(
                    ENERGIA_CIRCLE_X + ENERGIA_CIRCLE_RADIUS * Math.cos(a),
                    ENERGIA_CIRCLE_Z + ENERGIA_CIRCLE_RADIUS * Math.sin(a),
                );
            }).flat(),
        ]);

        const walk = outlines(lanes, (g, path) => g.stroke(path));

        const railway = outlines(rails, (ctx, path, category) => {
            ctx.strokeStyle = '#121e2e';
            ctx.lineWidth = category ? 7.4 : 3.8;
            ctx.stroke(path);
            ctx.setLineDash([9, 7]);
            ctx.strokeStyle = '#6b7480';
            ctx.lineWidth = category ? 4.7 : 1.9;
            ctx.stroke(path);
            ctx.setLineDash([]);
        });

        const border = outlines(
            cityData.boundary.map(p => [0, p]),
            (g, path) => g.stroke(path),
        );

        return {land, water, walk, railway, border};
    };

    const largest = architecture.reduce((m, b) => Math.max(m, b.r), 0);

    const homes = (ctx, x, z, w, l, scale) => {
        const paths = new Map();

        registry.around(x, z, Math.hypot(w, l) + largest, 'facade', b => {
            if (Math.abs(x - b.x) > w + b.r || Math.abs(z - b.z) > l + b.r) {
                return;
            }

            let tone;

            if (b.height > 32) {
                tone = '#495d70';
            } else if (b.type > 4) {
                tone = '#425564';
            } else {
                tone = b.type === 3 ? '#394f62' : '#30414f';
            }

            if (!paths.has(tone)) {
                paths.set(tone, new Path2D());
            }

            const path = paths.get(tone);

            for (const ring of b.loops) {
                shape(path, ring);
                path.closePath();
            }
        });

        if (scale > 0.712) {
            ctx.fillStyle = '#0c152256';
            ctx.translate(1.69, 2.1);

            for (const path of paths.values()) {
                ctx.fill(path);
            }

            ctx.translate(-1.69, -2.1);
        }

        ctx.strokeStyle = '#9fb7cd36';
        ctx.lineWidth = 0.77 / scale;

        for (const [col, pathsShape] of paths) {
            ctx.fillStyle = col;
            ctx.fill(pathsShape);
            ctx.stroke(pathsShape);
        }
    };

    // subdivide only for the zoomed map, the small HUD always samples one bitmap
    const prepare = () => {
        streetIndex = createFeatureIndex();

        for (const road of roads) {
            const count = Math.ceil(road.length / 173);

            for (let i = 0; i < count; i++) {
                const a = (i * road.length) / count,
                    b = ((i + 1) * road.length) / count;

                const mid = road.at((a + b) * 0.5),
                    path = new Path2D();

                way(path, road.between(a, b));
                streetIndex.add('street', {road, path, mid, x: mid.x, z: mid.z});
            }
        }
    };

    const streets = (ctx, x, z, w, l, scale) => {
        if (!streetIndex) {
            prepare();
        }

        const parts = [];
        const extent = Math.hypot(w, l);

        streetIndex.around(x, z, extent + 106, 'street', p => {
            if (Math.abs(p.x - x) < w + 106 && Math.abs(p.z - z) < l + 106) {
                parts.push(p);
            }
        });

        parts.sort((a, b) => a.road.rank - b.road.rank);

        // case the bridges separately so that the road underneath doesn't read as a junction
        for (let pass = 0; pass < 4; pass++) {
            for (const {path, road} of parts) {
                if (road.bridge !== pass > 1) {
                    continue;
                }

                const fill = pass % 2;
                ctx.lineCap = pass === 2 ? 'butt' : 'round';

                if (fill) {
                    ctx.strokeStyle = road.dirt ? '#766b59' : ink[road.rank];
                } else {
                    ctx.strokeStyle = '#101c29';
                }

                ctx.lineWidth =
                    road.width + (fill ? 0 : Math.min(4.32, (road.bridge ? 4.4 : 2.55) / scale));

                ctx.stroke(path);
            }
        }

        if (scale > 1.17) {
            ctx.lineWidth = 0.83 / scale;
            ctx.setLineDash([4.7, 5.2]);
            ctx.strokeStyle = '#13223255';

            for (const {road, path} of parts) {
                if (!road.oneWay && road.lanes > 1) {
                    ctx.stroke(path);
                }
            }

            ctx.setLineDash([]);
            ctx.strokeStyle = '#fffcde99';
            ctx.lineWidth = 3.35;
            ctx.lineCap = 'butt';
            ctx.setLineDash([0.87, 0.88]);

            for (const p of cityData.crossings) {
                if (Math.abs(p.x - x) > w + 16 || Math.abs(p.z - z) > l + 16) {
                    continue;
                }

                const half = p.road.half - 0.27;
                ctx.beginPath();
                ctx.moveTo(p.x - p.c * half, p.z - p.s * half);
                ctx.lineTo(p.x + p.c * half, p.z + p.s * half);
                ctx.stroke();
            }

            ctx.setLineDash([]);
            ctx.lineCap = 'round';
        }

        if (scale > 0.685) {
            ctx.strokeStyle = '#f1f8f2bf';
            ctx.lineWidth = 1.32 / scale;
            ctx.beginPath();

            for (const {road, mid} of parts) {
                if (
                    !road.oneWay ||
                    road.length < 31 ||
                    Math.abs(mid.x - x) > w ||
                    Math.abs(mid.z - z) > l
                ) {
                    continue;
                }

                const r = Math.min(road.half * 0.841, 3.8 / scale);
                ctx.moveTo(mid.x - (mid.s + 0.74 * mid.c) * r, mid.z + (mid.c - 0.74 * mid.s) * r);
                ctx.lineTo(mid.x + mid.s * r, mid.z - mid.c * r);
                ctx.lineTo(mid.x - (mid.s - 0.74 * mid.c) * r, mid.z + (mid.c + 0.74 * mid.s) * r);
            }

            ctx.stroke();
        }
    };

    const base = (ctx, x, z, w, l, scale) => {
        const detail = Boolean(scale);
        ctx.fillStyle = '#192532';
        ctx.fillRect(x - w, z - l, 2 * w, 2 * l);
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        paint.land(ctx, x, z, w, l);
        paint.water(ctx, x, z, w, l);

        if (detail) {
            homes(ctx, x, z, w, l, scale);
        } else {
            for (const b of architecture) {
                if (b.platform) {
                    continue;
                }

                ctx.beginPath();

                for (const ring of b.loops) {
                    shape(ctx, ring);
                }

                if (b.height > 32) {
                    ctx.fillStyle = '#42586a';
                } else if (b.type > 4) {
                    ctx.fillStyle = '#384d5d';
                } else {
                    ctx.fillStyle = b.type === 3 ? '#344859' : '#2b3b48';
                }

                ctx.fill('evenodd');
            }
        }

        ctx.strokeStyle = scale > 0.717 ? '#455b58' : '#405251';
        ctx.lineWidth = 1.77;
        paint.walk(ctx, x, z, w, l);
        paint.railway(ctx, x, z, w, l);

        if (detail) {
            streets(ctx, x, z, w, l, scale);
        } else {
            for (let pass = 0; pass < 3; pass++) {
                for (const road of roads) {
                    if (pass === 2 && !road.bridge) {
                        continue;
                    }

                    ctx.beginPath();
                    way(ctx, road.rows);

                    if (pass) {
                        ctx.strokeStyle = road.dirt ? '#625d51' : ink[road.rank];
                    } else {
                        ctx.strokeStyle = '#0d1926';
                    }

                    let selectedLineWidth;

                    if (pass) {
                        selectedLineWidth = road.rank > 1 ? 2.36 : 0.77;
                    } else {
                        selectedLineWidth = 5.54;
                    }

                    ctx.lineWidth = road.width + selectedLineWidth;
                    ctx.stroke();
                }
            }
        }

        ctx.setLineDash([20, 13]);
        ctx.lineWidth = 2.48;
        ctx.strokeStyle = '#85a7b479';
        paint.border(ctx, x, z, w, l);
        ctx.setLineDash([]);
    };

    const overview = () => {
        const buffer = document.createElement('canvas');
        buffer.width = 4096;
        buffer.height = Math.ceil(box.height * range);
        const g = buffer.getContext('2d', {alpha: false});
        g.scale(range, range);
        g.translate(-box.left, -box.top);
        base(g, box.x, box.z, box.width * 0.5 + 4, box.height * 0.5 + 4, 0);
        return buffer;
    };

    const draw = (ctx, focus, scale, width, height) => {
        paint ??= mapPaths();

        if (focus && scale >= 0.361) {
            base(
                ctx,
                focus.x,
                focus.z,
                (width * 0.5) / scale + 18,
                (height * 0.5) / scale + 18,
                scale,
            );

            return;
        }

        layer ??= overview();
        ctx.drawImage(layer, box.left, box.top, box.width, layer.height / range);
    };

    // keep the number clickable when the bounding box is centred in a courtyard or an arch
    const houseLabels = new Map();

    const placeNumber = building => {
        if (cityData.houseAt(building.x, building.z) === building) {
            return building;
        }

        let label;
        let longest = 0;

        forEachFootprintEdge(building.loops[0], (x, z, u, v, length, c, s) => {
            if (length <= longest) {
                return;
            }

            for (const inset of [5.5, -5.5, 2.5, -2.5]) {
                const px = (x + u) / 2 - s * inset;
                const pz = (z + v) / 2 + c * inset;

                if (cityData.houseAt(px, pz) === building) {
                    label = {x: px, z: pz, number: building.number, id: building.id};
                    longest = length;
                    break;
                }
            }
        });

        return label;
    };

    const labels = (focus, width, height, scale, show) => {
        const d = (Math.hypot(width, height) * 0.5) / scale;

        registry.around(focus.x, focus.z, d, 'facade', b => {
            if (b.number && b.l * scale > 7 && b.w * scale > 11) {
                if (!houseLabels.has(b.id)) {
                    houseLabels.set(b.id, placeNumber(b));
                }

                const label = houseLabels.get(b.id);

                if (label) {
                    show(label);
                }
            }
        });
    };

    return (saved = {box, draw, names, labels});
};
