import * as T from 'three';

// balanced pairs keep the mean of every two exposures at the centre of the pixel
const samples = [
    [0.1875, 0.4375],
    [-0.1875, -0.4375],
    [0.4375, -0.1875],
    [-0.4375, 0.1875],
    [-0.0625, 0.3125],
    [0.0625, -0.3125],
    [0.3125, 0.0625],
    [-0.3125, -0.0625],
];

// reproject the town and the moving player's body separately, using world distance for disocclusion
const resolve = `
  uniform sampler2D presentFrame,history,zDepth;
  uniform mat4 eye,prior,invProject;
  uniform vec2 pixel;
  uniform vec4 subject,priorSubject;
  uniform float confidence;
  uniform bool inside;
  uniform sampler2D cab;
  uniform mat4 beforeSeat,fromSeat,fromWheel,beforeWheel;
  varying vec2 vUv;
  vec3 colour(vec3 rgb){
    return vec3(.25*rgb.r+.5*rgb.g+.25*rgb.b,.5*(rgb.r-rgb.b),.5*rgb.g-.25*(rgb.r+rgb.b));
  }
  vec3 rgb(vec3 v){return vec3(v.x+v.y-v.z,v.x+v.z,v.x-v.y-v.z);}
  vec3 currentPixel(vec2 uv){return colour(texture2D(presentFrame,uv).rgb);}
  void main(){
    vec4 old;
    float depth;
    float driver=inside?texture2D(cab,vUv).x:1.;
    if(driver<.99999){
      vec4 v=fromSeat*vec4(vUv*2.-1.,driver*2.-1.,1.);
      vec4 at=vec4(v.xyz/v.w,1.);
      vec4 local=fromWheel*at;
      bool wheel=dot(local.xy,local.xy)<.0412&&abs(local.z)<.062;
      old=wheel?beforeWheel*local:beforeSeat*at;
      depth=1./v.w;
    }else{
      float z=texture2D(zDepth,vUv).x;
      vec4 q=invProject*vec4(vUv*2.-1.,z*2.-1.,1.);
      vec3 localView=q.xyz/max(.000001,q.w);
      vec3 point=(eye*vec4(localView,1.)).xyz;
      depth=-localView.z;
      vec3 rel=point-subject.xyz;
      vec3 offset=vec3(dot(rel.xz,vec2(cos(subject.w),sin(subject.w))),rel.y,
                       dot(rel.xz,vec2(-sin(subject.w),cos(subject.w))));
      if(all(lessThan(abs(offset),vec3(1.115,1.036,2.426)))){
        vec2 axis=vec2(cos(priorSubject.w),sin(priorSubject.w));
        point=priorSubject.xyz+vec3(dot(offset.xz,axis*vec2(1.,-1.)),offset.y,dot(offset.xz,axis.yx));
      }
      old=prior*vec4(point,1.);
    }
    vec2 uv=old.xy/max(.01,old.w)*.5+.5;
    float stationary=1.-smoothstep(.2,5.75,length((vUv-uv)/pixel));
    vec4 src=texture2D(history,uv);
    float valid=confidence*step(.01,old.w)*step(.0,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
    float previousDepth=log2(1.+max(.0,old.w))*.0714286;
    float difference=abs(src.a-previousDepth);
    valid*=1.-smoothstep(.004,.026,difference)*(1.-stationary*.929);
    vec3 c=currentPixel(vUv),h=colour(src.rgb);
    vec2 e=vec2(pixel.x,.0),n=vec2(.0,pixel.y);
    vec3 a=currentPixel(vUv-e),b=currentPixel(vUv+e),d=currentPixel(vUv+n),f=currentPixel(vUv-n);
    vec3 lo=min(c,min(min(a,b),min(d,f)));
    vec3 hi=max(c,max(max(a,b),max(d,f)));
    vec3 mean=(a+b+d+f+c*2.)/6.;
    vec3 radius=.5*(hi-lo)+vec3(.012,.009,.009);
    vec3 center=.5*(hi+lo);
    vec3 dist=abs(h-center)/radius;
    float clip=max(max(dist.x,dist.y),dist.z);
    vec3 trimmed=center+(h-center)/max(1.,clip);
    float similarity=1.-smoothstep(1.1,3.8,clip);
    float keep=valid*(.69+.128*stationary)*(.37+.63*similarity);
    float edge=smoothstep(.062,.32,hi.x-lo.x);
    vec3 filtered=mix(c,mean,(.35-.246*valid)*edge);
    vec3 accumulated=mix(filtered,trimmed,keep);
    gl_FragColor=vec4(rgb(accumulated),log2(1.+max(.0,depth))*.0714286);
  }
`;

