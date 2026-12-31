import {getRidgeHeight} from '../../physics/road-shocks.js';

export const hasRaisedCrossing = (ridge, crossing) =>
    ridge.type === 2 && Math.abs(crossing.d - ridge.d) < 0.237;

// use the road marking pages so a neighbourhood full of speed tables costs no extra draw calls
export const addSpeedTableMeshes = (cityData, markings) => {
    for (const r of cityData.ridges) {
        markings.add(r.x, r.z, ({vertex, quad}) => {
            const {half, run, flat, type, id, s, c} = r;
            const rubber = type === 0;
            const edge = rubber ? 0.142 : 0.163;
            const depth = run - flat;

            const samples = rubber
                ? [1, 0.953, 0.834, 0.671, 0.499, 0.301, 0]
                : [1, 0.893, 0.773, 0.628, 0.479, 0.323, 0.162, 0];

            const shoulder = samples.map(q => depth * q + flat);

            const length = shoulder.map(v => -v);

            // a rounded crest has one centre sample shared by both slopes
            for (let i = shoulder.length - (flat ? 1 : 2); i >= 0; i--) {
                length.push(shoulder[i]);
            }

            const n = Math.ceil(((half - edge) * 2) / 2.32);
            const across = Array.from({length: n + 1}, (_, i) => (half - edge) * ((2 * i) / n - 1));

            if (rubber) {
                across.unshift(0.101 - half, 0.043 - half, 0.016 - half);
            }

            if (rubber) {
                across.push(half - 0.101, half - 0.043, half - 0.016);
            }

            across.push(half);
            across.unshift(-half);
            const fading = id < 0 ? 1 : 0.426 + 0.432 * (0.5 + 0.5 * Math.cos(id * 0.1941));
            // pack the profiles with lane pitch and road station
            let style;

            if (rubber) {
                style = run < 0.4 ? 0 : 1;
            } else if (type === 2) {
                style = r.r.zebras?.some(p => hasRaisedCrossing(r, p)) ? 5 : 4;
            } else {
                style = run > 2 ? 3 : 2;
            }

            const material = 16 * style + r.r.stripe;
            const grade = 4 + 2 * Math.round(r.d) + fading;
            let row;

            for (const v of length) {
                const end = Math.abs(v) >= run - 0.001;
                const next = [];

                for (let i = 0; i < across.length; i++) {
                    const key = across[i];
                    let u = key;

                    if (rubber && Math.abs(u) > half - 0.14) {
                        const extra = Math.abs(u) - half + 0.14;

                        u =
                            Math.sign(u) *
                            (half - 0.14 + extra * Math.sqrt(Math.max(0.001, 1 - (v / run) ** 2)));
                    }

                    const x = r.x + c * u + s * v,
                        z = r.z + s * u - c * v;

                    const base = cityData.land(x, z) + r.top + r.r.rank * 0.0028;
                    const rim = end || !i || i === across.length - 1;

                    let surfaceOffset;

                    if (rim) {
                        surfaceOffset = -0.014;
                    } else {
                        surfaceOffset = rubber ? 0.009 : 0.007;
                    }

                    const h = base + getRidgeHeight(r, u, v) + surfaceOffset;

                    const bu =
                        (getRidgeHeight(r, u + 0.012, v) - getRidgeHeight(r, u - 0.012, v)) / 0.024;

                    const bv =
                        (getRidgeHeight(r, u, v + 0.012) - getRidgeHeight(r, u, v - 0.012)) / 0.024;

                    const scale = 1 / Math.sqrt(1 + bu * bu + bv * bv);

                    const nx = -(bu * c + bv * s) * scale,
                        nz = (bv * c - bu * s) * scale;

                    next.push(vertex(x, h, z, nx, scale, nz, u, v, half, material, -grade));

                    if (row && i) {
                        quad(row[i - 1], row[i], next[i - 1], next[i]);
                    }
                }

                row = next;
            }
        });
    }
};

