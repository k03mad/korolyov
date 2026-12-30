import * as T from 'three';

import {clamp} from '../../core/planar.js';

import {createTemporalPass} from './temporal.js';

const vertexShader = `
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`;

const bright = `
varying vec2 vUv;
uniform sampler2D image;
uniform vec2 pixel;
void main(){
  vec3 c=vec3(0.);
  for(int x=-1;x<=1;x++){
    for(int y=-1;y<=1;y++){
      vec3 s=texture2D(image,vUv+pixel*vec2(float(x),float(y))*1.36).rgb;
      float lum=max(max(s.r,s.g),s.b);
      c+=min(s,vec3(2.2))*smoothstep(.458,1.08,lum);
    }
  }
  gl_FragColor=vec4(c*.111111,1.);
}`;

const blur = `
varying vec2 vUv;
uniform vec2 axis;
uniform sampler2D image;
void main(){
  vec3 c=texture2D(image,vUv).rgb*.216;
  c+=.243*(texture2D(image,vUv+axis*1.33333).rgb+texture2D(image,vUv-axis*1.33333).rgb);
  c+=.112*(texture2D(image,vUv+axis*3.23).rgb+texture2D(image,vUv-axis*3.23).rgb);
  c+=.037*(texture2D(image,vUv+axis*5.08).rgb+texture2D(image,vUv-axis*5.08).rgb);
  gl_FragColor=vec4(c,1.);
}`;

// spiral samples in view space, reconstructed directly from the resolved depth buffer
const occlusion = `
uniform sampler2D zDepth;
uniform mat4 invProject;
uniform vec2 pixel;
varying vec2 vUv;
vec3 positionAt(vec2 uv){
  vec4 q=invProject*vec4(uv*2.-1.,texture2D(zDepth,uv).r*2.-1.,1.);
  return q.xyz/q.w;
}
vec3 smallStep(vec3 a,vec3 b){return abs(a.z)<abs(b.z)?a:b;}
void main(){
  vec2 st=(floor(vUv/pixel)+.5)*pixel;
  vec3 center=positionAt(st);
  float z=-center.z;
  #ifdef DRIVER
    if(z>2.55){
  #else
    if(z>240.){
  #endif
    gl_FragColor=vec4(1.,z,0.,1.);return;
  }
  vec2 du=vec2(pixel.x,0.),dv=vec2(0.,pixel.y);
  vec3 h=smallStep(positionAt(st+du)-center,center-positionAt(st-du));
  vec3 v=smallStep(positionAt(st+dv)-center,center-positionAt(st-dv));
  vec3 normal=normalize(cross(h,v));
  #ifdef DRIVER
    float radius=clamp(z*.145,.047,.143);
  #else
    float radius=clamp(z*.147,.48,10.);
  #endif
  float pitch=clamp(radius/(z*invProject[1][1]*2.),.018,.126)/pixel.y;
  float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  float angle=noise*6.2831853;
  vec2 dir=vec2(cos(angle),sin(angle));
  mat2 rotate=mat2(-.73737,.67549,-.67549,-.73737);
  float sum=0.;
  for(int i=0;i<SAO_SAMPLES;i++){
    float step=(float(i)+.33+.67*noise)/float(SAO_SAMPLES);
    vec2 samplePt=clamp(st+floor(dir*(2.2+pitch*step*step)+.5)*pixel,pixel,1.-pixel);
    vec3 delta=positionAt(samplePt)-center;
    #ifdef DRIVER
      float d2=max(.0000001,dot(delta,delta));
      float light=max((dot(normal,delta)-.00038-.00017*z)*inversesqrt(d2)-.042,0.);
    #else
      float d2=max(.00001,dot(delta,delta));
      float light=max((dot(normal,delta)-.0039-.00048*z)*inversesqrt(d2)-.078,0.);
    #endif
    sum+=light*max(.0,1.-d2/(radius*radius));
    dir=rotate*dir;
  }
  float ambient=1.-clamp(sum*2.39/float(SAO_SAMPLES),0.,.77)*(1.-smoothstep(111.,236.,z));
  gl_FragColor=vec4(ambient,z,0.,1.);
}`;

// the sun occupies the same eight depth samples for every pixel of the frame
const finishVertex = `
uniform sampler2D zDepth;
uniform vec3 solar;
varying vec2 vUv;
varying float sunVisibility;
void main(){
  vUv=uv;
  gl_Position=vec4(position.xy,0.,1.);
  sunVisibility=0.;
  if(solar.z>0.){
    for(int k=0;k<8;k++){
      float t=float(k)*.7854;
      vec2 at=solar.xy+vec2(cos(t),sin(t))*.011;
      sunVisibility+=smoothstep(.999847,.999926,texture2D(zDepth,at).r);
    }
    sunVisibility*=.125*solar.z;
  }
}`;

