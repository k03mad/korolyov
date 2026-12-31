import * as T from 'three';

import {pavingShaderSource} from '../../../city/roads/paving-shader.js';
import {mesh, standard} from '../../../engine/geometry/primitives.js';
import {buildTerrainRings} from '../../../engine/geometry/terrain-rings.js';
import {applyCityLighting} from '../../../engine/lighting/materials.js';
import {getWaveLightingShader, createWaveUniforms} from '../../../engine/materials/waves.js';
import {poolSiteFrames} from '../landmarks/site-frames.js';
import {getGreenwayRavineShader} from '../parks/greenway/ravine-terrain.js';
import {buildGreenwayTexture} from '../parks/greenway/trail-mask.js';

import {buildElevationMap, TERRAIN_SURFACE_OFFSET} from './local-relief.js';
import {groundGrid} from './pond-levels.js';
import {korolyovLandGrid, rasterizeLandPolygon} from './rasterization.js';

const {west, north, step, columns, rows} = korolyovLandGrid;

const {nx} = groundGrid;

let atlas;

const maps = cityData => {
    if (atlas) {
        return atlas;
    }

    const elevation = buildElevationMap(cityData);
    const field = cityData.groundLayer;

    for (let i = 0; i < cityData.field.length; i++) {
        const kind = cityData.field[i];

        // later estate paving can reclaim a wet texel at an entrance
        if (kind !== 0 && field[i * 2] > 127) {
            field[i * 2] = 0;
        }

        let capacity;

        if (kind === 1) {
            capacity = 238;
        } else if (kind === 2) {
            capacity = 195;
        } else if (kind === 3) {
            capacity = 148;
        } else if (kind === 5) {
            capacity = 0;
        } else if (kind === 6 || kind === 11) {
            capacity = 255;
        } else {
            capacity = kind === 8 || kind === 9 ? 41 : 112;
        }

        field[i * 2 + 1] = capacity;
    }

    // summer duckweed on the shallow ponds at Koltsova, Kutuzova and the forest clearings
    for (const id of [1152, 1560, 385, 532, 544, 545, 1299, 1760]) {
        const [, points, holes] = cityData.zones[id];

        rasterizeLandPolygon(points, holes, (start, end) => {
            for (let i = start; i < end; i++) {
                if (!cityData.field[i]) {
                    field[i * 2 + 1] = id === 1760 ? 177 : 215;
                }
            }
        });
    }

    // a narrow range below the water threshold marks regularly mown lawns
    for (const area of [cityData.victory, cityData.vladimir]) {
        const {f} = area;
        const radius = area === cityData.victory ? 358 : 91;

        const i0 = Math.floor((f.x - west - radius) / step),
            j0 = Math.floor((f.z - north - radius) / step);

        const n = Math.ceil((2 * radius) / step);

        for (let j = j0; j < j0 + n; j++) {
            for (let i = i0; i < i0 + n; i++) {
                const index = (j * columns + i) * 2;

                if (
                    !field[index] &&
                    field[index + 1] < 255 &&
                    area.lawn(west + (i + 0.5) * step, north + (j + 0.5) * step)
                ) {
                    field[index] = 26;
                }
            }
        }
    }

    const greenway = buildGreenwayTexture(cityData);
    return (atlas = {elevation, field, greenway});
};

const texture = (data, w, h) => {
    const t = new T.DataTexture(data, w, h, T.RGFormat);
    t.minFilter = T.LinearFilter;
    t.magFilter = T.LinearFilter;
    t.needsUpdate = true;
    return t;
};

// refine the near field to resolve the lips and foot of each grassy bank
const patch = () =>
    buildTerrainRings(
        [
            [90, 1.25],
            [160, 2.5],
            [270, 5],
            [420, 10],
            [800, 20],
            [1280, 40],
            [2240, 80],
        ],
        (x, z) => {
            const fall = Math.min(1, Math.max(0, (Math.max(Math.abs(x), Math.abs(z)) - 421) / 573));
            return TERRAIN_SURFACE_OFFSET - fall * 1.284;
        },
    );

