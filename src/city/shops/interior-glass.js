import * as T from 'three';

import {basic, createCanvasTexture} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';
import {getStreetReflectionShader} from '../../engine/materials/shop-reflections.js';

// keep the eight rooms in each sheet separate as the atlas mip levels shrink
const displayAtlas = world => {
    let pitch;

    if (world.quality === 0) {
        pitch = 102;
    } else {
        pitch = world.quality === 1 ? 173 : 256;
    }

    const sheets = [world.interiors, world.localShops, world.streetShops, world.services];

    return createCanvasTexture(12 * pitch, 8 * pitch, ctx => {
        ctx.imageSmoothingQuality = 'high';

        for (let i = 0; i < 32; i++) {
            const n = Math.floor(i / 8),
                pic = sheets[n],
                r = Math.floor((i % 8) / 2);

            const x = (i % 2) * pic.width * 0.5;
            const cuts = n === 3 ? [0, 281, 529, 778, 1024] : [0, 256, 512, 768, 1024];

            const a = (cuts[r] * pic.height) / 1024,
                b = (cuts[r + 1] * pic.height) / 1024;

            ctx.drawImage(
                pic,
                x + 2,
                a + 3,
                pic.width * 0.5 - 4,
                b - a - 6,
                (i % 4) * pitch * 3,
                Math.floor(i / 4) * pitch,
                pitch * 3,
                pitch,
            );
        }
    });
};

// the street-facing glass is one opaque batch. Project sight lines into rooms in metres,
// using the existing paint probe for nearby reflections without rendering the town again
export const getStoreMaterial = world => {
    if (world.roomGlass) {
        return world.roomGlass;
    }

    const map = displayAtlas(world);

    const glass = applyCityLighting(
        world,
        basic(0xff_ff_ff, {vertexColors: true, side: T.FrontSide, map}),
        'showcase',
    );

    const stock = glass.onBeforeCompile;

    glass.onBeforeCompile = (shader, r) => {
        stock(shader, r);

        shader.vertexShader = `
      #ifdef USE_INSTANCING
        attribute vec4 detail;
      #else
        attribute vec4 room;
      #endif
      flat varying vec4 vRoom;
      varying vec3 vGlazing;
    ${shader.vertexShader.replace(
        '#include <uv_vertex>',
        `
      #include <uv_vertex>
      #ifdef USE_INSTANCING
        vRoom=detail;
        vGlazing=mat3(modelMatrix)*mat3(instanceMatrix)*normal;
      #else
        vRoom=room;
        vGlazing=mat3(modelMatrix)*normal;
      #endif
    `,
    )}`;

        shader.fragmentShader = `
      flat varying vec4 vRoom;
      varying vec3 vGlazing;
      ${getStreetReflectionShader(world, shader)}
      vec3 throughGlass(sampler2D atlas,vec2 coord,vec3 spot,vec3 ray,vec3 face){
        vec3 right=normalize(vec3(face.z,0.,-face.x));
        vec3 up=cross(face,right);
        float aligned=clamp(dot(face,-ray),.013,1.);
        vec2 stepIn=vec2(dot(ray,right),dot(ray,up))/aligned;
        vec2 size=vRoom.xy;
        float id=floor(vRoom.z+.001);
        vec2 cell=vec2(mod(id,4.),7.-floor(id/4.));
        vec2 start=size*coord;
        vec2 edge=mix(start,size-start,step(vec2(.0),stepIn));
        vec2 remaining=edge/max(vec2(.001),abs(stepIn));
        float distanceIn=min(min(remaining.x,remaining.y),vRoom.w);
        vec2 end=start+stepIn*distanceIn;
        vec2 pos=end/size;
        vec2 rear=(start+stepIn*vRoom.w)/size;
        vec2 uv=clamp(rear,.0,1.);
        vec2 scale=vec2(.244,.121);
        vec2 base=cell*vec2(.25,.125)+vec2(.003,.002);
        vec3 inside=textureGrad(atlas,base+uv*scale,dFdx(rear)*scale,dFdy(rear)*scale).rgb;
        float back=distanceIn/vRoom.w;
        vec2 tiles=vec2(end.x+end.y,distanceIn)*1.674;
        vec2 grid=abs(fract(tiles)-.5);
        float joint=smoothstep(.467,.498,max(grid.x,grid.y))*(1.-smoothstep(.067,.37,fwidth(tiles.x)+fwidth(tiles.y)));
        float detail=1.-smoothstep(43.,123.,distance(cameraPosition,spot));
        bool lobby=id==2.||id==6.||id==7.||id==12.||id==16.||id==17.||id==22.||id==24.||id==25.||id==29.;
        vec3 warm=lobby?vec3(.414,.448,.481):vec3(.173,.113,.067);
        float sidewall=step(remaining.x,remaining.y);
        float floorTile=1.-step(.0,stepIn.y);
        float upright=1.-smoothstep(.0,.079,pos.y);
        vec3 floorColor=warm*(.748+.147*cos(tiles.y*.534))*(1.-.281*joint*detail);
        vec2 bounced=clamp(vec2(pos.x,.46-.38*back),.0,1.);
        floorColor+=textureLod(atlas,base+bounced*scale,3.54).rgb*.172;
        vec3 ceiling=warm*vec3(.666,.687,.742);
        float lamp=abs(fract((end.x+.12)*.379)-.5);
        float bulb=(1.-smoothstep(.029,.05+fwidth(lamp),lamp))*smoothstep(.171,.28,distanceIn)*smoothstep(.0,.21,1.-back);
        ceiling+=bulb*(lobby?vec3(1.57,1.69,1.73):vec3(.93,.567,.252));
        vec3 side=warm*(.538+.152*sin(tiles.y*4.12))*(1.-.487*upright);
        vec3 walls=mix(mix(ceiling,floorColor,floorTile),side,sidewall);
        walls*=.581+.419*smoothstep(.0,.556,back);
        float fade=smoothstep(.948,1.,back);
        inside=mix(walls,inside,fade);
        inside*=.674+.326*smoothstep(.0,.213,min(min(edge.x,edge.y),min(size.x-edge.x,size.y-edge.y)));
        vec3 scene=streetImage(ray,face,spot,detail);
        float fresnel=pow(1.-aligned,3.);
        vec3 reflection=scene*(.288+.563*fresnel)*vec3(.875,.955,1.);
        float energy=.589*(1.-fresnel*.691);
        return inside*energy+reflection+vec3(.0041,.0058,.0071);
      }
    ${shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
        vec3 facing=normalize(vGlazing);
        vec3 ray=normalize(vRoadWorld-cameraPosition);
        diffuseColor.rgb*=throughGlass(map,vMapUv,vRoadWorld,ray,facing);
      `,
    )}`;
    };

    world.roomGlass = glass;
    return glass;
};

export const buildShopInterior = (
    builder,
    id,
    x,
    y,
    z,
    width,
    height,
    a = 0,
    tilt = 0,
    depth = 1.89,
    tint = 0xff_ff_ff,
) => {
    const mat = getStoreMaterial(builder.w);

    builder.part(mat, 'room', [width, height, id, depth], () =>
        builder.panel(mat, tint, x, y, z, width, height, a, tilt),
    );
};