export const speedTableShaderSource = `
  if(vPigment.b< -2.5){
    vec2 uv=vMapUv;
    float halfWidth=vPigment.r;
    float age=clamp(mod(-vPigment.b,2.),0.,1.);
    float style=floor(vPigment.g/16.);
    float span=style<.5?-.259:style<1.5?-.462:style<2.5?1.829:style<3.5?2.052:3.;
    float across=abs(uv.x),v=abs(uv.y);
    float aa=clamp(length(fwidth(uv))*.421,.0003,.232);
    float edge=halfWidth-across;
    float grit=texture2D(map,vRoadWorld.xz*.728).g;
    float dust=texture2D(map,vRoadWorld.xz*.237).r;
    vec3 chips=texture2D(repair,vRoadWorld.xz*.462).rgb;
    float binder=texture2D(repair,vRoadWorld.xz*.246+vec2(.427,.076)).g;
    float broken=smoothstep(.062,.211,chips.g+.55*binder+.163*grit);
    float lightness=.768+.26*grit+.29*dust;
    if(span<0.){
      // moulded modules, end caps, reflective inserts and pairs of inset fasteners
      float outer=-span;
      bool wide=outer>.39;
      float block=wide?.49:.503;
      vec2 local=vec2(mod(uv.x+halfWidth-.14,block)-block*.5,uv.y);
      float cap=1.-smoothstep(.133,.148,edge);
      float ring=min(.5*block-abs(local.x),outer-v);
      float split=1.-smoothstep(.002,.006+aa,ring);
      vec2 peg=abs(local)-vec2(.183,wide?.328:.142);
      float bolt=length(peg);
      float collar=1.-smoothstep(.019,.023+aa,bolt);
      float screw=1.-smoothstep(.009,.013+aa,bolt);
      float tread=length(fract(uv*vec2(23.,26.))-.5);
      float stud=1.-smoothstep(.147,.235+aa*9.,tread);
      float stamp=1.-smoothstep(.007,.032,aa);
      float rubber=.0197+.0174*stud*stamp+.014*grit-.017*split;
      vec3 tint=vec3(.923,.929,1.)*rubber*lightness*(1.-.276*cap);
      float cols=abs(mod(local.x+.5*block,block*.5)-block*.25);
      float rows=wide?abs(mod(uv.y+.105,.21)-.105):abs(v-.156);
      float trim=1.-smoothstep(-aa,aa,max(cols-(wide?.055:.061),rows-(wide?.059:.062)));
      float tape=trim*step(v,wide?.336:.231)*(1.-cap);
      vec3 honey=vec3(1.,.559,.019)*(.684+.365*age)*lightness;
      tint=mix(tint,honey,tape*(.76+.24*broken));
      tint=mix(tint,vec3(.0057),collar*stamp);
      tint=mix(tint,vec3(.227,.218,.193),screw*stamp);
      diffuseColor.rgb=tint*(.48+.52*smoothstep(-.004,.074,edge));
    }else{
      // two staggered rows at each end of the asphalt ramp
      float extent=span>2.65?2.287:span;
      float cell=halfWidth*2./floor(halfWidth*2./.423+.5);
      float m=(uv.x+halfWidth)/cell;
      float distanceToEdge=extent-v;
      float y=(distanceToEdge-.058)/cell;
      float pattern=mod(floor(m)+floor(y),2.);
      float l=min(.5-abs(fract(m)-.5),.5-abs(fract(y)-.5))*cell;
      float range=smoothstep(.001,.008+aa,min(y,2.-y)*cell);
      float checked=mix(.5,pattern,smoothstep(0.,aa,l))*range;
      float streak=.5+.5*cos((uv.x-.018*sin(v))*3.84);
      float joint=1.-smoothstep(.008,.073+aa,distanceToEdge);
      vec3 tar=clamp(.427+3.163*chips+1.12*binder,vec3(.431),vec3(1.862));
      vec3 grey=vec3(.091,.091,.092)*tar*(1.079-.227*age)*lightness*(1.-.151*streak-.336*joint);
      float ink=.97-.138*streak-.493*(1.-age);
      vec3 tint=mix(grey,vec3(.85,.854,.844)*lightness,checked*ink*(.511+.489*broken));
      if(style>4.5){
        float band=abs(mod(uv.x+.253,1.012)-.506);
        float white=1.-smoothstep(.259-aa,.259+aa,band);
        vec3 paint=mix(vec3(1.,.693,.084),vec3(.973,.961,.946),white);
        float mask=(1.-smoothstep(1.386-aa,1.386+aa,v))*smoothstep(.082,.156+aa,edge);
        tint=mix(tint,paint*lightness,mask*ink*(.783+.217*broken));
      }
      diffuseColor.rgb=tint;
    }
  }`;