// paving axes follow the facade and run through the dry fountain
const square = `
  if(vRoadWorld.x>-3361.&&vRoadWorld.x< -3187.&&vRoadWorld.z> -609.&&vRoadWorld.z< -491.){
    vec2 sqDelta=vRoadWorld.xz+vec2(3268.35,526.8);
    vec2 local=mat2(.990644,-.136483,.136483,.990644)*sqDelta;
    float skirt=max(max(-76.-local.x,local.x-54.),max(-65.54-local.y,local.y-31.71));
    float stone=(1.-smoothstep(-.4,.4,skirt))*yard;
    vec2 joint=local*vec2(2.86,1.43);
    joint.y+=.5*mod(floor(joint.x),2.);
    float edge=max(abs(fract(joint.x)-.5),abs(fract(joint.y)-.5));
    float seam=(1.-smoothstep(.449,.5,edge))*(1.-smoothstep(.12,.98,fwidth(joint.x)));
    float band=mix(local.y,local.x+.263*local.y,step(-12.2,local.y));
    band=mix(band,local.x*.568-local.y*.417,step(14.,local.x));
    float section=abs(fract((band+35.18)/6.956)-.5);
    float stripe=smoothstep(.329,.344,section);
    vec3 slabs=mix(vec3(.413,.382,.347),vec3(.143,.126,.118),stripe);
    float spill=sin(local.x*1.63+local.y*.271)+sin(local.y*1.9-local.x*.438);
    slabs*=(.73+.129*seam+1.062*dirt+.023*spill);
    diffuseColor.rgb=mix(diffuseColor.rgb,slabs,stone*.952);
  }
`;

const ripples = `
  float wrinkle=.257*(texture2-.099)+.361*(grain-.067)+.327*(loam.g-.1);
  float shore=smoothstep(.412,.588,turf.r+wrinkle);
  if(shore>.001){
    vec2 p=vRoadWorld.xz;
    float bank=1.-smoothstep(.447,.935,turf.r+wrinkle);
    vec2 jet=p-(p.x<0.?fountainA:fountainB);
    float radius=length(jet);
    float pulse=sin(radius*11.41-6.49*waterTime)+.57*sin(radius*17.209-13.546*waterTime);
    float splash=1.-smoothstep(.51,7.38,radius);
    float spray=splash*(.733+.203*pulse)*smoothstep(.212,.919,radius);
    vec2 ring=jet/max(radius,.027)*splash*.089*pulse;
    if(wake>.001){
      vec2 shift=p-vehiclePos.xz;
      vec2 dir=beamDir.xz;
      vec2 axis=vec2(dot(shift,vec2(-dir.y,dir.x)),dot(shift,dir));
      vec2 hub=abs(axis)-vec2(.794,1.342);
      hub.y*=.736;
      float dist=length(hub);
      float wash=sin(7.416*p.x+10.516*p.y+7.82*waterTime)+.714*cos(p.x*17.73-p.y*29.57-waterTime*8.15);
      float angle=dist*17.821-waterTime*14.3+1.963*wash+grain*8.;
      float impulse=(1.-smoothstep(.143,1.324,dist))*wake*(.741+.228*wash);
      vec2 nearTyre=sign(axis)*(hub/max(dist,.015));
      ring+=sin(angle)*impulse*(nearTyre.x*vec2(-dir.y,dir.x)+nearTyre.y*dir)*.149;
      spray+=(.414+.34*cos(angle)+.141*sin(dist*31.+4.167*waterTime))*impulse*impulse;
    }
    if(p.x<0.&&distance(jet,vec2(16.1,32.13))<22.){
      // small bow waves and the wake behind each bird move with its heading
      for(int i=0;i<5;i++){
        vec4 bird=pondWake[i];
        vec2 delta=p-bird.xy;
        float radiusDuck=length(delta);
        if(radiusDuck<2.61){
          float aft=-dot(delta,bird.zw);
          float lateral=dot(delta,vec2(bird.w,-bird.z));
          float edge=abs(lateral)-.369*aft;
          float widthDuck=.061+.073*max(0.,aft);
          float tail=(1.-smoothstep(.285,2.526,aft))*smoothstep(.019,.298,aft);
          float crest=tail*(1.-smoothstep(.013,widthDuck,abs(edge)));
          float ripples=sin(radiusDuck*31.57-4.799*waterTime)*exp(-1.68*radiusDuck);
          ring+=delta/max(.016,radiusDuck)*(.033*ripples+.073*crest);
          spray+=crest*.204+max(.0,ripples)*.073;
        }
      }
    }
    vec3 shine=openWater(vRoadWorld,bank,ring,spray);
    shine+=highlights*(.056+.122*bank);
    float film=smoothstep(.517,.817,turf.g)*smoothstep(.691,.958,turf.r);
    if((bank>.03||film>.01)&&radius>14.&&(p.x> -5500.||p.y> -5290.)){
      // small rafts of duckweed collect in quiet pockets along the river and in marshes
      float cover=.268+.279*sin(p.x*1.072+p.y*1.63)+.417*sin(.932*p.y-.717*p.x);
      float matting=clamp(cover+grain*.93+.36*bank-.337,.0,1.);
      float stipple=smoothstep(.432,.641,matting);
      float dots=smoothstep(.032,.16,grain);
      float edging=smoothstep(.457,.61,turf.r)*(1.-smoothstep(.66,.944,turf.r));
      float swamp=smoothstep(1440.,1840.,p.y);
      float limits=max(swamp,1.-smoothstep(-2306.,-2248.,p.y));
      float shoal=1.-smoothstep(27.,62.,length(p-vec2(-47.,1444.)));
      limits=max(limits,shoal);
      vec3 algae=vec3(.143,.212,.045)*(.45+.45*dots+.116*matting)*streamSky*1.83;
      shine=mix(shine,algae+shine*.193,stipple*edging*(.13+.832*limits));
      float raft=.151*sin(.131*p.x+.049*p.y+7.61*clumps)+.178*cos(.128*p.y-.066*p.x+clumps*22.);
      float bloom=film*smoothstep(.038,.487,raft+.286+clumps*1.787+grain*1.061+.878*texture2+.372*dots);
      bloom*=1.-.73*min(1.,spray);
      bloom=max(bloom,swamp*(.181+.726*bank)*smoothstep(.311,.545,raft+.137+2.03*clumps));
      shine=mix(shine,algae*vec3(.92,1.133,.788)+.094*shine,bloom);
    }
    outgoingLight=mix(outgoingLight,shine,shore);
  }
`;

