import * as T from 'three';

import {standard} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';
import {getStreetReflectionShader} from '../../engine/materials/shop-reflections.js';
import {getStoreMaterial} from '../shops/interior-glass.js';

import {getApartmentTexture} from './apartments/walls.js';

// each ribbon has a continuous arc-length coordinate even across concave and convex bays
const varyings = `
  varying vec3 vFacing;
  flat varying vec4 vMullion;
  flat varying vec4 vBand;
`;

const routines = `
  float cellHash(vec2 c){
    vec3 n=fract(c.xyx*vec3(.1323,.1589,.1367));
    n+=dot(n,n.yzx+22.717);
    return fract((n.x+n.y)*n.z);
  }
  float joint(float d,float span,float aa){
    return (1.-smoothstep(span-aa,span+aa,d))*min(1.,span*1.67/aa);
  }
  vec3 windowsBehind(sampler2D atlas,vec2 room,vec2 stepIn,vec2 size,float home,float id,float detail){
    float depth=mix(1.961,.343,home)*(.827+.446*fract(id*5.911));
    vec2 uv=room+depth*stepIn/size;
    float inside=smoothstep(.0,.046,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
    vec2 edge=mix(room,1.-room,step(vec2(0.),stepIn));
    vec2 reach=edge*size/max(abs(stepIn),vec2(.0001));
    float into=min(depth,min(reach.x,reach.y));
    vec2 projected=room+into*stepIn/size;
    float up=step(reach.y,reach.x)*step(.0,stepIn.y);
    vec3 walls=vec3(.106,.092,.078)*(.73+.381*id);
    vec3 ceiling=vec3(.326,.348,.383);
    float bar=abs(fract(projected.x*2.)-.5);
    float strip=(1.-smoothstep(.067,.09,bar))*smoothstep(.143,.267,into);
    ceiling+=vec3(1.,1.02,1.04)*strip*.867*(1.-home);
    vec3 sides=mix(walls,ceiling,up)*(.579+.335*into/depth);
    float slot=floor(fract(id*33.387)*16.);
    vec2 cell=vec2(mod(slot,4.),3.-floor(slot/4.));
    vec2 coord=clamp(uv,.0,1.)*.95+.025;
    vec3 picture;
    float lod=3.861-2.276*detail;
    if(home>.5){
      picture=textureLod(furnishings,(cell+coord)*.25,lod).rgb;
    }else{
      slot=id>.841?6.:id>.53?1.:id>.296?24.:id>.147?25.:7.;
      cell=vec2(mod(slot,4.),7.-floor(slot/4.));
      picture=textureLod(atlas,(cell+coord)*vec2(.25,.125),lod).rgb;
    }
    return mix(sides,picture,inside);
  }
`;

