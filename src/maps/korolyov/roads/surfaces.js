import * as T from 'three';

import {
    buildFuelForecourtPaving,
    fuelForecourtShader,
} from '../../../city/infrastructure/fuel-stations/forecourt-paving.js';
import {buildBusStopPlatforms} from '../../../city/roads/bus-stop-platforms.js';
import {createDroppedKerbs} from '../../../city/roads/dropped-kerbs.js';
import {hasGrassVerge} from '../../../city/roads/grass-verges.js';
import {pavingShaderSource} from '../../../city/roads/paving-shader.js';
import {
    addSpeedTableMeshes,
    hasRaisedCrossing,
    speedTableShaderSource,
} from '../../../city/roads/speed-tables.js';
import {createStagedTask} from '../../../core/staged-task.js';
import {standard} from '../../../engine/geometry/primitives.js';
import {createSectors, createSectorDisplay} from '../../../engine/geometry/sectors.js';
import {applyCityLighting} from '../../../engine/lighting/materials.js';
import {getRoadGrainShader, applyRoadWear} from '../../../engine/materials/road-wear.js';
import {buildDrivewaySurfaces, buildCourtyardPaving} from '../buildings/courtyard-layout.js';
import {FOREST_WALK_CROSSING} from '../parks/greenway/crossing-access.js';
import {getGreenwayRavineCoordinates} from '../parks/greenway/ravine-terrain.js';
import {getRoadVergeWidth} from '../terrain/land-cover.js';
import {forEachSurveySegment} from '../terrain/rasterization.js';

import {paintJunctionApproaches} from './approach-markings.js';
import {buildApproachWalls} from './bolshevo-approaches.js';
import {sampleBolshevoDeck, buildBolshevoDeckSection} from './bolshevo-viaduct-deck.js';
import {getVergeSamples, paintParkingAccess} from './kerbside-parking.js';
import {paintLaneControlLines} from './lane-markings.js';

const roadPaint = world => {
    const material = world.roadMat,
        stock = material.onBeforeCompile;

    material.side = T.DoubleSide;
    material.customProgramCacheKey = () => `science-streets-${world.quality}`;

    material.onBeforeCompile = (shader, renderer) => {
        stock(shader, renderer);
        applyRoadWear(world, shader);

        shader.vertexShader = `attribute vec4 street,profile;varying vec4 vStreet,vProfile;\n${shader.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\nvStreet=street;vProfile=profile;',
        )}`;

        shader.fragmentShader = `varying vec4 vStreet,vProfile;\n${shader.fragmentShader.replace(
            '#include <map_fragment>',
            `
        #include <map_fragment>
        float edge=vStreet.z;
        float course=vStreet.y;
        float radius=abs(vStreet.x),outer=edge-radius;
        float lane=vProfile.y;
        bool express=vProfile.w>27.;
        bool guided=vProfile.w>12.;
        float rank=vProfile.w-(express?32.:guided?16.:0.);
        bool widening=vProfile.z< -61.9&&vProfile.z> -77.;
        bool both=vProfile.z> -68.;
        float shoulder=widening?(both?-62.:-70.)-vProfile.z:0.;
        outer+=shoulder;
        float margin=(2.*edge-lane*floor(2.*edge/lane+.03))*.5;
        if(vProfile.z< -79.&&vProfile.z> -82.)margin=.5;
        float junction=express?86.:min(vStreet.w,vProfile.x);
        float aa=clamp(fwidth(vStreet.x)*.69,.019,.423);
        float aaV=clamp(fwidth(course)*.57,.026,.642);
        float marks=smoothstep(.331,2.77,junction);
        float laneAt=vStreet.x+edge-margin+(both?0.:shoulder);
        float offset=abs(mod(laneAt,lane)-.5*lane);
        float center=abs(vStreet.x-vProfile.z);
        ${getRoadGrainShader(world, 'vec2(laneAt,course)', 'mix(4.,outer,marks)', '0.', 'lane')}
        vec3 chip=texture2D(map,vMapUv*5.31).rgb;
        float dirt=texture2D(map,vMapUv*.21).g;
        float mottling=.729+1.068*chip.r+.886*dirt;
        float tyre=1.-smoothstep(.119,.554,abs(offset-.79)+.053*sin(course*.461));
        float yard=1.-step(.5,abs(vProfile.z+55.));
        float rut=tyre*(.157-.119*yard);
        float edgeDust=1.-smoothstep(.05,1.016,outer);
        float seam=abs(mod(course+sin(vStreet.x*.413+3.)*.076,33.3)-7.47);
        float joint=1.-smoothstep(.014,.036+aaV,seam);
        vec3 worn=diffuseColor.rgb*mottling*(1.-rut*marks-.159*edgeDust*marks-.136*joint);
        float laneEdge=1.-smoothstep(.075,.118+aa,abs(outer-margin));
        if(express&&vStreet.x>0.){
          float opening=1.-smoothstep(-.048,.437,vStreet.w);
          float dashed=1.-smoothstep(.87,.971+aaV,abs(mod(course,3.8)-1.9));
          laneEdge*=mix(1.,dashed,opening);
        }
        float dash=(1.-smoothstep(.054,.092+aa,.5*lane-offset))*(1.-smoothstep(1.37,1.44+aaV,abs(mod(course,8.5)-3.72)));
        float centreDash=abs(mod(course,7.26)-3.6);
        float divider=1.-smoothstep(.061,.083+aa,abs(center-step(6.6,edge)*.154));
        divider*=max(step(2.5,rank),max(step(6.6,edge),1.-smoothstep(1.39,1.55+aaV,centreDash)));
        float lanePaint=max(divider,dash*smoothstep(.427,.68,center))*smoothstep(.61,.889,outer);
        float stripe=max(lanePaint,laneEdge*step(1.75,rank))*marks*step(1.25,rank);
        float arrows=(1.-smoothstep(.067,.091+aa,offset))*(1.-smoothstep(1.271,1.36+aaV,abs(junction-15.67)));
        float towards=mix(vProfile.x,vStreet.w,step(vStreet.x,vProfile.z));
        float dy=towards-13.47;
        float tip=(1.-smoothstep(.061,.098+aa,offset-.379*dy))*(1.-smoothstep(.66,.723+aaV,abs(dy-.65)));
        if(!guided)stripe=max(stripe,max(tip,arrows*(1.-step(16.99,towards)))*step(2.5,rank)*step(5.5,edge));
        if(vProfile.z< -90.){
          float t=clamp(-vProfile.z-144.,0.,1.);
          float f=smoothstep(.054,.971,t);
          float target=rank>7.5?3.958:rank>6.5?1.884:2.897;
          float island=radius-mix(target,edge-margin,f);
          float chevron=abs(mod(mix(20.3,36.64,step(9.,edge))*(1.-t)+radius,3.83)-1.915);
          float hatched=(1.-smoothstep(.41,.498+aaV,chevron))*smoothstep(.095,.162,island)*smoothstep(.37,.496,outer);
          float brink=1.-smoothstep(.072,.129+aa,abs(island));
          stripe=max(max(brink,hatched),max(stripe*smoothstep(.814,1.,t),laneEdge));
          if(rank>7.5)stripe=max(stripe,1.-smoothstep(.064,.096+aa,abs(radius-.154*f)));
        }
        if(widening&&shoulder>.03){
          float beyond=(both?radius:vStreet.x+shoulder)-(edge-margin);
          float extent=(both?1.:2.)*shoulder;
          float line=abs(mod(course+beyond,3.8)-1.9);
          float hatch=(1.-smoothstep(.148,.187+aaV,line))*smoothstep(.11,.38,beyond)
            *(1.-smoothstep(2.16,3.32,extent))*smoothstep(.5,.8,outer);
          stripe=max(stripe,hatch*.914);
        }
        float manhole=length(vec2(outer-1.42,mod(course+11.,57.12)-23.4));
        float lid=express?0.:(1.-smoothstep(.31,.38+aa,manhole))*marks*step(.5,rank);
        float groove=(1.-smoothstep(.014,.023+aa,abs(manhole-.283)));
        vec3 iron=vec3(.039,.039,.037)+.221*chip-.029*groove;
        worn=mix(worn,iron,lid);
        float wearFactor=smoothstep(.062,.175,chip.r+.026*sin(course*2.7));
        vec3 ink=mix(vec3(.476,.473,.431),vec3(.628,.629,.596),wearFactor);
        if(rank>6.5){
          float fresh=1.-smoothstep(.068,.935,-vProfile.z-144.);
          float along=step(radius,.32);
          ink=mix(ink,vec3(1.,.559,.033),fresh*along*step(7.5,rank));
          worn*=1.-.232*fresh;
        }else if(rank>4.5){
          float yellow=1.-smoothstep(.059,.086+aa,radius);
          float rim=1.-smoothstep(.045,.094+aa,abs(outer-.19));
          stripe=max(rim*.677,yellow*step(5.5,rank));
          ink=mix(ink,vec3(1.,.564,.031),yellow);
          worn*=.733+.188*edgeDust;
        }
        worn=mix(worn,ink,(.629+.316*wearFactor)*stripe*(1.-smoothstep(125.,295.,length(vViewPosition))));
        vec3 earth=vec3(.22,.136,.069)*(.684+chip.g*1.75+1.37*dirt)*(1.-.39*tyre);
        if(rank< -2.5){
          vec2 uv=vec2(vStreet.x,course);
          float broad=texture2D(map,uv*.024).g;
          float grit=texture2D(map,uv*.218).r;
          float scrape=uv.y+1.47*sin(uv.x*.19+2.38*broad)+.618*cos(uv.y*.37+uv.x*.27);
          float rutDepth=abs(abs(mod(scrape,9.54)-4.77)-1.12);
          float tracks=1.-smoothstep(.064,.284+aaV,rutDepth+.072*cos(uv.x*23.));
          vec3 soil=mix(vec3(.235,.116,.048),vec3(.497,.289,.139),smoothstep(.018,.193,broad+grit*.74));
          earth=soil*(.675+1.037*dirt+1.476*chip.r+.73*grit)*(1.-.31*tracks*smoothstep(.04,.137,grit+broad));
        }else if(rank< -1.5){
          float track=vStreet.x+.784*sin(course*.259+1.732)+.669*cos(vStreet.x*.52+course*.211)+.091*dirt;
          float roll=abs(abs(mod(track,7.162)-3.581)-.967);
          float broad=texture2D(map,vec2(vStreet.x,course)*.023).r;
          float stone=texture2D(map,vec2(vStreet.x,course)*.139).g;
          float tread=1.-smoothstep(.078,.262+aa,roll+.074*cos(33.*course));
          float clay=clamp(7.68*stone+4.213*broad,.21,1.346);
          earth*=clay*(1.-(.384+.557*smoothstep(.024,.218,stone))*(tread*.281+.166*(1.-smoothstep(.058,.569+aa,roll))));
          earth=mix(earth,worn*vec3(1.37,1.14,.91),.342+.331*smoothstep(.04,.18,stone));
        }
        float sheltered=1.-smoothstep(.764,1.176,abs(vProfile.z-24.));
        ${fuelForecourtShader}
        diffuseColor.rgb=rank<-.5?earth:worn*(1.-.263*sheltered);
      `,
        )}`;
    };
};

