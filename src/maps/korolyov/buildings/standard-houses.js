import * as T from 'three';

import {createStagedTask} from '../../../core/staged-task.js';
import {standard, createCanvasTexture} from '../../../engine/geometry/primitives.js';
import {createSectors, createSectorDisplay} from '../../../engine/geometry/sectors.js';
import {applyCityLighting} from '../../../engine/lighting/materials.js';

import {forEachFootprintEdge, customBuildingIds} from './footprints.js';

// one atlas shared by walls, pitched roofs, blind gables and loggias
const wallAtlas = world => {
    const n = 512;

    return createCanvasTexture(4 * n, 7 * n, ctx => {
        const tiles = [
            world.quarters,
            world.dachas,
            [world.heritage, world.heritage, world.towers, world.towers],
            [world.materialSheets, world.materialSheets, world.materialSheets, world.industrial],
            [world.industrial, world.industrial, world.industrial, world.heritage],
            world.cabinwood,
            world.lowrise,
        ];

        const indices = [
            [0, 1, 2, 3],
            [0, 1, 2, 3],
            [0, 3, 2, 0],
            [0, 1, 2, 3],
            [0, 1, 2, 1],
            [0, 1, 2, 3],
            [0, 1, 2, 3],
        ];

        for (let i = 0; i < tiles.length * 4; i++) {
            const row = Math.floor(i / 4);
            const a = i % 4;
            const t = indices[row][a];
            const image = tiles[row][a] || tiles[row];

            if (i === 14) {
                const {width: w1, height: h1} = world.facing;

                ctx.drawImage(
                    world.facing,
                    w1 * 0.675,
                    h1 * 0.008,
                    w1 * 0.318,
                    h1 * 0.318,
                    a * n,
                    row * n,
                    n,
                    n,
                );

                continue;
            }

            const x = image.width * 0.5,
                y = image.height * 0.5;

            ctx.drawImage(
                image,
                (t % 2) * x + 2,
                Math.floor(t / 2) * y + 2,
                x - 4,
                y - 4,
                a * n,
                row * n,
                n,
                n,
            );
        }
    });
};