const surface = `
  float home=step(.5,vBand.y);
  float lift=1.-step(-.5,vBand.y);
  float blue=1.-step(-1.5,vBand.y);
  bool silver=vBand.y< -2.5;
  bool amber=vBand.y< -3.5;
  bool loggia=vBand.y>1.5;
  vec2 stepSize=vMullion.xy;
  vec2 xy=vMapUv;
  vec2 metres=xy*stepSize;
  float eyeDistance=length(vViewPosition);
  vec2 pixel=max(vec2(.001),.638*fwidth(metres));
  vec2 sheet=floor(xy);
  vec2 pos=fract(xy);
  float row=sheet.y;
  vec2 group=vec2(floor(xy.x/vMullion.w),row);
  vec2 seed=vec2(vBand.x*152.5+17.1,vBand.x*343.8);
  float id=cellHash(group+seed);
  float glassId=cellHash(sheet+seed.yx);
  float blinds=fract(id*41.531);
  vec2 seam=min(pos,1.-pos)*stepSize;
  float horizontal=joint(seam.y,.038,pixel.y);
  float vertical=joint(seam.x,.034,pixel.x);
  float frame=max(vertical,horizontal);
  float halfHeight=abs(pos.y-.5)*stepSize.y;
  float inset=max(0.,vMullion.z);
  if(vBand.z>.0){
    float wedge=(metres.y-vBand.w)*vBand.z;
    float delta=metres.x-wedge;
    float mixLine=smoothstep(-pixel.x,pixel.x,delta);
    inset=mix(.0,inset,mixLine);
  }
  float spandrel=smoothstep(stepSize.y*.5-inset-pixel.y,stepSize.y*.5-inset+pixel.y,halfHeight);
  spandrel*=step(.001,inset);
  float sill=joint(abs(halfHeight+inset-stepSize.y*.5),.041,pixel.y);
  float split=joint(halfHeight,.024,pixel.y)*step(-.5,vMullion.z);
  float paneLarge=1.-step(.25,inset);
  float sash=step(mod(sheet.x,vMullion.w),1.1)*home*paneLarge;
  float reveal=joint(seam.x,.068,pixel.x);
  float door=joint(abs(halfHeight-.613),.042,pixel.y);
  float handle=joint(abs(pos.y-.697)*stepSize.y,.019,pixel.y);
  frame=max(frame,max(sill,split*paneLarge));
  frame=max(frame,sash*max(door,reveal)*step(halfHeight,.634));
  frame=max(frame,handle*(1.-paneLarge)*step(.52,fract(id*51.41)));
  float shadow=joint(abs(halfHeight+inset-stepSize.y*.5+.053),.083,pixel.y);
  float seamOnMetal=joint(seam.x,.005,pixel.x);
  float joiner=joint(seam.y,.008,pixel.y);
  float trim=joint(seam.x,.008,pixel.x);
  vec3 rail=vec3(.682,.707,.713)*(.934+.137*glassId-.428*trim);
  vec3 panel=vColor.rgb*vec3(.914,1.061,1.246)*(.934+.115*glassId)*(1.-.327*max(joiner,seamOnMetal)-.228*shadow);
  vec3 face=normalize(vFacing);
  vec3 ray=normalize(vRoadWorld-cameraPosition);
  float proj=clamp(dot(face,-ray),.013,1.);
  vec3 right=vec3(face.z,0.,-face.x);
  vec2 bend=vec2(fract(glassId*7.51),fract(glassId*21.57))-.5;
  float curve=(pos.x*.9-.45)*(pos.y*.91-.455);
  vec3 varied=normalize(face+right*(bend.x*.028+curve*.012)+vec3(0.,bend.y*.023,0.));
  float detail=1.-smoothstep(74.,188.,eyeDistance);
  vec3 echo=streetImage(ray,varied,vRoadWorld,detail);
  float fresnel=pow(1.-proj,3.);
  vec3 base=vec3(.029,.069,.092)*(.686+.507*id+.272*glassId);
  vec3 highlight=echo*vec3(.644,.827,.85)*(.398+.536*fresnel)*(.807+.369*glassId);
  float win=step(.989,id);
  win*=.696+.304*step(.461,glassId);
  win=mix(win,.0,lift);
  float brightness=(.551+fract(id*19.161)*.813)*mix(.651,.934,home);
  vec2 stepIn=vec2(dot(ray,right),ray.y)/proj;
  vec2 span=vec2(stepSize.x*vMullion.w,stepSize.y-2.*inset);
  vec2 room=vec2(fract(xy.x/vMullion.w),clamp(((pos.y-.5)*stepSize.y)/span.y+.5,.0,1.));
  vec3 interior=vec3(.188,.163,.136);
  if(detail>.001){
    vec3 picture=windowsBehind(map,room,stepIn,span,home,id,detail);
    float shut=step(.868,blinds)*smoothstep(.042,.23,room.y-.482*id);
    float slats=1.+.118*cos(room.y*63.);
    picture=mix(picture,vec3(.511,.486,.415)*slats,shut);
    interior=mix(interior,picture,detail);
  }
  vec3 temperature=mix(vec3(.738,.927,1.34),vec3(1.41,.923,.567),home);
  if(blinds<.238)temperature=vec3(.89,1.,1.08);
  float lamps=win*brightness*.188;
  float keep=1.-.863*fresnel;
  float reflectionStrength=(1.-spandrel)*(1.-frame);
  float cornice=1.-smoothstep(.0,.181,min(room.y,1.-room.y));
  float slats=1.-.849*max(joint(abs(room.y-.864),.031,pixel.y/span.y),
    joint(abs(room.y-.116),.053,pixel.y/span.y));
  interior*=1.-.823*cornice;
  interior*=mix(slats,1.,home);
  float frostedPane=1.-smoothstep(.15,.472,room.y);
  interior*=1.-frostedPane*.497*(1.-home);
  vec3 backlight=vec3(.223,.282,.374)*step(.847,room.y)*lift;
  base+=backlight;
  vec3 enamel=vec3(.012,.014,.017)*inset;
  vec3 glazingLight=(highlight+interior*temperature*keep*lamps)*reflectionStrength;
  glazingLight+=enamel*step(.1,inset)*.81;
  base+=interior*vec3(.128,.156,.172)*keep;
  float edgeDark=joint(min(seam.x,seam.y),.071,max(pixel.x,pixel.y));
  base*=1.-.307*edgeDark;
  base=mix(base,vec3(.007,.026,.068)*(.63+.876*glassId),blue);
  glazingLight=mix(glazingLight,(highlight*.437+vec3(.004,.023,.091))*vec3(.367,.576,.946)*reflectionStrength,blue);
  if(silver){
    // cool reflective panes set in narrow graphite rails, with an enamel band over each slab
    rail=vec3(.029,.039,.046)*(.947+.337*glassId);
    base=vec3(.092,.13,.198)*(.871+.419*glassId)*(1.-.481*edgeDark);
    float shadowLine=1.-.281*joint(seam.y,.081,pixel.y);
    float skyline=1.-smoothstep(.067,.37,ray.y);
    float tintShift=.723+glassId*.316;
    base*=mix(1.,tintShift,skyline);
    panel*=shadowLine;
    vec3 shine=(echo*vec3(.869,.932,1.01)+vec3(.014,.019,.035))*(.513+.541*fresnel);
    glazingLight=shine*(.834+.226*glassId)*reflectionStrength*(1.-.226*skyline);
    glazingLight+=highlight*.082*spandrel;
  }
  if(amber){
    // bronze solar glass reflects a warmer and darker sky than the silver coating
    rail=vec3(.039,.022,.018)*(.943+.239*glassId);
    base=vec3(.103,.061,.043)*(.733+.353*glassId)*(1.-.264*edgeDark);
    float tinted=.708+.199*glassId;
    vec3 mirrored=echo*vec3(.964,.587,.39)*(.39+.38*fresnel);
    float depth=.788-.347*smoothstep(-.156,.39,ray.y);
    glazingLight=(mirrored+vec3(.029,.013,.008))*tinted*reflectionStrength*depth;
    glazingLight+=interior*vec3(1.,.706,.338)*keep*(lamps+.062)*reflectionStrength;
  }
  if(loggia){
    // full height black joinery with a coloured opaque panel over each floor slab
    rail=vec3(.039,.042,.044)*(.802+.431*glassId);
    float seal=max(vertical,step(.001,inset)*sill);
    panel*=vec3(1.,.945,.812);
    panel*=1.-.206*joint(seam.y,.022,pixel.y);
    // household balconies have clear panes with a dark frame, nets or curtains behind them
    float screen=step(.747,fract(id*7.31));
    float linen=.814+.164*cos(178.*room.x+glassId*5.)*detail;
    float unfurled=1.-smoothstep(.068,.237,abs(room.x-.5)-.067*blinds);
    vec3 fabric=mix(vec3(.441,.35,.29),vec3(.469,.48,.443),blinds)*linen;
    float cover=screen*(1.-unfurled);
    base=mix(base,vec3(.032,.036,.048),.432);
    base+=interior*vec3(.224,.211,.207)*keep;
    base=mix(base,fabric,.667*cover*keep);
    glazingLight-=highlight*(.687-.481*fresnel)*reflectionStrength;
    glazingLight+=highlight*.023*spandrel;
    frame=max(frame,seal);
  }
  diffuseColor.rgb=mix(mix(base,panel,spandrel),mix(rail,loggia?rail:panel*.913,spandrel),frame);
`;