const edgeOffsets = road => {
    const out = [];

    for (const {node, d} of road.crosses) {
        if (node.edges.length < 3) {
            continue;
        }

        let r = 0;
        const a = road.at(d);

        for (const entry of node.joins) {
            if (entry.road === road || entry.road.rank < road.rank - 1) {
                continue;
            }

            const b = entry.road.at(entry.d);
            const sin = Math.abs(a.s * b.c - a.c * b.s);

            if (sin < 0.18) {
                continue;
            }

            r = Math.max(r, Math.min(18, entry.road.half / sin));
        }

        if (r) {
            out.push({d, r});
        }
    }

    return out;
};

// test the inner part of a pavement, including forks on a rising approach
// roads passing above or below the pavement must keep their own kerbs
const acrossRoad = (data, a, b, offset, sidewalk) => {
    const k = offset + Math.sign(offset) * sidewalk * 0.5;

    const p = a.x + a.c * k,
        q = a.z + a.s * k;

    const dx = b.x + b.c * k - p,
        dz = b.z + b.s * k - q;

    const x = p + dx * 0.5;
    const z = q + dz * 0.5;
    const level = (a.lift + b.lift) * 0.5;
    const margin = Math.max(-0.112, sidewalk * 0.5 - 0.248);

    for (const seg of data.site.at(x, z)) {
        if (seg.p === a || Math.abs((seg.p.lift + seg.q.lift) * 0.5 - level) > 1.24) {
            continue;
        }

        const radius = seg.path.half + margin;

        const {rx} = seg,
            {rz} = seg;

        const u = x - seg.p.x,
            v = z - seg.p.z;

        const t = u * rx + v * rz;
        const f = u * rz - v * rx;
        const ef = (dx * rz - dz * rx) * 0.383;

        if (Math.abs(f) > radius + Math.abs(ef)) {
            continue;
        }

        const et = (dx * rx + dz * rz) * 0.383;

        if (t < -radius - Math.abs(et) || t > seg.l + radius + Math.abs(et)) {
            continue;
        }

        const r2 = radius * radius;

        for (let i = -1; i <= 1; i++) {
            const along = t + i * et,
                dist = Math.max(0, -along, along - seg.l);

            if ((f + i * ef) ** 2 + dist * dist < r2) {
                return true;
            }
        }
    }

    return false;
};

const offsetKerb = (p, offset) =>
    offset ? {...p, x: p.x + p.c * offset, z: p.z + p.s * offset} : p;

// the centre line stops at side roads and there are no painted shoulders on these streets
const rank = road => {
    if (road.dirt) {
        return -1;
    }

    if (road.centerLines || road.id === 2302 || road.id === 2367) {
        return 1;
    }

    if (
        road.id === 571 ||
        road.id === 1830 ||
        road.id === 1831 ||
        road.id === 2161 ||
        road.id === 2222
    ) {
        return 1.5;
    }

    if (road.diversion) {
        return road.oneWay ? 5 : 6;
    }

    if (road.taper?.works) {
        return road.oneWay ? 7 : 8;
    }

    return road.rank;
};