const finish = `
uniform sampler2D image,glare,zDepth,screenShade;
uniform vec3 solar;
varying float sunVisibility;
uniform mat4 invProject,eye,prior;
uniform vec4 subject;
uniform float shutter,boost,grainT;
uniform vec2 pixel;
varying vec2 vUv;
float hash(vec2 p){
  return fract(52.982*.01*fract(dot(p,vec2(.06711056,.00583715)))*100.);
}
void main(){
  vec2 p=vUv-.5;
  float r2=dot(p,p);
  vec2 st=vUv;
  vec3 c=texture2D(image,st).rgb;
  float z=texture2D(zDepth,st).r;
  vec4 view=invProject*vec4(st*2.-1.,z*2.-1.,1.);
  vec3 span=mat3(eye)*(view.xyz/view.w);
  float limit=length(span);
  // a depth-reprojected shutter tracks scenery across turns and side-on fly-bys
  if(shutter>.0){
    vec3 point=eye[3].xyz+span;
    vec3 rel=point-subject.xyz;
    vec3 halfSize=vec3(1.054,.994,2.351);
    vec3 local=vec3(cos(subject.w)*rel.x+sin(subject.w)*rel.z,rel.y,
      -sin(subject.w)*rel.x+cos(subject.w)*rel.z);
    float cover=smoothstep(.03,.414,length(max(vec3(.0),abs(local)-halfSize)));
    vec4 old=prior*vec4(point,1.);
    vec2 shift=(st-.5-.5*old.xy/max(.01,old.w))*shutter;
    float amount=length(shift/pixel);
    float line=min(amount,22.+5.*boost)*cover;
    shift*=line/max(.0001,amount);
    if(line>.61){
      vec3 scene=c*1.41;
      float w=1.41;
      float jitter=hash(gl_FragCoord.xy)-.5;
      for(int i=0;i<SHUTTER;i++){
        float f=(float(i)+.5+.194*jitter)/float(SHUTTER);
        vec2 st1=st+shift*(f-.5);
        float oldDepth=texture2D(zDepth,st1).r;
        float gate=1.-smoothstep(.0,.028,(z-oldDepth)*max(2.,limit*.46));
        float bias=gate*(1.-abs(f-.5)*.732);
        scene+=texture2D(image,st1).rgb*bias;
        w+=bias;
      }
      c=mix(c,scene/w,smoothstep(.61,2.31,line));
    }
  }
  if(limit<271.){
    float depth=-view.z/view.w;
    float ambient=0.,weight=0.;
    for(int x=-1;x<=1;x++){
      for(int y=-1;y<=1;y++){
        #ifdef TEMPORAL
          if((x==0)!=(y==0))continue;
        #endif
        vec2 s=texture2D(screenShade,st+vec2(float(x),float(y))*pixel*1.94).rg;
        float k=1./(1.+abs(s.g-depth)*43./max(1.,depth));
        weight+=k;
        ambient+=s.r*k;
      }
    }
    ambient=(ambient+.11)/(weight+.11);
    c*=mix(ambient,1.,smoothstep(.17,1.1,max(max(c.g,c.b),c.r))*.77);
  }
  vec3 haze=texture2D(glare,st).rgb;
  vec2 stepv=pixel*12.;
  haze+=.155*(texture2D(glare,st+stepv).rgb+texture2D(glare,st-stepv).rgb+texture2D(glare,st+vec2(stepv.x,-stepv.y)).rgb+texture2D(glare,st+vec2(-stepv.x,stepv.y)).rgb);
  c+=haze*.082;
  // only the visible portion of the sun contributes to lens flare
  if(sunVisibility>.0){
    vec2 g=(st-solar.xy)*vec2(pixel.y/pixel.x,1.);
    float lift=exp(-length(g)*5.91)*.239;
    float glint=exp(-abs(g.y)*132.-abs(g.x)*5.24)*.256;
    vec2 lens=(p+.734*(solar.xy-.5))*vec2(pixel.y/pixel.x,1.);
    float halo=.018*exp(-abs(length(lens)-.068)*78.);
    c+=vec3(1.,.877,.683)*(lift+glint+halo)*sunVisibility;
  }
  // a gentle shoulder preserves reflections in the bright headlight pools
  c*=1.034;
  c+=vec3(.001,.002,.0042)*(1.-smoothstep(.0,.13,c.g));
  c=max(c-vec3(.0025),vec3(.0));
  vec3 over=max(c-.544,0.);
  c=min(c,vec3(.544))+over/(1.+over*1.82);
  c=pow(max(c,vec3(0.)),vec3(1.055,1.045,1.028))*vec3(1.054,1.035,1.012);
  c*=1.-smoothstep(.026,.52,r2)*.255;
  c+=.0032*(hash(gl_FragCoord.xy+grainT)-.5);
  gl_FragColor=vec4(c,1.);
  // store sRGB values for the same glass blend on the canvas and intermediate target
  gl_FragColor=sRGBTransferOETF(gl_FragColor);
}`;