const cladding = world => {
    if (world.curtainWall) {
        return world.curtainWall;
    }

    const {map} = getStoreMaterial(world);

    const glass = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.175, 0.332, {
            vertexColors: true,
            map,
            side: T.FrontSide,
        }),
        'curtain-wall',
    );

    const furnishings = getApartmentTexture(world);
    const stock = glass.onBeforeCompile;

    glass.onBeforeCompile = (shader, r) => {
        stock(shader, r);
        shader.uniforms.furnishings = {value: furnishings};

        shader.vertexShader = `${
            varyings
        }attribute vec4 mullion;attribute vec4 band;\n${shader.vertexShader.replace(
            '#include <uv_vertex>',
            `
        #include <uv_vertex>
        vMullion=mullion;
        vBand=band;
        vFacing=mat3(modelMatrix)*normal;
      `,
        )}`;

        shader.fragmentShader = `${
            varyings
        }uniform sampler2D furnishings;\n${getStreetReflectionShader(world, shader)}${
            routines
        }${shader.fragmentShader
            .replace('#include <map_fragment>', surface)
            .replace('#include <color_fragment>', '')
            .replace(
                '#include <roughnessmap_fragment>',
                'float roughnessFactor=mix(.587,.203,reflectionStrength);',
            )
            .replace(
                '#include <opaque_fragment>',
                `
        outgoingLight+=glazingLight;
        #include <opaque_fragment>
      `,
            )}`;
    };

    world.curtainWall = glass;
    return glass;
};