const level = road => (road.dirt ? -0.016 : 0.0028 * road.rank);

// adjacent graded strips meet on the same bisector even at a tight turn
const gradedPathEdge = (xy, i, c, s) => {
    if (i === 0 || i + 3 >= xy.length) {
        return [c, s];
    }

    const x = xy[i],
        z = xy[i + 1];

    const p = Math.hypot(x - xy[i - 2], z - xy[i - 1]);
    const q = Math.hypot(xy[i + 2] - x, xy[i + 3] - z);

    if (Math.min(p, q) < 0.8) {
        return [c, s];
    }

    const a = (xy[i - 1] - z) / p,
        b = (x - xy[i - 2]) / p;

    const u = (z - xy[i + 3]) / q,
        v = (xy[i + 2] - x) / q;

    const k = 1 + a * u + b * v;
    return k < 0.559 ? [c, s] : [(a + u) / k, (b + v) / k];
};

const ribbons = function* (cityData) {
    const {plan, land} = cityData;
    const kerbs = createDroppedKerbs();
    cityData.kerbs = kerbs;

    const road = createSectors(403, {street: 4, profile: 4}),
        walk = createSectors(312, {pigment: 3});

    const markings = createSectors(309, {pigment: 3});
    const bridge = createSectors(344, {pigment: 3});

    const strip = (target, a, b, left, right, h1, h2, tint, scale = 5, wall = false) => {
        target.add(a.x, a.z, ({vertex, quad}) => {
            const put = (p, u, h) => {
                const x = p.x + p.c * u,
                    z = p.z + p.s * u;

                const y = (p.bank ? cityData.parkGround(x, z) : land(x, z)) + (p.lift || 0) + h;

                if (p.path) {
                    return vertex(x, y, z, 0, 1, 0, x * 0.293, z * 0.293, u / p.path, 1, 3);
                }

                const side = wall ? Math.sign(h1 - h2) : 0;

                if (scale < 1) {
                    return vertex(
                        x,
                        y,
                        z,
                        0,
                        1,
                        0,
                        (x * 0.990268 - z * 0.13917) / scale,
                        (z * 0.990268 + x * 0.13917) / scale,
                        ...tint,
                    );
                }

                return vertex(
                    x,
                    y,
                    z,
                    side * p.c,
                    wall ? 0 : 1,
                    side * p.s,
                    wall ? p.d / scale : x / scale,
                    wall ? h / scale : z / scale,
                    ...tint,
                );
            };

            const l = typeof left === 'function',
                r = typeof right === 'function';

            const x0 = l ? left(a) : left,
                x1 = r ? right(a) : right;

            const a0 = put(a, x0, h1),
                a1 = put(a, x1, h2),
                b0 = put(b, l ? left(b) : x0, h1),
                b1 = put(b, r ? right(b) : x1, h2);

            if (x1 >= x0) {
                quad(a0, a1, b0, b1);
            } else {
                quad(a1, a0, b1, b0);
            }
        });
    };

    const asphalt = (r, p, offset, vertex, previousWidth, next) => {
        let prev = previousWidth;

        let k = offset;

        const extra = r.merge ? r.layBy(p.d) : 0;

        if (extra) {
            k += Math.sign(k) * extra;
        }

        if (r.halfAt) {
            k = Math.sign(k) * p.edge;
        }

        const x = p.x + p.c * k,
            z = p.z + p.s * k;

        if (r.halfAt) {
            const blend = (r.half - p.edge) / 1.7;

            return vertex(
                x,
                land(x, z) + p.lift + level(r),
                z,
                0,
                1,
                0,
                x * 0.123,
                z * 0.123,
                k,
                p.d,
                p.edge,
                prev,
                next,
                r.stripe + blend * 0.05,
                -80 - blend,
                rank(r) + 16,
            );
        }

        const taper = r.handPaint ? null : r.taper;

        if (r.handPaint) {
            prev = Math.min(prev, r.handPaint(p.d));
        }

        if (r.rim) {
            prev = p.opening ?? 5;
        }

        // a street with no centre markings stores its covered interval in this channel
        let divide;

        if (r.cover) {
            divide = 24 + (p.d - r.cover.center) / r.cover.half;
        } else if (taper) {
            divide = -144 - (taper.origin - taper.dir * p.d) / taper.length;
        } else {
            divide = r.merge ? (r.merge.both ? -62 : -70) - extra : (r.divide ?? -44);
        }

        const getRoadFlags = () => {
            if (r.rim) {
                return 32;
            }

            return r.arrows || r.handPaint || r.ramp ? 16 : 0;
        };

        return vertex(
            x,
            land(x, z) + p.lift + level(r),
            z,
            0,
            1,
            0,
            x * 0.123,
            z * 0.123,
            k,
            p.d,
            r.half,
            prev,
            next,
            r.stripe,
            divide,
            rank(r) + getRoadFlags(),
        );
    };

    // a negative first component selects the asphalt surface inside the pavement batch
    const grey = [-0.943, 0.956, 0.962];

    const light = [0.937, 0.912, 0.857],
        rim = [1.178, 1.147, 1.144],
        shade = [0.516, 0.542, 0.567];

    for (const r of plan.roads) {
        if (r.id % 24 === 0) {
            yield;
        }

        if (r.retaining) {
            buildApproachWalls(r, bridge, strip);
        }

        const cuts = edgeOffsets(r);
        const paving = r.walkSurface === 'asphalt' ? grey : light;

        const edge = r.half,
            sidewalk = r.walk;

        const course = r.name === 'проспект Королёва' ? 0.931 : 2.418;
        let j = 0;
        const samples = r.bolshevo ? sampleBolshevoDeck(r) : getVergeSamples(r);

        if (r.rim) {
            // a short broken edge line follows the opening in the barrier
            for (const p of samples) {
                const offset = r.half + (r.merge ? r.layBy(p.d) : 0);

                const q = plan.near(
                    p.x + p.c * offset,
                    p.z + p.s * offset,
                    nearRoad => nearRoad.ramp,
                );

                if (q && Math.abs(q.road.lift(q.d) - p.lift) < 1.238) {
                    p.opening = Math.min(5, q.dist - q.road.half);
                }
            }
        }

        for (let i = 1; i < samples.length; i++) {
            const a = samples[i - 1],
                b = samples[i];

            const middle = (a.d + b.d) * 0.5;

            while (j < cuts.length && middle >= cuts[j].d) {
                j++;
            }

            const start = j ? cuts[j - 1].d + cuts[j - 1].r : -96;
            const end = j < cuts.length ? cuts[j].d - cuts[j].r : r.length + 96;

            const da = Math.min(88, a.d - start),
                db = Math.min(88, b.d - start),
                ea = Math.min(88, end - a.d),
                eb = Math.min(88, end - b.d);

            road.add(a.x, a.z, ({vertex, quad}) =>
                quad(
                    asphalt(r, a, -edge, vertex, da, ea),
                    asphalt(r, a, edge, vertex, da, ea),
                    asphalt(r, b, -edge, vertex, db, eb),
                    asphalt(r, b, edge, vertex, db, eb),
                ),
            );

            if (r.retaining) {
                continue;
            }

            if (r.bolshevo && middle >= r.bolshevo.lo && middle <= r.bolshevo.hi) {
                buildBolshevoDeckSection(r, a, b, bridge, strip);
                continue;
            }

            const lifted = a.lift > 0.12 || b.lift > 0.12;
            const wet = r.bridge && (cityData.at(a.x, a.z) === 0 || cityData.at(b.x, b.z) === 0);
            const high = wet || r.id === 1043 || Math.max(a.lift, b.lift) > 2.17;
            const slab = wet ? Math.min(0.978, Math.min(a.lift, b.lift) * 0.418) : 0.978;

            for (const sign of [-1, 1]) {
                const v = sign * edge;

                if (r.gravelVerge?.(middle, sign)) {
                    strip(
                        walk,
                        a,
                        b,
                        v,
                        v + sign * 0.523,
                        -0.02,
                        -0.076,
                        [0.738, 0.632, 0.519],
                        1.926,
                    );

                    continue;
                }

                const driveway = r.driveways?.some(
                    yard => yard.side === sign && middle >= yard.start && middle <= yard.end,
                );

                const sa = r.shoulders ? r.layBy(a.d, sign) - (r.merge ? r.layBy(a.d) : 0) : 0;
                const sb = r.shoulders ? r.layBy(b.d, sign) - (r.merge ? r.layBy(b.d) : 0) : 0;

                // карман остаётся асфальтовым и на участках с газоном за бордюром
                const ribbonsStart = offsetKerb(a, sign * sa);
                const ribbonsEnd = offsetKerb(b, sign * sb);

                if (sa || sb) {
                    road.add(a.x, a.z, ({vertex, quad}) => {
                        const one = asphalt(r, a, v, vertex, -5, -5),
                            two = asphalt(r, a, v + sign * sa, vertex, -5, -5);

                        const three = asphalt(r, b, v, vertex, -5, -5);
                        const four = asphalt(r, b, v + sign * sb, vertex, -5, -5);

                        if (sign > 0) {
                            quad(one, two, three, four);
                        } else {
                            quad(two, one, four, three);
                        }
                    });
                }

                if (hasGrassVerge(r, sign, middle)) {
                    if (!driveway && Math.min(da, eb) > 0.262) {
                        strip(
                            walk,
                            ribbonsStart,
                            ribbonsEnd,
                            v,
                            v + sign * 0.028,
                            -0.087,
                            0.097,
                            shade,
                            2.77,
                            true,
                        );

                        strip(
                            walk,
                            ribbonsStart,
                            ribbonsEnd,
                            v + sign * 0.026,
                            v + sign * 0.218,
                            0.097,
                            0.083,
                            rim,
                            1.682,
                        );

                        strip(
                            walk,
                            ribbonsStart,
                            ribbonsEnd,
                            v + sign * 0.218,
                            v + sign * 0.239,
                            0.084,
                            -0.169,
                            shade,
                            2.77,
                            true,
                        );
                    }

                    continue;
                }

                if (r.flowerIsland && sign < 0) {
                    // the asphalt runs underneath the curved kerb at each end
                    road.add(a.x, a.z, ({vertex, quad}) => {
                        const inner = p => {
                            const x = p.x + p.c * (v - 2.612),
                                z = p.z + p.s * (v - 2.612);

                            return vertex(
                                x,
                                land(x, z) - 0.049,
                                z,
                                0,
                                1,
                                0,
                                x * 0.123,
                                z * 0.123,
                                v - 2.612,
                                p.d,
                                edge,
                                -5,
                                -5,
                                r.stripe,
                                -44,
                                0,
                            );
                        };

                        const outer = p =>
                            vertex(
                                p.x + p.c * v,
                                land(p.x + p.c * v, p.z + p.s * v) - 0.039,
                                p.z + p.s * v,
                                0,
                                1,
                                0,
                                (p.x + p.c * v) * 0.123,
                                (p.z + p.s * v) * 0.123,
                                v,
                                p.d,
                                edge,
                                -5,
                                -5,
                                r.stripe,
                                -44,
                                0,
                            );

                        quad(inner(a), outer(a), inner(b), outer(b));
                    });

                    continue;
                }

                const u = sign * (edge + Math.max(0.09, sidewalk));

                // broad shop pavements run level from the parking bays to the door thresholds
                const forecourt =
                    sign > 0 &&
                    ((r.id === 1086 && middle > 145) ||
                        r.id === 1087 ||
                        (r.id === 1112 && middle < 179 && Math.abs(middle - 136) > 5.44));

                if (forecourt) {
                    const extent = r.id === 1112 ? 17.47 : 16.002;

                    walk.add(a.x, a.z, ({vertex, quad}) => {
                        const addEdge = (p, offset, h) => {
                            const x = p.x + p.c * offset,
                                z = p.z + p.s * offset;

                            return vertex(
                                x,
                                land(x, z) + h,
                                z,
                                0,
                                1,
                                0,
                                (x * 0.990268 - z * 0.13917) / course,
                                (z * 0.990268 + x * 0.13917) / course,
                                ...light,
                            );
                        };

                        quad(
                            addEdge(a, u + sa, 0.062),
                            addEdge(a, extent, 0.044),
                            addEdge(b, u + sb, 0.062),
                            addEdge(b, extent, 0.044),
                        );
                    });
                }

                if (sa || sb) {
                    // driveways also interrupt the kerb behind a parking bay
                    if (
                        driveway &&
                        !r.shoulders.some(
                            bay =>
                                bay.stop &&
                                bay.side === sign &&
                                middle >= bay.start &&
                                middle <= bay.end,
                        )
                    ) {
                        strip(walk, ribbonsStart, ribbonsEnd, v, u, -0.035, -0.041, light, course);
                        kerbs.add(ribbonsStart, ribbonsEnd, (v + u) * 0.5, sidewalk);
                        continue;
                    }

                    strip(walk, ribbonsStart, ribbonsEnd, v, u, 0.079, 0.062, light, course);

                    strip(
                        walk,
                        ribbonsStart,
                        ribbonsEnd,
                        v,
                        v + sign * 0.024,
                        -0.017,
                        0.104,
                        shade,
                        3,
                        true,
                    );

                    strip(
                        walk,
                        ribbonsStart,
                        ribbonsEnd,
                        v + sign * 0.023,
                        v + sign * 0.224,
                        0.104,
                        0.082,
                        rim,
                        1.682,
                    );

                    if (!forecourt) {
                        strip(
                            walk,
                            ribbonsStart,
                            ribbonsEnd,
                            u,
                            u + 0.047 * sign,
                            0.068,
                            -0.184,
                            shade,
                            3,
                            true,
                        );
                    }

                    continue;
                }

                const cross =
                    (r.id === 861 && Math.abs(middle - FOREST_WALK_CROSSING) < 2.315) ||
                    driveway ||
                    (r.gate && Math.abs(middle - r.gate.d) < r.gate.stop + 5.73) ||
                    Math.min(da, eb) < 0.61 ||
                    (sidewalk > 0.08 &&
                        (!r.diversion || r.oneWay || r.length > 48) &&
                        acrossRoad(cityData, a, b, v, sidewalk));

                if (cross && !lifted && sidewalk > 0.68 && r.rank >= 1) {
                    // a dropped pavement continues underneath driveways and intersecting asphalt
                    if (!driveway && !r.gate) {
                        strip(walk, a, b, v, u, -0.029, -0.035, paving, course);
                    }

                    kerbs.add(a, b, (v + u) * 0.5, sidewalk);
                }

                if (sidewalk > 0.08 && !cross) {
                    if (r.id === 333 && sign === 1) {
                        strip(walk, a, b, v, v + 0.031, -0.018, 0.113, shade, 2.77, true);
                        strip(walk, a, b, v + 0.028, v + 0.219, 0.113, 0.089, rim, 1.682);
                        strip(walk, a, b, v + 0.214, v + 0.245, 0.089, -0.171, shade, 2.77, true);
                    } else if (sidewalk < 0.68 || r.rank < 1) {
                        strip(walk, a, b, v, u, -0.034, -0.064, shade, 2.82);
                    } else {
                        strip(walk, a, b, v, u, 0.079, 0.062, paving, course);
                        strip(walk, a, b, v, v + sign * 0.024, -0.017, 0.104, shade, 3, true);

                        strip(
                            walk,
                            a,
                            b,
                            v + sign * 0.023,
                            v + sign * 0.224,
                            0.104,
                            0.082,
                            rim,
                            1.682,
                        );

                        if (!forecourt) {
                            strip(walk, a, b, u, u + 0.047 * sign, 0.068, -0.184, shade, 3, true);
                        }
                    }
                }

                if (lifted && !cross) {
                    const q = high ? -slab : -Math.max(0.437, a.lift + 0.237, b.lift + 0.237);
                    const right = sign * (edge + Math.max(0.51, sidewalk));

                    if (r.walk < 0.47) {
                        strip(walk, a, b, v, right, -0.012, -0.021, light);
                    }

                    strip(bridge, a, b, right, right + 0.052 * sign, q, 0.053, shade, 3.55, true);

                    if (high) {
                        strip(
                            bridge,
                            a,
                            b,
                            right,
                            right + 0.089 * sign,
                            -0.143,
                            0.075,
                            light,
                            3,
                            true,
                        );
                    }
                }
            }

            if (high) {
                const width = edge + Math.max(0.51, sidewalk);
                strip(bridge, a, b, width, -width, -slab, -slab, [0.279, 0.308, 0.342]);

                if (!wet && r.id !== 1043) {
                    for (const s of [-1, 1]) {
                        strip(
                            bridge,
                            a,
                            b,
                            s * (width + 0.063),
                            s * (width + 0.046),
                            -0.713,
                            -0.214,
                            [0.248, 0.402, 0.466],
                            4.3,
                            true,
                        );

                        strip(
                            bridge,
                            a,
                            b,
                            s * (width + 0.061),
                            s * (width + 0.091),
                            -0.754,
                            -0.826,
                            light,
                            4.3,
                            true,
                        );
                    }

                    for (let u = -width + 1.762; u < width - 0.32; u += 2.603) {
                        strip(
                            bridge,
                            a,
                            b,
                            u - 0.22,
                            u - 0.204,
                            -slab,
                            -slab - 0.284,
                            shade,
                            2.4,
                            true,
                        );

                        strip(
                            bridge,
                            a,
                            b,
                            u + 0.22,
                            u + 0.204,
                            -slab - 0.284,
                            -slab,
                            shade,
                            2.4,
                            true,
                        );

                        strip(
                            bridge,
                            a,
                            b,
                            u + 0.316,
                            u - 0.316,
                            -slab - 0.286,
                            -slab - 0.286,
                            [0.395, 0.421, 0.449],
                        );
                    }
                }
            }
        }

        for (const p of r.zebras || []) {
            // paint on the raised deck follows the ramps instead of cutting through them
            if (r.ridges?.some(h => hasRaisedCrossing(h, p))) {
                continue;
            }

            if (r.diversion) {
                const end = d => ({...r.at(d), lift: r.lift(d)});

                const a = end(p.d - 2.057),
                    b = end(p.d + 2.057);

                for (let i = 0; i < 15; i++) {
                    const side = (i - 7.5) * 0.49;
                    const ink = i % 2 ? [1.593, 0.673, 0.146] : [1.13, 1.108, 0.981];
                    strip(markings, a, b, side, side + 0.487, 0.044, 0.044, ink);
                }

                for (const s of [-1, 1]) {
                    const at = p.d - 5.92 * s;

                    strip(
                        markings,
                        end(at - 0.199),
                        end(at + 0.199),
                        s * 0.17,
                        s * 3.926,
                        0.039,
                        0.039,
                        [1.15, 1.119, 1.03],
                    );
                }

                continue;
            }

            const stripeStep = p.stripeStep ?? 1.012;
            const n = Math.floor((r.width - 0.37) / stripeStep);

            const a = r.at(p.d - 1.72),
                b = r.at(p.d + 1.72);

            a.lift = r.lift(a.d);
            b.lift = r.lift(b.d);

            if (p.skew) {
                for (const ribbonsEdge of [a, b]) {
                    ribbonsEdge.c += ribbonsEdge.s * p.skew;
                    ribbonsEdge.s -= Math.cos(ribbonsEdge.a) * p.skew;
                }
            }

            // extend stripes over a road boundary at a change of lane count
            if ((r.id === 850 || r.id === 335) && p.d < 1) {
                a.x -= a.s * 1.72;
                a.z += a.c * 1.72;
            }

            for (let loopRow = -(p.apron || 0); loopRow < n; loopRow++) {
                const at =
                    (loopRow - n * 0.5) * stripeStep + (p.stripeStep ? stripeStep * 0.25 : 0.164);

                const end = at + (p.stripeStep ? stripeStep * 0.5 : 0.518);
                strip(markings, a, b, at, end, 0.032, 0.032, [1.15, 1.119, 1.03]);

                if (p.yellow && loopRow < n - 1) {
                    strip(
                        markings,
                        a,
                        b,
                        end - 0.001,
                        at + stripeStep + 0.001,
                        0.032,
                        0.032,
                        [1.42, 0.856, 0.155],
                    );
                }
            }
        }
    }

    addSpeedTableMeshes(cityData, markings);
    paintLaneControlLines(cityData, markings, strip);
    paintJunctionApproaches(plan, markings, strip);
    buildBusStopPlatforms(cityData.boarding, strip, walk, markings);
    // in the gaps between converging ways a low disc rounds the curb
    let count = 0;

    for (const v of plan.vertices) {
        if (++count % 246 === 0) {
            yield;
        }

        const r = v.joins.reduce((a, b) => (a.road.half >= b.road.half ? a : b));

        if (r.road.diversion && v.joins.every(j => j.road.diversion)) {
            continue;
        }

        const radius = r.road.half;
        const lift = r.road.lift(r.d);

        if (radius > 4.6 && v.edges.length === 1) {
            continue;
        }

        road.add(v.x, v.z, ({vertex, index}) => {
            // keep the texture and the grain aligned to the widest road through the junction
            const {c, s} = r.road.at(r.d);

            const put = (x, z) =>
                vertex(
                    x,
                    land(x, z) + lift - 0.04,
                    z,
                    0,
                    1,
                    0,
                    x * 0.123,
                    z * 0.123,
                    (x - v.x) * c + (z - v.z) * s,
                    r.d + (x - v.x) * s - (z - v.z) * c,
                    radius,
                    -8,
                    -8,
                    r.road.stripe,
                    -44,
                    r.road.dirt ? -1 : 0,
                );

            const center = put(v.x, v.z),
                n = radius > 4 ? 15 : 9;

            for (let i = 0; i < n; i++) {
                const a = (i * Math.PI * 2) / n;
                const id = put(v.x + radius * Math.cos(a), v.z - radius * Math.sin(a));
                index.push(center, id, i === n - 1 ? center + 1 : id + 1);
            }
        });
    }

    const line = [0.723, 0.733, 0.691];

    for (const border of cityData.borders) {
        const {x, z, c, s, bay, shop, white} = border;

        if (border.access) {
            paintParkingAccess(border, (a, b, r) =>
                strip(markings, a, b, -r, r, 0.037, 0.037, line),
            );
        }

        if (++count % 444 === 0) {
            yield;
        }

        let reach;

        if (bay) {
            reach = 2.798;
        } else {
            reach = shop ? 2.559 : 2.484;
        }

        let h;

        if (bay) {
            h = 0.031;
        } else {
            h = shop ? 0.012 : -0.048;
        }

        const a = {x: x - reach * s, z: z + reach * c, c, s},
            b = {x: x + reach * s, z: z - reach * c, c, s};

        strip(markings, a, b, -0.064, 0.064, h, h, bay && !white ? [1.326, 0.941, 0.248] : line);
    }

    const pad = [0.696, 0.672, 0.639];

    for (const p of cityData.bays) {
        if (p.kerb) {
            const {c} = p.bay,
                {s} = p.bay;

            strip(
                walk,
                {x: p.x - 3.31 * s, z: p.z + 3.31 * c, c, s},
                {x: p.x + 3.31 * s, z: p.z - 3.31 * c, c, s},
                -1.486,
                1.486,
                -0.046,
                -0.046,
                pad,
            );
        }
    }

    buildDrivewaySurfaces(cityData, road);
    buildFuelForecourtPaving(cityData, road);
    buildCourtyardPaving(cityData, walk, road);

    for (const {rows, width} of cityData.walkEdges) {
        const sign = Math.sign(width);

        for (let i = 1; i < rows.length; i++) {
            const a = rows[i - 1],
                b = rows[i];

            strip(walk, a, b, 0, width, 0.078, 0.063, light, 2.411);
            strip(walk, a, b, 0, 0.022 * sign, -0.127, 0.106, shade, 2.9, true);
            strip(walk, a, b, 0.02 * sign, 0.211 * sign, 0.106, 0.085, rim, 1.682);
            strip(walk, a, b, width, width + 0.04 * sign, 0.068, -0.184, shade, 2.4, true);
        }
    }

    // a flush apron at the courtyard drive, with one raised kerb at the foot of the lawn
    for (const {f, half, used, step} of cityData.courtPads) {
        const {c, s} = f;

        const kerb = (u, v) => {
            const [x, z] = f.at(u, v);
            return {x, z, c: -s, s: c, d: u};
        };

        if (used.length >= 5) {
            for (let j = 0; j <= used.length; j++) {
                const axis = (j - 0.5 * used.length) * step;

                const local = v => {
                    const [x, z] = f.at(axis, v);
                    return {x, z, c, s, d: v};
                };

                strip(
                    markings,
                    local(2.567),
                    local(-2.698),
                    -0.055,
                    0.055,
                    0.013,
                    0.013,
                    [0.743, 0.727, 0.649],
                );
            }
        }

        const n = Math.ceil(half / 2.5);

        for (let i = 0; i < n; i++) {
            const u = half * ((2 * i) / n - 1),
                v = half * ((2 * (i + 1)) / n - 1);

            const a = kerb(u, 0),
                b = kerb(v, 0);

            road.add(a.x, a.z, ({vertex, quad}) => {
                const put = (p, k) => {
                    const x = p.x + p.c * k,
                        z = p.z + p.s * k;

                    return vertex(
                        x,
                        land(x, z) - 0.009,
                        z,
                        0,
                        1,
                        0,
                        x * 0.123,
                        z * 0.123,
                        k,
                        p.d,
                        4.464,
                        1.14,
                        1.14,
                        3.42,
                        -55,
                        0,
                    );
                };

                quad(put(a, -3.068), put(a, 4.334), put(b, -3.068), put(b, 4.334));
            });

            strip(walk, a, b, -3.243, -3.047, 0.082, 0.067, rim, 1.842);
            strip(walk, a, b, -3.067, -3.03, 0.069, -0.057, shade, 2.228, true);
        }
    }

    // paths to shop doors reach the existing pavement on both sides of the lawn
    for (const {x, z, c, s, r, l, tone} of cityData.access) {
        if (tone === 3) {
            continue;
        }

        if (++count % 238 === 0) {
            yield;
        }

        const n = Math.ceil(l / 5.62);
        const h = tone ? -0.029 : -0.019;
        const end = d => ({x: x + s * d, z: z + c * d, c: -c, s, path: tone === 'dirt' ? r : 0});

        let pigment;

        if (tone === 'asphalt') {
            pigment = grey;
        } else if (tone === 2) {
            pigment = [0.582, 0.491, 0.347];
        } else {
            pigment = tone ? [0.769, 0.746, 0.713] : [0.897, 0.838, 0.781];
        }

        for (let j = 0; j < n; j++) {
            const a = end((j * l) / n),
                b = end(((j + 1) * l) / n);

            strip(walk, a, b, -r, r, h, h, pigment, tone ? 3.12 : 3.86);

            if (tone === 1 || tone === 'asphalt') {
                for (const sign of [-1, 1]) {
                    strip(walk, a, b, r * sign, (r + 0.12) * sign, h, h - 0.033, rim, 1.992);
                }
            }
        }
    }

    // a continuous asphalt ribbon from Pionerskaya to the entrance to Komitetsky forest
    const trail = cityData.greenway;
    const claret = [-1.397, 0.527, 0.545];

    const foot = [-1.061, 1.05, 1.09],
        trim = [0.84, 0.821, 0.808];

    for (const {rows, r, level: h, pattern} of cityData.smoothPaths) {
        for (let j = 1; j < rows.length; j++) {
            const a = rows[j - 1],
                b = rows[j];

            strip(walk, a, b, -r, r, h, h, pattern ? trim : grey, pattern ? 0.871 : 3.675);

            for (const s of [-1, 1]) {
                strip(walk, a, b, r * s, (r + 0.082) * s, h + 0.001, h + 0.017, trim, 2.512);
            }
        }
    }

    for (const padsPad of trail.pads) {
        const p = k => ({
            x: padsPad.x + padsPad.s * padsPad.l * k,
            z: padsPad.z - padsPad.c * padsPad.l * k,
            c: padsPad.c,
            s: padsPad.s,
        });

        strip(
            walk,
            p(-0.5),
            p(0.5),
            -padsPad.w * 0.5,
            padsPad.w * 0.5,
            -0.062,
            -0.062,
            foot,
            3.719,
        );
    }

    for (const [id, r] of trail.lines) {
        const cycle = r.r <= 2 ? [-1.192, 0.758, 0.653] : claret;
        const walking = r.side < 0 ? grey : foot;
        const h = r.surface ?? -0.054;

        for (let i = 1; i < r.rows.length; i++) {
            const a = r.rows[i - 1],
                b = r.rows[i];

            const plaza = id === 499 && a.d < 296.631;

            strip(
                walk,
                a,
                b,
                -r.r * r.side,
                r.split * r.side,
                h,
                h,
                plaza ? [-0.873, 0.928, 0.953] : cycle,
                3.719,
            );

            strip(
                walk,
                a,
                b,
                r.split * r.side,
                r.r * r.side,
                h,
                h,
                plaza ? [1.473, -1.336, 1.24] : walking,
                plaza ? 0.871 : 3.719,
            );

            for (const sign of [-1, 1]) {
                strip(
                    walk,
                    a,
                    b,
                    r.r * sign,
                    (r.r + 0.099) * sign,
                    h - 0.006,
                    h - 0.011,
                    trim,
                    2.794,
                );
            }

            strip(
                markings,
                a,
                b,
                r.split * r.side - 0.056,
                r.split * r.side + 0.056,
                h + 0.009,
                h + 0.009,
                plaza ? [0.349, 0.323, 0.318] : light,
                4.419,
            );

            if (r.r > 2 && !plaza) {
                strip(
                    markings,
                    a,
                    b,
                    (0.023 - r.r) * r.side,
                    (0.112 - r.r) * r.side,
                    h + 0.009,
                    h + 0.009,
                    light,
                    4.419,
                );
            }
        }
    }

    for (const [id, [type, xy, half]] of plan.sides.entries()) {
        if (cityData.footbridges.has(id) || trail.lines.has(id) || cityData.yardPaths.has(id)) {
            continue;
        }

        if (++count % 196 === 0) {
            yield;
        }

        const dirt = plan.greenwayTrails.get(id);
        const woodland = plan.outerCanalPaths.has(id);

        const followsBank = xy.some(
            (v, i) => i % 2 === 0 && cityData.relief.at(v * 0.1, xy[i + 1] * 0.1) !== 0,
        );

        forEachSurveySegment(xy, (x, z, u, v, len, s, neg, index) => {
            if (dirt && index >= dirt.start && index < dirt.end) {
                return;
            }

            const bank =
                cityData.waterDistance(x, z) < len + 4 || cityData.waterDistance(u, v) < len + 4;

            const [cross, d] = getGreenwayRavineCoordinates((x + u) * 0.5, (z + v) * 0.5);
            const hollow = Math.abs(cross) < 55 + len * 0.5 && d > -2530 && d < 2090;

            const innerTrail =
                hollow &&
                !half &&
                (type === 0 || (type === 1 && Math.abs(cross) < 27 && d > -525 && d < 742));

            // service paths need intermediate elevations on the flanks of a raised track or drive
            const uneven =
                !hollow && (followsBank || cityData.relief.at((x + u) * 0.5, (z + v) * 0.5) !== 0);

            let spacing;

            if (hollow || uneven) {
                spacing = 0.717;
            } else if (woodland) {
                spacing = 1.821;
            } else {
                spacing = bank ? 3.29 : 9.81;
            }

            const n = Math.ceil(len / spacing);

            let radius;

            if (innerTrail) {
                radius = type === 0 ? 0.749 : 1.034;
            } else {
                radius = getRoadVergeWidth(type, half);
            }

            let tint;

            if (id === 2204 || id === 2213 || id === 2214) {
                // асфальтовый проход между зебрами под Болшевским путепроводом
                tint = grey;
            } else if (id === 600) {
                tint = [1.064, -1.071, 1.042];
            } else if (type === 0) {
                tint = [0.849, 0.617, 0.38];
            } else if (type === 3) {
                tint = [0.585, 0.273, 0.225];
            } else {
                tint = type === 2 ? shade : light;
            }

            const left = uneven ? gradedPathEdge(xy, index * 2, -neg, s) : null;
            const right = uneven ? gradedPathEdge(xy, index * 2 + 2, -neg, s) : null;

            const at = k => {
                const t = k / n;
                const p = {x: x + (u - x) * t, z: z + (v - z) * t, c: -neg, s};

                if (uneven) {
                    p.c = left[0] + (right[0] - left[0]) * t;
                    p.s = left[1] + (right[1] - left[1]) * t;
                }

                return p;
            };

            for (let k = 0; k < n; k++) {
                const a = at(k),
                    b = at(k + 1);

                const levelOnBank = id === 969 || uneven ? 0.014 : -0.041;
                const h = hollow || woodland || uneven ? levelOnBank : -0.068 + type * 0.004;

                if (hollow) {
                    b.bank = true;
                    a.bank = true;
                }

                if (innerTrail || woodland) {
                    b.path = radius;
                    a.path = radius;
                }

                if (bank) {
                    // narrow streams pass underneath a raised culvert at the woodland paths
                    a.d = (len * k) / n;
                    b.d = (len * (k + 1)) / n;
                    a.lift = 0.28 * Math.max(0, 1 - cityData.waterDistance(a.x, a.z) * 0.164);
                    b.lift = 0.28 * Math.max(0, 1 - cityData.waterDistance(b.x, b.z) * 0.164);

                    if (a.lift || b.lift) {
                        for (const sign of [-1, 1]) {
                            const edge = sign * radius;

                            strip(
                                bridge,
                                a,
                                b,
                                edge,
                                edge + 0.057 * sign,
                                -0.381,
                                h + 0.054,
                                shade,
                                2.76,
                                true,
                            );
                        }
                    }
                }

                const bands = uneven ? Math.ceil(radius * 1.524) : 1;

                for (let j = 0; j < bands; j++) {
                    strip(
                        walk,
                        a,
                        b,
                        radius * ((j * 2) / bands - 1),
                        radius * (((j + 1) * 2) / bands - 1),
                        h,
                        h,
                        hollow && type === 1 && !innerTrail ? grey : tint,
                        half && type === 1 ? 0.871 : 2.28,
                    );
                }
            }
        });
    }

    return {
        road: yield* road.finish.steps(),
        walk: yield* walk.finish.steps(),
        bridge: yield* bridge.finish.steps(),
        markings: yield* markings.finish.steps(),
    };
};