const envelope = w => {
    const map = wallAtlas(w);

    const material = applyCityLighting(
        w,
        standard(0xff_ff_ff, 0.058, 0.761, {map, side: T.FrontSide}),
        'facades',
    );

    const stock = material.onBeforeCompile;

    material.onBeforeCompile = (p, r) => {
        stock(p, r);

        p.vertexShader = `attribute vec4 parcel;varying vec4 vParcel;\n${p.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\nvParcel=parcel;',
        )}`;

        p.fragmentShader = `
      varying vec4 vParcel;
      float hashHome(vec2 id){
        vec3 a=fract(vec3(id.xyx)*vec3(.1324,.1457,.1697));
        a+=dot(a,a.zyx+19.36);
        return fract((a.y+a.z)*a.x);
      }
    ${p.fragmentShader
        .replace(
            '#include <map_fragment>',
            `
      float k=floor(vParcel.x+.01);
      float seed=vParcel.y;
      float rel=vParcel.z;
      float cornice=vParcel.w;
      float roof=step(.49,fract(vParcel.x+.01));
      vec2 at=vMapUv;
      vec2 scale=vec2(.25,1./7.);
      vec2 anchor=vec2(mod(k,4.),6.-floor(k*.25));
      vec2 sampleAt=(anchor+.004+fract(at)*.992)*scale;
      vec3 wall=textureGrad(map,sampleAt,dFdx(at)*scale,dFdy(at)*scale).rgb;
      float home=1.-step(3.5,k);
      float cottage=step(23.5,k);
      float country=step(3.5,k)*(1.-step(7.5,k))+cottage;
      float modern=step(9.5,k)*(1.-step(11.5,k));
      float factory=step(16.5,k)*(1.-step(18.5,k));
      float opaque=step(11.5,k)*(1.-step(16.5,k))+step(19.5,k)-cottage;
      vec2 units=k<3.5?vec2(4.):k<7.5||k>23.5?vec2(2.):k>10.5&&k<11.5?vec2(8.,5.):
        k>9.5&&k<10.5?vec2(6.,5.):k>16.5&&k<17.5?vec2(5.,4.):k>17.5&&k<18.5?vec2(2.,1.):vec2(4.);
      vec2 cell=at*units;
      vec2 windowAt=fract(cell);
      float room=hashHome(floor(cell)+vec2(seed*79.319,seed*861.1));
      float bay=hashHome(vec2(floor(cell.x),seed*58.3));
      float grime=hashHome(floor(at)+seed*189.);
      float luma=dot(wall,vec3(.29,.632,.078));
      float reflection=1.-smoothstep(.068,.237,luma);
      vec2 edge=abs(windowAt-vec2(.5,.511));
      float broad=1.-smoothstep(.21,.464,edge.x);
      float sides=1.-smoothstep(.151+.081*cottage,.182+.103*cottage,edge.x);
      float cut=1.-smoothstep(.258,.347,edge.y);
      float aperture=mix(broad,mix(.478,1.,sides),country)*cut;
      aperture=mix(aperture,1.,max(modern,factory));
      float pane=aperture*reflection*(1.-opaque);
      float glass=clamp(pane+modern*.41,0.,1.);
      float shade=.331+.659*smoothstep(-.468,3.54,rel);
      shade*=.795+.205*smoothstep(.04,.75,cornice);
      float tones=mix(.875,1.197,fract(seed*9.137));
      vec3 tint=mix(vec3(.768,.908,1.039),vec3(1.11,.961,.835),fract(seed*17.));
      vec3 masonry=mix(wall,luma*vec3(1.035,1.,.921),.227*home);
      // a gable and its house use the same facing, including the dark fired brick
      if(k==12.&&fract(vParcel.x)>.18)masonry*=vec3(.317,.588,.813);
      if(k==13.&&fract(vParcel.x)>.11)masonry*=vec3(.837,.81,.839);
      masonry=mix(masonry,mix(luma*vec3(.861,1.037,1.044),masonry,.778),country*step(.43,seed));
      masonry*=mix(vec3(1.),tint,1.-pane)*tones*(.926+bay*.053+.08*grime);
      float crown=step(21.5,k)*roof;
      // folded sheet roofs range from weathered zinc to oxblood, with narrow standing seams
      float seam=abs(fract(at.x*6.)-.5);
      vec3 tin=mix(vec3(.36,.617,.587),vec3(1.,.55,.31),smoothstep(.61,.63,seed));
      tin=mix(tin,vec3(.362,.485,.662),step(seed,.288));
      tin=mix(tin,vec3(.397,.436,.466),step(.79,fract(seed*7.)));
      float folded=(1.-smoothstep(.007,.036,seam))*(1.-smoothstep(.058,.136,fwidth(at.x)));
      masonry=mix(masonry,(luma+.046)*tin*(.92-.259*folded),crown);
      masonry=mix(masonry,vec3(.85,.96,1.15)*wall*(.65+.54*room),glass);
      float band=step(11.5,k)*(1.-step(16.5,k))*step(.4,rel)*(1.-roof);
      masonry*=1.-.161*band*(1.-smoothstep(.0,.149,abs(mod(rel,3.06)-.151)));
      float base=1.-smoothstep(.292,.369,rel);
      masonry=mix(masonry,vec3(.072,.071,.074)+wall*.183,base*(1.-roof));
      diffuseColor.rgb=masonry*mix(shade,1.,roof);
      float houseGlow=smoothstep(.676,.763,room)*(.627+.329*bay);
      float curtains=.573+.293*fract(room*7.85)+.127*smoothstep(.568,.758,fract(cell.x*16.));
      vec3 bulb=mix(vec3(.447,.706,.996),vec3(1.,.546,.184),smoothstep(.07,.38,fract(room*23.4)));
      vec3 glow=bulb*curtains*houseGlow*pane*(.81+.34*wall.b)*smoothstep(.087,.54,rel);
      glow+=smoothstep(.137,.39,wall.r-wall.b)*wall*1.04*modern;
      glow+=masonry*vec3(.29,.16,.07)*(1.-smoothstep(1.,9.,rel))*(.2+.65*bay)*(1.-roof);
    `,
        )
        .replace(
            '#include <roughnessmap_fragment>',
            `
      #include <roughnessmap_fragment>
      roughnessFactor=mix(roughnessFactor,.218,glass);
    `,
        )
        .replace(
            '#include <opaque_fragment>',
            `
      vec3 viewRay=normalize(vViewPosition);
      vec3 refl=reflect(-viewRay,normal);
      float fres=pow(max(0.,1.-abs(dot(viewRay,normal))),2.4);
      float sky=smoothstep(-.264,.76,refl.y);
      outgoingLight+=glass*(.25+.75*sky)*(.015+.061*fres+.034*modern)*vec3(.371,.594,.883);
      outgoingLight+=glow*.007;
      #include <opaque_fragment>
    `,
        )}`;
    };

    return material;
};

