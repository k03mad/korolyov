import * as T from 'three';

import {createReflectedView} from '../camera/reflected-view.js';
import {createCanvasTexture, mesh, vec, standard} from '../geometry/primitives.js';

import {prepareLights, applyCityLighting} from './materials.js';

const slice = (image, x, y, w, h) =>
    createCanvasTexture(768, 768, (ctx, a, b) =>
        ctx.drawImage(
            image,
            x * image.width + 2,
            y * image.height + 2,
            image.width * w - 4,
            image.height * h - 4,
            0,
            0,
            a,
            b,
        ),
    );

let environment;

export const setupAtmosphere = (W, images) => {
    const {scene, quality} = W;
    const {panorama, trees, atlas, dayImage, asphalt, taiga, ...local} = images;
    Object.assign(W, local);
    W.highBeam = false;
    prepareLights(W);
    // blend the horizon into the tree line at the edge of the city
    const distance = [0.001068, 0.000893, 0.000789][quality];
    scene.fog = new T.FogExp2(0xc2_d8_e8, distance);
    const mountainTexture = new T.Texture(taiga);
    mountainTexture.colorSpace = T.SRGBColorSpace;
    mountainTexture.wrapS = T.MirroredRepeatWrapping;
    mountainTexture.needsUpdate = true;
    W.mountainTexture = mountainTexture;
    const skyTexture = new T.Texture(dayImage);
    skyTexture.colorSpace = T.SRGBColorSpace;
    skyTexture.wrapS = T.ClampToEdgeWrapping;
    skyTexture.needsUpdate = true;
    W.skyTexture = skyTexture;

    const skyMat = new T.ShaderMaterial({
        uniforms: {
            tex: {value: skyTexture},
            peaks: {value: mountainTexture},
            fogCol: {value: scene.fog.color},
        },
        side: T.BackSide,
        depthWrite: false,
        vertexShader: `varying vec3 vDir;
    void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `varying vec3 vDir; uniform sampler2D tex,peaks;
    uniform vec3 fogCol;
    // overlap the two edges of the panorama while keeping the sun at its bearing
    vec3 sky(vec2 uv){
      float u=fract(uv.x+.304*(1./.916-1.))*.916;
      vec3 color=textureLod(tex,vec2(u,uv.y),0.).rgb;
      if(u<.084)color=mix(textureLod(tex,vec2(u+.916,uv.y),0.).rgb,color,smoothstep(.0,.084,u));
      return color;
    }
    void main(){
      vec3 d=normalize(vDir);
      vec2 uv=vec2(atan(d.x,-d.z)/6.2831853+.25,asin(d.y)*.65+.08);
      vec3 c=sky(vec2(uv.x,uv.y*1.35+.057));
      c=mix(fogCol,c,smoothstep(.002,.096,d.y));
      {
        float rad=(uv.x-.25)*6.2831853;
        float width=uv.x*4.-.67-.12*sin(rad*2.);
        // a low belt of woods blends into the same haze as the distant tower blocks
        float v=.188+d.y*26.73+.047*sin(rad*13.)+.037*sin(rad*27.)+.068*cos(rad*63.);
        float cover=smoothstep(-.004,.003,d.y)*.241*(1.-smoothstep(.005,.023,d.y));
        // remove whole panorama turns from the mip footprint at the atan seam
        vec2 st=vec2(width,v);
        vec2 dx=dFdx(st),dy=dFdy(st);
        dx.x-=round(dx.x);
        dy.x-=round(dy.x);
        vec4 mountain=textureGrad(peaks,st,dx,dy);
        vec2 tiling=vec2(.5,1.471);
        vec4 back=textureGrad(peaks,st*tiling+vec2(.792,.157),dx*tiling,dy*tiling);
        mountain=mix(mountain,back,(1.-smoothstep(.0,.13,abs(fract(width+.5)-.5)))*.32*back.a);
        vec3 rock=mountain.rgb*vec3(.69,.792,.653);
        float haze=exp(-max(.0,d.y)*9.13);
        rock=mix(rock,fogCol,.153+.517*haze);
        c=mix(c,rock,mountain.a*cover);
      }
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`,
    });

    W.sky = mesh(scene, new T.SphereGeometry(1870, 48, 36), skyMat);
    W.sky.renderOrder = -10;

    W.moveSky = position => {
        W.sky.position.copy(position);
        W.sky.updateMatrixWorld();
    };

    const hemi = new T.HemisphereLight(0xd4_e7_ff, 0xd9_d3_c7, 1.59);
    scene.add(hemi);
    const key = new T.DirectionalLight(0xff_f6_e1, 2.3);
    key.castShadow = quality !== 0;
    key.shadow.camera.layers.enableAll();
    key.shadow.mapSize.setScalar(quality === 2 ? 2048 : 1024);

    Object.assign(key.shadow.camera, {
        left: -36,
        right: 36,
        top: 36,
        bottom: -36,
        near: 1,
        far: 240,
    });

    key.shadow.bias = -0.00032;
    key.shadow.normalBias = 0.045;
    key.shadow.radius = 2;
    scene.add(key, key.target);
    W.sun = key;
    W.lightOffset = vec(36, 96, -84);

    if (!environment) {
        environment = new T.Texture(panorama);
        environment.mapping = T.EquirectangularReflectionMapping;
        environment.colorSpace = T.SRGBColorSpace;
        environment.needsUpdate = true;
    }

    W.env = environment;
    scene.environment = environment;
    scene.environmentIntensity = 0.503;

    W.groundMap = i => {
        const texture = slice(atlas, (i % 2) * 0.5, Math.floor(i / 2) * 0.5, 0.5, 0.5);
        texture.colorSpace = T.SRGBColorSpace;
        texture.needsUpdate = true;
        texture.anisotropy = quality ? 8 : 2;
        texture.wrapT = T.MirroredRepeatWrapping;
        texture.wrapS = T.MirroredRepeatWrapping;
        return texture;
    };

    W.streetMap = i => {
        const texture = slice(asphalt, (i % 2) * 0.5, Math.floor(i / 2) * 0.5, 0.5, 0.5);
        texture.wrapT = i === 2 ? T.RepeatWrapping : T.MirroredRepeatWrapping;
        texture.wrapS = texture.wrapT;
        texture.anisotropy = quality ? 8 : 2;
        return texture;
    };

    const map = W.streetMap(0);

    const road = standard(0xc2_c3_cb, 0.04, 0.942, {
        map,
        bumpMap: map,
        bumpScale: 0.036,
    });

    W.roadMat = road;

    W.target = quality
        ? new T.WebGLRenderTarget(quality === 2 ? 1024 : 640, quality === 2 ? 640 : 384, {
              type: T.HalfFloatType,
          })
        : null;

    if (W.target) {
        W.reflect = createReflectedView(W);
    }

    applyCityLighting(W, road);
    W.treeTexture = trees;
};