const tint = (w, map, col, label, paint = false) => {
    const material = applyCityLighting(
        w,
        standard(col, 0.012, 0.938, {side: T.DoubleSide, map}),
        `science-${label}`,
    );

    const stock = material.onBeforeCompile;

    material.onBeforeCompile = (shader, renderer) => {
        stock(shader, renderer);

        shader.vertexShader = `attribute vec3 pigment; varying vec3 vPigment;\n${shader.vertexShader.replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\nvPigment=pigment;',
        )}`;

        const setts = label === 'walk';

        if (paint) {
            shader.uniforms.repair = {value: w.roadMat.map};
            shader.fragmentShader = `uniform sampler2D repair;\n${shader.fragmentShader}`;
        }

        if (label === 'walk') {
            shader.uniforms.cycleAsphalt = {value: w.roadMat.map};
            shader.fragmentShader = `uniform sampler2D cycleAsphalt;\n${shader.fragmentShader}`;
        }

        const getContent = () => {
            if (setts) {
                return `
        if(vPigment.r>2.48){
          vec2 pos=mat2(-.991745,.128227,-.128227,-.991745)*(vRoadWorld.xz+vec2(2520.,607.));
          vec2 pavers=pos*vec2(4.18,7.96);
          pavers.x+=mod(floor(pavers.y),2.)*.5;
          vec2 tile=floor(pavers);
          float seam=.5-max(abs(fract(pavers.x)-.5),abs(fract(pavers.y)-.5));
          float blur=max(fwidth(pos.x),fwidth(pos.y))*6.;
          float crack=1.-smoothstep(.0,.038+blur*.44,seam);
          float red=step(2.,mod(tile.x+floor(tile.y*.5),5.));
          float edge=1.-smoothstep(.08,.74,blur);
          vec3 brick=mix(vec3(.253,.239,.233),vec3(.348,.143,.105),mix(.5,red,edge));
          float variation=.71+.132*fract(sin(dot(tile,vec2(12.,17.)))*1733.)+.531*texture2D(cycleAsphalt,pos*.429).r;
          diffuseColor.rgb=brick*(variation-.32*edge*crack);
        }else if(vPigment.r>2.3){
          vec2 uv=mat2(-.946099,-.323878,.323878,-.946099)*(vRoadWorld.xz+vec2(2194.424,318.44));
          vec2 tile=(uv-vec2(.195,11.346))/.39;
          vec2 square=abs(fract(tile)-.5);
          float seam=.5-max(square.x,square.y);
          float blur=clamp(max(fwidth(tile.x),fwidth(tile.y)),.005,1.67);
          float edge=1.-smoothstep(.0,.017+.596*blur,seam);
          vec2 band=abs(fract((tile-.5)*.1+.5)-.5);
          float line=1.-smoothstep(.05-.052*blur,.05+.052*blur,min(band.x,band.y));
          float speckle=fract(dot(fract(floor(tile)*vec2(.10739,.1031)),vec2(37.17,11.38)));
          float coat=mix(1.,.925+.15*speckle,1.-smoothstep(.21,.863,blur));
          float grid=.37*edge*(1.-smoothstep(.035,.48,blur));
          float grit=texture2D(cycleAsphalt,uv*.37).r;
          float variation=.86+.89*grit+.178*texture2D(cycleAsphalt,uv*.043).b;
          diffuseColor.rgb=mix(vec3(.303,.261,.232),vec3(.267,.139,.104),line)*(coat-grid)*variation;
        }
        if(vPigment.g<0.){
          bool square=vPigment.b>1.2||vPigment.b<.61;
          diffuseColor.rgb=entranceBricks(vRoadWorld.xz,diffuseColor.rgb,square||vPigment.b>1.,square);
        }
        if(vPigment.b<0.){
          vec2 uv=mat2(.990268,.139173,-.139173,.990268)*(vRoadWorld.xz+vec2(1448.,775.));
          vec2 line=abs(fract(uv/vec2(3.177,3.876)+.5)-.5);
          float seam=min(line.x,line.y);
          float edge=clamp(fwidth(seam)*.571,.002,.083);
          float band=(1.-smoothstep(.041-edge,.041+edge,seam))*(1.-smoothstep(.038,.133,edge));
          diffuseColor.rgb*=mix(vec3(1.038,1.087,1.081),vec3(.858,.499,.397),band*.977);
        }
        if(vPigment.r<0.){
          vec3 binder=texture2D(cycleAsphalt,vMapUv*.917).rgb;
          diffuseColor.rgb=vec3(.69,.664,.676)*binder;
        }
      `;
            }

            return label === 'walk' ? 'if(vPigment.r<0.)diffuseColor.rgb*=.516;' : '';
        };

        shader.fragmentShader = `${
            setts ? pavingShaderSource : ''
        }varying vec3 vPigment;\n${shader.fragmentShader.replace(
            '#include <map_fragment>',
            `
      #include <map_fragment>
      ${
          label === 'walk'
              ? `
        if(vPigment.b>2.5){
          vec2 uv=vRoadWorld.xz;
          float grit=texture2D(map,uv*.716).g;
          float loam=texture2D(map,uv*.117).r;
          float edge=abs(vPigment.r+.076*cos(uv.x*2.7+uv.y)-.122*sin(uv.y*1.396-.437*uv.x));
          float verge=edge+clamp(.65*grit-.28*loam,-.19,.28);
          if(verge>.824)discard;

            float wear=texture2D(cycleAsphalt,uv*.23).r;
            vec3 soil=mix(vec3(.17,.123,.082),vec3(.066,.075,.029),smoothstep(.477,.866,verge));
            diffuseColor.rgb=soil*(.38+grit*.806+loam*.758+wear*.768);

        }else{`
              : ''
      }
      ${setts ? 'if(vPigment.b<1.&&vPigment.r>.624)diffuseColor.rgb=avenuePaving(vRoadWorld.xz,diffuseColor.rgb);' : ''}
      ${getContent()}
      ${label === 'walk' ? 'if(vPigment.r<=2.3)' : ''}diffuseColor.rgb*=abs(vPigment);
      ${label === 'walk' ? '}' : ''}
      ${paint ? `diffuseColor.rgb=mix(diffuseColor.rgb,.535*vPigment,.84);${speedTableShaderSource}` : ''}
    `,
        )}`;
    };

    return material;
};

export const prepareRoadGeometry = createStagedTask(ribbons);

export const buildRoads = (world, cityData) => {
    const {road, walk, bridge, markings} = prepareRoadGeometry(cityData);
    roadPaint(world);
    const map = world.streetMap(2);
    const concrete = tint(world, map, 0xd9_d3_ca, 'walk');
    const solid = tint(world, world.streetMap(3), 0xce_cd_ca, 'deck');
    const zebra = tint(world, world.streetMap(1), 0xfd_fc_f3, 'paint', true);

    const load = [
        createSectorDisplay(world, world.floor, road, world.roadMat, 1070, false, 1),
        createSectorDisplay(world, world.floor, walk, concrete, 588),
        createSectorDisplay(world, world.decor, bridge, solid, 902, true),
        createSectorDisplay(world, world.floor, markings, zebra, 421, false, 2),
    ];

    return (x, z) => {
        for (const draw of load) {
            draw(x, z);
        }
    };
};