const style = building => {
    const {type, seed, levels, plot, street} = building;

    if (building.id === 9150 || building.id === 9183) {
        return 12;
    }

    if (building.id === 9180) {
        return 13;
    }

    if (
        type === 1 &&
        ((building.id >= 2343 && building.id <= 2347) || building.id === 2593 || seed < 0.489)
    ) {
        return 14;
    }

    if (type === 2) {
        // reserve log walls and carved casings for surveyed wooden houses and the museums
        if (building.id === 5139) {
            return 13;
        }

        if (building.id === 6061) {
            return 5;
        }

        if (building.id === 8446) {
            return 4;
        }

        if (building.flags & 8) {
            if (seed < 0.31) {
                return 4;
            }

            return seed < 0.667 ? 5 : 7;
        }

        if (building.flags & 4) {
            if (seed < 0.324) {
                return 26;
            }

            return seed < 0.774 ? 24 : 27;
        }

        if (seed < 0.154 && plot < 174) {
            return 6;
        }

        return 24 + (Math.floor(seed * 437.27) % 4);
    }

    if (type === 3) {
        if (
            levels <= 4 &&
            /Циолковского|Карла Маркса|Победы|Калинина|Фрунзе|Октябрьская|Ленина/.test(street)
        ) {
            if (seed < 0.39) {
                return 8;
            }

            return seed < 0.72 ? 9 : 1;
        }

        if (levels > 17) {
            return seed > 0.51 ? 10 : 3;
        }

        if (levels >= 12) {
            if (seed < 0.24) {
                return 0;
            }

            if (seed < 0.43) {
                return 3;
            }

            return seed < 0.83 ? 2 : 10;
        }

        if (levels > 5) {
            if (seed < 0.58) {
                return 0;
            }

            return seed < 0.88 ? 2 : 3;
        }

        if (seed < 0.607) {
            return 1;
        }

        if (seed < 0.91) {
            return 0;
        }

        return seed < 0.97 ? 9 : 19;
    }

    if (building.id === 3) {
        return 11;
    }

    if (type === 4 && levels > 1 && plot > 385) {
        return levels > 4 && seed > 0.618 ? 11 : 17;
    }

    if (type === 4) {
        if (seed < 0.352) {
            return 17;
        }

        if (seed < 0.62) {
            return 18;
        }

        return seed > 0.836 ? 12 : 15;
    }

    if (type === 5) {
        if (seed < 0.29) {
            return 10;
        }

        return seed < 0.594 ? 13 : 11;
    }

    if (type === 6) {
        if (seed < 0.541) {
            return 11;
        }

        return seed < 0.77 ? 10 : 0;
    }

    if (type === 7) {
        if (building.id === 1629) {
            return 13;
        }

        if (building.id === 3890) {
            return 13;
        }

        if (building.id === 5119) {
            return 11;
        }

        if (seed < 0.346) {
            return 0;
        }

        return seed < 0.715 ? 1 : 9;
    }

    if (type === 8) {
        return seed > 0.635 ? 13 : 12;
    }

    if (type === 10) {
        return 13;
    }

    if (seed < 0.414) {
        return 15;
    }

    return seed > 0.67 ? 12 : 16;
};

const blank = (building, k) => {
    if (k >= 24) {
        if (k === 26) {
            return 12.23;
        }

        return k === 24 ? 13.16 : 13;
    }

    if (k === 6 || k === 1 || k === 3 || k === 18 || k === 19) {
        return k === 1 ? 13 : 12;
    }

    if (k === 4 || k === 5 || k === 7) {
        return k === 4 ? 20 : 21;
    }

    if (k === 10 || k === 11 || k === 17) {
        return 15;
    }

    if (k === 0 || k === 2 || k === 8 || k === 9) {
        return building.seed < 0.8 ? 13 : 15;
    }

    return k;
};