// reuse the HDR colour and depth buffers after the road has reached the screen
const dashboardComposite = `
uniform sampler2D pane,shadeMap,zDepth;
uniform mat4 invProject;
uniform vec2 pixel;
varying vec2 vUv;
void main(){
  vec4 c=texture2D(pane,vUv);
  if(c.a<.0008)discard;
  float z=texture2D(zDepth,vUv).r;
  vec4 pos=invProject*vec4(vUv*2.-1.,z*2.-1.,1.);
  float d=-pos.z/pos.w;
  vec3 radiance=c.rgb/max(.001,c.a);
  if(z<.99999){
    float weight=.06,total=.06;
    for(int x=-1;x<=1;x++){
      for(int y=-1;y<=1;y++){
        #ifdef TEMPORAL
          if((x==0)!=(y==0))continue;
        #endif
        vec2 tap=texture2D(shadeMap,vUv+pixel*1.83*vec2(float(x),float(y))).rg;
        float k=1./(1.+abs(d-tap.y)*165.);
        total+=tap.x*k;
        weight+=k;
      }
    }
    float occ=total/weight;
    float l=max(max(radiance.r,radiance.g),radiance.b);
    radiance*=mix(occ,1.,smoothstep(.059,.624,l)*.73);
  }
  radiance*=1.025;
  vec3 top=max(radiance-.689,0.);
  radiance-=top*top/(top+.337);
  radiance*=1.-smoothstep(.106,.574,dot(vUv-.5,vUv-.5))*.245;
  gl_FragColor=vec4(radiance,c.a);
  gl_FragColor=sRGBTransferOETF(gl_FragColor);
}`;

// accumulate time over the frame budget so one long frame cannot trigger a resize
const adaptiveScale = (high = false) => {
    const levels = high ? [1, 0.916, 0.835, 0.756, 0.68] : [1, 0.91, 0.823, 0.752, 0.674, 0.604];
    const budget = high ? 1 / 48 : 1 / 55;
    let elapsed = 0;
    let frames = 0;
    let missed = 0;
    let level = 0;
    let debt = 0;
    let stable = 0;
    let settle = 0.27;
    let trial = 0;
    let recovery = 10;

    return dt => {
        if (!(dt > 0)) {
            return levels[level];
        }

        const step = Math.min(0.05, dt);
        trial = Math.max(0, trial - step);

        if (settle > 0) {
            settle -= step;
            return levels[level];
        }

        debt = clamp(debt + Math.min(0.018, step - budget), 0, 0.076);
        elapsed += step;

        if (step > 0.023) {
            missed++;
        }

        frames++;

        if (elapsed >= 0.85) {
            const rate = frames / elapsed;

            // repeated missed refreshes still look uneven at an average of 56–58 fps
            if (missed >= 2 && rate < (high ? 51 : 58.45)) {
                debt = 0.076;
            }

            stable = rate > (high ? 57 : 58.45) ? stable + elapsed : 0;
            missed = 0;
            frames = 0;
            elapsed = 0;
        }

        if (debt >= 0.076 && level < levels.length - 1) {
            const severe = frames >= 4 && frames < 23 * elapsed;
            level = Math.min(levels.length - 1, level + (severe ? 2 : 1));
            // avoid oscillation when raising the resolution immediately drops frames again
            recovery = trial > 0 ? 42 : 10;
            debt = 0;
            trial = 0;
            stable = 0;
            missed = 0;
            frames = 0;
            elapsed = 0;
            settle = 0.347;
        } else if (level && stable >= recovery && debt < 0.005) {
            level--;
            trial = 4.5;
            debt = 0;
            stable = 0;
            missed = 0;
            frames = 0;
            elapsed = 0;
            settle = 0.287;
            recovery = 10;
        }

        return levels[level];
    };
};

const create = (fragmentShader, uniforms) =>
    new T.ShaderMaterial({
        vertexShader,
        fragmentShader,
        depthTest: false,
        depthWrite: false,
        uniforms,
    });