// track the cabin relative to the moving seat and keep the HUD out of the samples
export const createTemporalPass = (create, frame, common, cab) => {
    const frames = [0, 1].map(() => new T.WebGLRenderTarget(1, 1, {depthBuffer: false}));
    const {eye, prior, invProject, zDepth, pixel, subject} = common;

    const uniforms = {
        presentFrame: {value: frame},
        history: {value: null},
        eye,
        prior,
        invProject,
        zDepth,
        pixel,
        subject,
        inside: {value: false},
        cab: {value: cab},
        beforeSeat: {value: new T.Matrix4()},
        fromSeat: {value: new T.Matrix4()},
        fromWheel: {value: new T.Matrix4()},
        beforeWheel: {value: new T.Matrix4()},
        priorSubject: {value: new T.Vector4()},
        confidence: {value: 0},
    };

    const shader = create(resolve, uniforms);
    const snapshot = new T.Matrix4();
    let phase = 0;
    let active = 0;
    let reset = true;
    const seat = new T.Matrix4();
    const clip = new T.Matrix4();
    const rim = new T.Matrix4();
    let jitter = samples[0];

    const expose = (cam, render) => {
        const projection = cam.projectionMatrix;
        snapshot.copy(projection);

        if (!reset) {
            projection.elements[8] -= 2 * jitter[0] * pixel.value.x;
            projection.elements[9] -= 2 * jitter[1] * pixel.value.y;
            cam.projectionMatrixInverse.copy(projection).invert();
        }

        render();
        projection.copy(snapshot);
        cam.projectionMatrixInverse.copy(projection).invert();
    };

    return {
        expose(cam, now, previous, cut, render) {
            const size = frame.image;
            const fresh = frames[0].width !== size.width || frames[0].height !== size.height;

            if (fresh) {
                for (const item of frames) {
                    item.setSize(size.width, size.height);
                }
            }

            const elapsed = now - previous;
            reset = fresh || cut || elapsed < 0.00012 || elapsed > 0.109 || previous < 0;

            if (reset) {
                phase = 0;
            }

            jitter = samples[phase++ % samples.length];
            expose(cam, render);
            clip.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
        },
        cockpit(cam, unit, wheel, render) {
            expose(cam, render);

            seat.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(
                unit.matrixWorld,
            );

            rim.multiplyMatrices(seat, wheel.matrix);
            uniforms.fromWheel.value.copy(wheel.matrix).invert();
            uniforms.fromSeat.value.copy(seat).invert();
        },
        finish(pass, inside = false) {
            uniforms.inside.value = inside;
            uniforms.history.value = frames[active].texture;
            uniforms.confidence.value = reset ? 0 : 1;
            active = 1 - active;
            pass(shader, frames[active]);
            uniforms.priorSubject.value.copy(subject.value);

            if (inside) {
                uniforms.beforeSeat.value.copy(seat);
                uniforms.beforeWheel.value.copy(rim);
            }

            prior.value.copy(clip);
            return frames[active].texture;
        },
        dispose() {
            shader.dispose();

            for (const item of frames) {
                item.dispose();
            }
        },
    };
};