const count = k => {
    if (k < 4) {
        return [4, 4];
    }

    if (k < 8 || k >= 24) {
        return [2, 2];
    }

    if (k === 10) {
        return [6, 5];
    }

    if (k === 11) {
        return [8, 5];
    }

    if (k === 17) {
        return [5, 4];
    }

    if (k === 18) {
        return [2, 1];
    }

    return [4, 4];
};

// the openings used by the collision mesh also cut away the render mesh
const elevate = (batch, building, land) => {
    const {vertex, quad, index} = batch;
    const {seed, height: h, loops} = building;

    const k = style(building),
        solid = blank(building, k),
        top = building.y + h;

    const floor = Math.max(2.15, (h - 0.376) / building.levels);

    let span;

    if (building.type === 7) {
        span = 3.77;
    } else if (building.type === 2) {
        span = 3.174;
    } else if (k === 11) {
        span = 2.176;
    } else if (k === 17) {
        span = 2.14;
    } else {
        span = k === 18 ? 6.48 : 3.376;
    }

    const raised = building.open ? Math.min(h, 4.31) : 0;
    building.tile = k;
    building.floorHeight = floor;

    const wall = (x, z, l, c, s, i, loop) => {
        const tall = building.type === 3 && building.levels > 2;

        const blind =
            tall &&
            building.l < 24 &&
            l < building.l * 1.1 &&
            building.w > building.l * 2.39 &&
            Math.abs(c * building.c + s * building.s) < 0.439 &&
            k !== 10 &&
            k !== 3;

        const t = blind || l < 1.938 ? solid : k;
        const [nx, ny] = count(t);
        const closed = (t >= 12 && t <= 16) || (t >= 20 && t < 24);
        const n = Math.max(Math.round(l / span), 1);
        const dx = l / n;
        let uScale;

        if (closed) {
            if (t === 15) {
                uScale = 0.178;
            } else {
                uScale = t === 14 ? 0.491 : 0.328;
            }
        } else {
            uScale = 1 / (dx * nx);
        }

        let vScale;

        if (closed) {
            if (t === 15) {
                vScale = 0.194;
            } else {
                vScale = t === 14 ? 0.693 : 0.327;
            }
        } else {
            vScale = 1 / (floor * ny);
        }

        const off = t === 0 || t === 2 || t === 3 ? 0 : Math.floor(seed * nx) / nx;
        const phase = closed ? 0 : Math.floor(seed * ny) / ny;
        const cuts = building.open?.get(loop === loops[0] ? i : -2 - i);

        const min = Math.min(
            -0.84,
            land(x, z) - building.y - 0.57,
            land(x + l * c, z + l * s) - building.y - 0.57,
        );

        const point = (d, v, r = 0, pointNx = s, nz = -c, along = d) =>
            vertex(
                x + c * d + s * r,
                building.y + v,
                z + s * d - c * r,
                pointNx,
                0,
                nz,
                along * uScale + off,
                (v - 0.337) * vScale + phase,
                t,
                seed,
                v,
                h - v,
            );

        const side = (a, bottom, end, sideTop, out = 0) => {
            if (end - a > 0.01 && sideTop - bottom > 0.012) {
                quad(
                    point(a, bottom, out),
                    point(a, sideTop, out),
                    point(end, bottom, out),
                    point(end, sideTop, out),
                );
            }
        };

        let from = 0;

        if (cuts) {
            for (let j = 0; j < cuts.length; j += 2) {
                side(from, min, cuts[j], h);
                side(cuts[j], raised, cuts[j + 1], h);
                from = cuts[j + 1];
            }
        }

        side(from, min, l, h);

        if (!tall || n < 3 || !(t === 0 || t === 2 || t === 3)) {
            return;
        }

        const out = t === 3 ? 0.457 : 0.669;
        const m = Math.max(floor + 0.332, cuts ? raised : 0);

        for (let j = t === 3 ? 2 : 1; j < n; j += 4) {
            const a = dx * j + 0.011,
                d = Math.min(l, dx * (j + (t === 2 ? 2 : 1))) - 0.011;

            side(a, m, d, h, out);

            quad(
                point(a, m, 0, -c, -s, a + 0.14),
                point(a, h, 0, -c, -s, a + 0.14),
                point(a, m, out, -c, -s),
                point(a, h, out, -c, -s),
            );

            quad(
                point(d, m, out, c, s),
                point(d, h, out, c, s),
                point(d, m, 0, c, s, d - 0.14),
                point(d, h, 0, c, s, d - 0.14),
            );

            const rim = (u, v, r, normal) =>
                vertex(
                    x + c * u + s * r,
                    building.y + v,
                    z + s * u - c * r,
                    0,
                    normal,
                    0,
                    u * 0.14,
                    r * 0.238,
                    15.5,
                    seed,
                    v,
                    h - v,
                );

            quad(rim(a, m, 0, -1), rim(a, m, out, -1), rim(d, m, 0, -1), rim(d, m, out, -1));
            quad(rim(a, h, out, 1), rim(a, h, 0, 1), rim(d, h, out, 1), rim(d, h, 0, 1));
        }
    };

    if (building.type !== 9) {
        for (const ring of loops) {
            forEachFootprintEdge(ring, (x, z, u, v, l, c, s, i) => wall(x, z, l, c, s, i, ring));
        }
    }

    const flat = (y, normal) => {
        const tv = (x, z) => vertex(x, y, z, 0, normal, 0, x * 0.112, z * 0.112, 15.5, seed, h, 0);
        const ids = [];

        const contours = loops.map(ring => {
            const points = [];

            for (let i = 0; i < ring.length; i += 2) {
                const x = ring[i] * 0.1,
                    z = ring[i + 1] * 0.1;

                points.push(new T.Vector2(x, z));
                ids.push(tv(x, z));
            }

            return points;
        });

        for (const [a, b, c] of T.ShapeUtils.triangulateShape(contours[0], contours.slice(1))) {
            if (normal > 0) {
                index.push(ids[a], ids[c], ids[b]);
            } else {
                index.push(ids[a], ids[b], ids[c]);
            }
        }
    };

    if (raised || building.type === 9) {
        flat(building.type === 9 ? top - 0.162 : building.y + raised, -1);
    }

    if (!building.roof) {
        flat(top, 1);
        return;
    }

    const {x, z, c, s} = building;
    const w = building.w * 0.5;
    const l = building.l * 0.5;
    const rise = Math.min(building.type === 2 ? 4.63 : 3.4, l * (0.448 + seed * 0.25));
    const hip = building.roof === 3 ? Math.min(w, l * 0.79) : 0;
    const cover = (seed > 0.84 ? 23 : 22) + 0.5;
    const e = 0.263;

    const at = (u, v, y, nx, ny, nz, p, q, tile = cover) => {
        const m = 1 / Math.hypot(nx, ny, nz);

        return vertex(
            x + u * c - v * s,
            top + y,
            z + u * s + v * c,
            m * (nx * c - nz * s),
            m * ny,
            m * (nx * s + nz * c),
            p * 0.273,
            q * 0.321,
            tile,
            seed,
            h + y,
            0,
        );
    };

    for (const sign of [-1, 1]) {
        const face = (u, v, y) => at(u, sign * v, y, 0, l, sign * rise, u, v);
        const a = face(-w - e, l + e, (-rise * e) / l);
        const d = face(w + e, l + e, (-rise * e) / l);

        const b0 = face(-w + hip, 0, rise),
            c0 = face(w - hip, 0, rise);

        if (sign > 0) {
            quad(a, d, b0, c0);
        } else {
            quad(d, a, c0, b0);
        }

        const end = (u, v, y) =>
            at(sign * u, v, y, sign * rise, hip, 0, v, hip ? u : y, hip ? cover : solid);

        const p = end(w + (hip ? e : 0), -l - (hip ? e : 0), hip ? (-rise * e) / l : 0);
        const q = end(w + (hip ? e : 0), l + (hip ? e : 0), hip ? (-rise * e) / l : 0);
        const peak = end(w - hip, 0, rise);

        if (sign > 0) {
            index.push(q, p, peak);
        } else {
            index.push(p, q, peak);
        }
    }
};

export const prepareBuildingGeometry = createStagedTask(function* (cityData) {
    const homes = createSectors(387, {parcel: 4});

    for (const b of cityData.architecture) {
        if (b.id % 840 === 0) {
            yield;
        }

        if (!b.platform && !customBuildingIds.has(b.id)) {
            homes.add(b.x, b.z, batch => elevate(batch, b, cityData.land));
        }
    }

    return yield* homes.finish.steps();
});

export const buildBuildings = (world, cityData) =>
    createSectorDisplay(
        world,
        world.decor,
        prepareBuildingGeometry(cityData),
        envelope(world),
        1471,
        true,
    );