const low = () => new T.WebGLRenderTarget(1, 1, {depthBuffer: false, type: T.HalfFloatType});

export const createOptics = (world, renderer) => {
    const high = world.quality === 2;

    if (!world.quality || !renderer.extensions.has('EXT_color_buffer_float')) {
        return {
            prepare: (s, c, prepareWorld) => renderer.compile(s, c, prepareWorld),
            render: (s, c) => renderer.render(s, c),
            dispose() {
                // direct rendering owns no post-processing targets
            },
        };
    }

    const adapt = adaptiveScale(high);
    let resolution = 1;

    const main = new T.WebGLRenderTarget(1, 1, {
        type: T.HalfFloatType,
        depthBuffer: true,
        depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
        samples: high ? 0 : Math.min(2, renderer.capabilities.maxSamples),
    });

    const worldDepth = main.depthTexture;
    const driverDepth = high ? new T.DepthTexture(1, 1, T.UnsignedIntType) : worldDepth;

    const shade = new T.WebGLRenderTarget(1, 1, {
        depthBuffer: false,
        type: T.HalfFloatType,
        format: T.RGFormat,
    });

    const solar = new T.Vector3(),
        sun = world.lightOffset.clone().normalize();

    const a = low();
    const b = low();
    const size = new T.Vector2(1, 1);
    const pixel = new T.Vector2(1, 1);
    const scene = new T.Scene();
    const camera = new T.Camera();

    const _black = new T.Color();

    const contact = create(occlusion, {
        pixel: {value: pixel},
        invProject: {value: null},
        zDepth: {value: main.depthTexture},
    });

    contact.defines.SAO_SAMPLES = high ? 14 : 11;

    const trim = create(occlusion, {
        pixel: {value: pixel},
        invProject: {value: null},
        zDepth: {value: driverDepth},
    });

    trim.defines = {SAO_SAMPLES: high ? 14 : 11, DRIVER: 1};

    const composite = create(dashboardComposite, {
        pane: {value: main.texture},
        shadeMap: {value: shade.texture},
        pixel: {value: pixel},
        zDepth: {value: driverDepth},
        invProject: {value: null},
    });

    composite.transparent = true;
    const isolate = create(bright, {image: {value: main.texture}, pixel: {value: pixel}});
    const spread = create(blur, {axis: {value: new T.Vector2()}, image: {value: a.texture}});

    const grade = create(finish, {
        screenShade: {value: shade.texture},
        solar: {value: solar},
        image: {value: main.texture},
        glare: {value: a.texture},
        zDepth: {value: main.depthTexture},
        eye: {value: null},
        invProject: {value: null},
        shutter: {value: 0},
        subject: {value: new T.Vector4()},
        prior: {value: new T.Matrix4()},
        boost: {value: 0},
        grainT: {value: 0},
        pixel: {value: pixel},
    });

    grade.vertexShader = finishVertex;
    grade.defines.SHUTTER = high ? 8 : 7;

    if (high) {
        composite.defines.TEMPORAL = 1;
        grade.defines.TEMPORAL = 1;
    }

    let previous = -1;
    // colour the road and glass at the same adaptive size, keeping the canvas and HUD fixed
    // gamma encoded source for the history buffer or the adaptive display
    const output = new T.WebGLRenderTarget(1, 1, {depthBuffer: false});

    const history = high
        ? createTemporalPass(create, output.texture, grade.uniforms, driverDepth)
        : null;

    const display = create(
        `
    varying vec2 vUv;
    uniform sampler2D frame;
    void main(){gl_FragColor=vec4(texture2D(frame,vUv).rgb,1.);}
  `,
        {frame: {value: output.texture}},
    );

    const quad = new T.Mesh(new T.PlaneGeometry(2, 2), isolate);
    quad.frustumCulled = false;
    scene.add(quad);
    const drawWorld = (stage, cam) => renderer.render(stage, cam);

    const pass = (m, t) => {
        renderer.setRenderTarget(t);
        quad.material = m;
        renderer.render(scene, camera);
    };

    return {
        // programs depend on the target colour space and the lights of the receiving scene
        prepare(group, cam, prepareWorld = group) {
            const preparePrevious = renderer.getRenderTarget();
            renderer.setRenderTarget(main);
            renderer.compile(group, cam, prepareWorld);
            renderer.setRenderTarget(preparePrevious);
        },
        adjust(dt) {
            resolution = adapt(dt);
        },
        render(stage, cam, pose, inside) {
            renderer.getDrawingBufferSize(size);

            if (resolution < 1) {
                const shorter = Math.min(size.x, size.y);

                const factor = Math.min(
                    1,
                    Math.max(
                        resolution,
                        Math.min(high ? 908 : 690, shorter) / Math.max(1, shorter),
                    ),
                );

                size.multiplyScalar(factor).round();
            }

            main.depthTexture = worldDepth;

            if (main.width !== size.x || main.height !== size.y) {
                if (high) {
                    driverDepth.dispose();
                    driverDepth.image.width = size.x;
                    driverDepth.image.height = size.y;
                    driverDepth.needsUpdate = true;
                }

                main.setSize(size.x, size.y);
                output.setSize(size.x, size.y);
                pixel.set(1 / size.x, 1 / size.y);
                // cap glare and occlusion samples on high density displays
                const scale = high ? clamp(Math.sqrt((size.x * size.y) / 4_080_000), 1, 1.23) : 1;
                const down = high ? 4 * scale : 5;
                a.setSize(Math.ceil(size.x / down), Math.ceil(size.y / down));
                b.setSize(a.width, a.height);
                shade.setSize(Math.ceil((0.5 * size.x) / scale), Math.ceil((0.5 * size.y) / scale));
            }

            renderer.setRenderTarget(main);

            if (history) {
                history.expose(cam, world.uniforms.windT.value, previous, world.cut, () =>
                    drawWorld(stage, cam),
                );
            } else {
                drawWorld(stage, cam);
            }

            contact.uniforms.invProject.value = cam.projectionMatrixInverse;
            pass(contact, shade);
            const u = grade.uniforms;
            pass(isolate, a);
            spread.uniforms.image.value = a.texture;
            spread.uniforms.axis.value.set(1.34 / a.width, 0);
            pass(spread, b);
            spread.uniforms.axis.value.set(0, 1.04 / a.height);
            spread.uniforms.image.value = b.texture;
            pass(spread, a);
            const speed = world.motion ? clamp(pose.speed / 48, 0, 1) : 0;
            u.boost.value = world.motion && pose.boosting ? 1 : 0;
            solar.copy(cam.position).addScaledVector(sun, 420).project(cam);
            solar.x = 0.5 + 0.5 * solar.x;
            solar.y = 0.5 + 0.5 * solar.y;

            solar.z =
                solar.z < 1 && solar.x > 0 && solar.y > 0 && solar.x < 1 && solar.y < 1
                    ? 0.67 * clamp(Math.min(solar.x, solar.y, 1 - solar.x, 1 - solar.y) * 12, 0, 1)
                    : 0;

            const now = world.uniforms.windT.value;
            const step = now - previous;
            const stable = step > 0.0005 && step < 0.108 && !world.cut;
            const expose = 0.0051 * speed * (1 + 0.31 * u.boost.value);
            u.shutter.value = stable ? Math.min(0.721, expose / step) : 0;
            u.subject.value.set(pose.x, pose.y + 0.894, pose.z, pose.yaw);
            u.eye.value = cam.matrixWorld;
            u.invProject.value = cam.projectionMatrixInverse;
            u.grainT.value = performance.now() * 0.001;
            pass(grade, output);

            if (!inside) {
                if (history) {
                    display.uniforms.frame.value = history.finish(pass);
                }

                pass(display, null);
            }

            previous = now;

            if (!history) {
                u.prior.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
            }
        },
        driver(stage, cam, unit, wheel) {
            const alpha = renderer.getClearAlpha(),
                rgb = renderer.getClearColor(_black);

            renderer.setClearColor(0, 0);
            main.depthTexture = driverDepth;
            renderer.setRenderTarget(main);

            if (history) {
                history.cockpit(cam, unit, wheel, () => drawWorld(stage, cam));
            } else {
                drawWorld(stage, cam);
            }

            renderer.setClearColor(rgb, alpha);
            trim.uniforms.invProject.value = cam.projectionMatrixInverse;
            pass(trim, shade);
            composite.uniforms.invProject.value = cam.projectionMatrixInverse;
            renderer.autoClear = false;
            pass(composite, output);
            renderer.autoClear = true;

            if (history && previous >= 0) {
                display.uniforms.frame.value = history.finish(pass, true);
            }

            pass(display, null);
        },
        dispose() {
            main.depthTexture = worldDepth;

            if (high) {
                driverDepth.dispose();
            }

            for (const item of [
                main,
                a,
                b,
                shade,
                contact,
                trim,
                composite,
                isolate,
                spread,
                grade,
                quad.geometry,
                display,
            ]) {
                item.dispose();
            }

            output.dispose();
            history?.dispose();
            renderer.setRenderTarget(null);
        },
    };
};