export const buildTerrain = (world, cityData) => {
    const {elevation, field, greenway} = maps(cityData);
    const {source: reliefSource, pixels, height} = elevation;
    const [wellX, wellZ] = cityData.galleryWell;

    // lower just the near-grid vertices under the stone surrounds of the station stairwells
    const stairwells = cityData.podlipkiStairs
        .map(
            ({f, half, radius}) => `
        {
            vec2 p=mapPos-vec2(${f.x.toFixed(5)},${f.z.toFixed(5)});
            vec2 axis=vec2(${f.c.toFixed(7)},${f.s.toFixed(7)});
            vec2 q=abs(vec2(dot(p,axis),dot(p,vec2(-axis.y,axis.x))));
            if(q.x<${(half + 1.168).toFixed(4)}&&q.y<${(radius + 1.168).toFixed(4)}) transformed.y-=4.83;
        }`,
        )
        .join('');

    world.terrainShader = reliefSource;
    const terrain = texture(pixels, nx, height);
    const layer = texture(field, columns, rows);
    world.uniforms.townGround = {value: terrain};

    const park = new T.DataTexture(
        greenway.pixels,
        greenway.width,
        cityData.valley.rows,
        T.RedFormat,
    );

    park.minFilter = T.LinearFilter;
    park.magFilter = T.LinearFilter;
    park.needsUpdate = true;
    world.mapsToDrop = [terrain, layer, park];
    const map = world.streetMap(2);
    const soil = world.groundMap(3);
    world.lawnMap = soil;

    const material = applyCityLighting(
        world,
        standard(0xaf_a9_9f, 0, 0.941, {map, flatShading: true, bumpMap: map, bumpScale: 0.061}),
        'suburban-ground',
    );

    const base = material.onBeforeCompile;
    world.wake = {value: 0};
    world.pondWake = Array.from({length: 5}, () => new T.Vector4(0, 0, 0, 0));

    const water = {
        ...createWaveUniforms(world),
        pondWake: {value: world.pondWake},
        wake: world.wake,
        fountainA: {value: new T.Vector2(...poolSiteFrames[1])},
        fountainB: {value: new T.Vector2(...poolSiteFrames[4])},
    };

    material.onBeforeCompile = (shader, renderer) => {
        base(shader, renderer);

        Object.assign(
            shader.uniforms,
            {
                parkCut: {value: park},
                yardAsphalt: {value: world.roadMat.map},
                layer: {value: layer},
                meadow: {value: soil},
            },
            water,
        );

        shader.vertexShader = `${
            reliefSource + getGreenwayRavineShader(greenway.width)
        }varying float vHollow;\n${shader.vertexShader.replace(
            '#include <begin_vertex>',
            `
        #include <begin_vertex>
        vec2 mapPos=transformed.xz+modelMatrix[3].xz;
        vHollow=greenDepth(mapPos);
        transformed.y+=townHeight(mapPos)-vHollow;
        // the nearest ring has a fixed 1.25 m grid under the stone rim of the entrance
        vec2 well=abs(mapPos-vec2(${wellX.toFixed(4)},${wellZ.toFixed(4)}));
        if(max(abs(transformed.x),abs(transformed.z))<86.) {
            if(well.x<2.96&&well.y<5.13)transformed.y-=3.228;
            ${stairwells}
        }
        vMapUv=mapPos*.459;
        vBumpMapUv=mapPos*.342;
      `,
        )}`;

        shader.fragmentShader =
            `${
                pavingShaderSource + getWaveLightingShader(world) + greenway.trailShader
            }\nuniform float wake; uniform vec2 fountainA,fountainB; uniform vec4 pondWake[5];\n` +
            `varying float vHollow; uniform sampler2D layer,meadow,yardAsphalt;\n${
                shader.fragmentShader
            }`;

        shader.fragmentShader = shader.fragmentShader.replace(
            '#include <map_fragment>',
            `
      #include <map_fragment>
      vec2 tex=vRoadWorld.xz*.177;
      vec2 fieldCoords=fieldUV(vRoadWorld.xz);
      vec2 turf=texture2D(layer,fieldCoords).rg;
      float dirt=texture2D(map,tex*.311).g;
      vec3 loam=texture2D(meadow,tex*1.16).rgb;
      float texture2=texture2D(meadow,tex*.147).g;
      float grain=texture2D(meadow,tex*4.716).g;
      float paving=texture2D(cityField,fieldCoords).r;
      vec2 greenway=greenwayPosition(vRoadWorld.xz);
      float skirt=smoothstep(.036,.636,vHollow);
      paving*=1.-skirt;
      float yard=smoothstep(.28,.65,paving+.88*loam.g-.39*texture2)*(1.-skirt);

        float forest=smoothstep(.55,.88,turf.g);
        vec3 lawn=loam*vec3(.92,1.17,.698)*(.534+5.73*texture2+1.51*grain);
        float clumps=texture2D(meadow,tex*.031).r;
        vec3 dry=mix(vec3(.001,.006,.003),vec3(.044,.045,.009),smoothstep(.017,.107,clumps));
        lawn=1.023*lawn+dry*(.57+3.16*loam.g);
        lawn*=mix(vec3(1.),vec3(.705,.679,.573),forest);
        float trim=1.-smoothstep(.003,.018,abs(turf.r-.102));
        trim*=1.-step(385.,length(vRoadWorld.xz-vec2(-2194.,-318.)));
        lawn=mix(lawn,vec3(.095,.173,.027)*(.512+4.99*loam.g+.944*grain),trim*.784);
        vec3 sand=vec3(.513,.379,.199)*(.58+1.58*grain+1.51*texture2);
        vec3 base=mix(sand,lawn,smoothstep(.035,.186,turf.g));
        base=mix(base,vec3(.057,.061,.025)*(.476+2.28*dirt+3.46*grain+1.23*texture2),smoothstep(.161,.537,turf.r+loam.g*.483));
        diffuseColor.rgb=mix(base,avenuePaving(vRoadWorld.xz,diffuseColor.rgb)*(.813+.72*dirt),yard);
        diffuseColor.rgb*=.864+.136*abs(2.*yard-1.);
        vec3 lot=texture2D(yardAsphalt,vRoadWorld.xz*.119).rgb;
        float oil=smoothstep(.011,.089,dirt*.5+grain*.39);
        diffuseColor.rgb=mix(diffuseColor.rgb,lot*(.336+oil*.317+texture2*.48),smoothstep(.939,.987,turf.g)*(1.-skirt));

      float wear=greenwayTrail(greenway);
      if(wear>.05){
        float edge=wear+1.23*(grain-.087)+.98*(texture2-loam.g);
        float compact=smoothstep(.48,1.08,edge+.923*(texture2-.095));
        vec3 soil=mix(vec3(.121,.083,.045),vec3(.358,.248,.133),compact);
        soil*=.503+2.01*grain+1.34*dirt+1.42*texture2;
        diffuseColor.rgb=mix(diffuseColor.rgb,soil,smoothstep(.272,.761,edge));
      }

      // darken the bed independently of the asphalt on the deck overhead
      vec2 bridge=mat2(.960113,.279612,-.279612,.960113)*(vRoadWorld.xz+vec2(2244.65,699.85));
      float shade=(1.-smoothstep(6.51,11.114,abs(bridge.y+16.13)))*(1.-smoothstep(12.,16.,abs(bridge.x)));
      float workZone=(1.-smoothstep(8.,11.,abs(bridge.y)))*(1.-smoothstep(12.,17.,abs(bridge.x)));
      float bankShade=smoothstep(.063,3.54,vHollow);
      diffuseColor.rgb*=1.-(.639*shade+.58*workZone)*skirt;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.764,.808,.881),bankShade);
    `,
        );

        shader.fragmentShader = shader.fragmentShader.replace(
            '#include <color_fragment>',
            `${square}\n#include <color_fragment>`,
        );

        shader.fragmentShader = shader.fragmentShader.replace(
            '#include <opaque_fragment>',
            `${ripples}\n#include <opaque_fragment>`,
        );
    };

    const ground = mesh(world.floor, patch(), material);
    ground.frustumCulled = false;
    ground.receiveShadow = true;
    return (x, z) => ground.position.set(Math.round(x / 80) * 80, 0, Math.round(z / 80) * 80);
};