export const getCumulativeLengths = points => {
    const u = [0];

    for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i],
            [a, b] = points[i - 1];

        u.push(u[i - 1] + Math.hypot(x - a, z - b));
    }

    return u;
};

// points follow the outside of a floor from the viewer's left towards their right
export const buildGlassRibbon = (builder, points, bottom, top, options = {}) => {
    const {
        step = 1.311,
        h = 3.14,
        recess = 0,
        split = true,
        unit = 4,
        tint = 0xd6_d6_d4,
        home = false,
        slope = 0,
        offset = 0,
        seed = 0.174,
        lift = false,
        blue = false,
        silver = false,
        amber = false,
        loggia = false,
    } = options;

    const path = getCumulativeLengths(points);
    const length = path.at(-1);
    const n = options.n ?? Math.max(1, Math.round(length / step));
    const height = Array.isArray(top) ? top[0] - bottom : top - bottom;
    const rows = options.rows ?? Math.max(1, Math.round(height / h));
    const pitch = options.pitch ?? height / rows;
    const glass = cladding(builder.w);

    const strip = (ys, pathPoints = points) =>
        pathPoints.map(([x, z], i) => {
            const y = Array.isArray(ys) ? ys[i] : ys;
            return [x, y, z, (path[i] * n) / length, (y - bottom) / pitch];
        });

    builder.part(glass, 'mullion', [length / n, pitch, split ? recess : -1, unit], () => {
        let panelType;

        if (loggia) {
            panelType = 2;
        } else if (amber) {
            panelType = -4;
        } else if (silver) {
            panelType = -3;
        } else if (blue) {
            panelType = -2;
        } else if (lift) {
            panelType = -1;
        } else {
            panelType = home ? 1 : 0;
        }

        builder.part(glass, 'band', [seed, panelType, slope, offset], () =>
            builder.skin(glass, tint, [strip(bottom), strip(top, options.upper)]),
        );
    });
};

// at a shop window the mullions turn continuously from the shopfront into the soffit
export const buildGlassCove = (builder, width, base, radius, depth, n, seed) => {
    const mat = cladding(builder.w);
    const rows = [];

    let length = 0,
        previous;

    for (let i = 0; i <= 12; i++) {
        const a = (1.498 * i) / 12;

        const y = radius * Math.sin(a),
            z = (depth * (1 - Math.cos(a))) / (1 - Math.cos(1.498));

        if (i) {
            length += Math.hypot(y - previous[0], z - previous[1]);
        }

        rows.push([
            [-width * 0.5, base + y, z, 0, length],
            [width * 0.5, base + y, z, n, length],
        ]);

        previous = [y, z];
    }

    for (const row of rows) {
        for (const v of row) {
            v[4] *= 2 / length;
        }
    }

    builder.part(mat, 'mullion', [width / n, length * 0.5, 0, 3], () => {
        builder.part(mat, 'band', [seed, -2, 0, 0], () => builder.skin(mat, 0xff_ff_ff, rows));
    });
};

// a thin solid cap with coping around the outer edge, for irregular and curved outlines
export const buildGlassRoof = (
    builder,
    points,
    h,
    deep = 0.193,
    edge = 0x9c_a5_a7,
    top = 0x77_7e_84,
) => {
    const n = points.length;
    const layer = new T.BufferGeometry();
    const roof = points.flatMap(([x, z]) => [x, h, z]);
    layer.setAttribute('position', new T.Float32BufferAttribute(roof, 3));

    const indices = T.ShapeUtils.triangulateShape(
        points.map(([x, z]) => new T.Vector2(x, z)),
        [],
    ).flat();

    indices.reverse();
    layer.setIndex(indices);

    layer.computeVertexNormals();
    layer.setAttribute('uv', new T.Float32BufferAttribute(points.flat(), 2));
    builder.geometry(builder.matte, top, layer);

    for (let i = 0; i < n; i++) {
        const [x, z] = points[i],
            [u, v] = points[(i + 1) % n];

        builder.box(
            builder.metal,
            edge,
            0.5 * (x + u),
            h - deep * 0.5,
            0.5 * (z + v),
            Math.hypot(x - u, z - v) + 0.073,
            deep,
            0.16,
            Math.atan2(v - z, u - x),
        );
    }
};

export const ellipse = (x, z, r, d, start, end, n = 12) =>
    Array.from({length: n + 1}, (_, i) => {
        const a = start + ((end - start) * i) / n;
        return [x + r * Math.cos(a), z + d * Math.sin(a)];
    });
