import * as T from 'three';

// mirror individual photos inside the atlas, preserving derivatives for oblique views
const surfaceCode = `
uniform sampler2D wearAtlas;
vec3 aggregate(vec2 pt,vec2 corner){
  vec2 uv=1.-abs(mod(pt,2.)-1.);
  return textureGrad(wearAtlas,corner*.5+.013+uv*.474,dFdx(pt)*.474,dFdy(pt)*.474).rgb;
}
float sector(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.37321,.31098,.33012));
  q+=dot(q,q.yzx+31.75);
  return fract((q.x+q.y)*q.z);
}
vec3 bedding(vec3 base,vec2 roadCoord,float margin,float curve,float strip){
  vec2 metric=vec2(roadCoord.x,roadCoord.y+.046*roadCoord.x);
  float tread=aggregate(metric*.0486,vec2(.0,1.)).g;
  vec3 chips=aggregate(mat2(.9737,.2278,-.2278,.9737)*metric*.101,vec2(.0));
  vec3 tar=aggregate(metric*vec2(.097,.119)+vec2(.321,.243),vec2(.0,1.));
  float bias=sin(roadCoord.y*.087+roadCoord.x*.249)+1.2*sin(roadCoord.y*.0415-1.189);
  float area=smoothstep(.125,.187,tread+bias*.017);
  vec3 paint=mix(chips*5.79,tar*7.52,area);
  base*=clamp(mix(vec3(1.),paint,.718),vec3(.313),vec3(2.42));
  float shoulder=1.-smoothstep(.19,1.95,margin+.671*(chips.r-.19)-.095*bias);
  vec3 debris=aggregate(metric*.173+vec2(.0,.486),vec2(1.,.0));
  float dust=shoulder*smoothstep(.045,.174,debris.g+chips.g*.36);
  base=mix(base,debris*vec3(.515,.445,.414),dust*.91);
  float patches=smoothstep(.019,.116,tar.g)*smoothstep(.002,.059,chips.g);
  base*=.691+patches*.348;
  if(curve>.0){
    // break up the rubber arcs so there is no repeated seam across the corner
    vec2 k=metric*vec2(.091,.077)+vec2(.542,.031);
    vec2 st=abs(fract(k)-.5);
    float line=smoothstep(.0,.18,.5-max(st.x,st.y));
    float rubber=aggregate(k,vec2(1.)).r;
    float mark=1.-smoothstep(.031,.102,rubber);
    base*=1.-curve*line*mark*(1.-shoulder)*.61;
  }
  if(strip>.1){
    // offset the cut at each lane, with a darker sealed edge around the repair
    float col=floor(roadCoord.x/strip);
    float row=roadCoord.y+sector(vec2(col,8.))*26.21;
    vec2 zone=vec2(col,floor(row/22.31));
    float roll=sector(zone+5.73);
    vec2 mid=vec2(strip*(.391+.184*sector(zone)),5.+13.*sector(zone+.51));
    vec2 halfBox=vec2(strip*(.157+.277*sector(zone+.761)),.81+2.669*sector(zone+.197));
    vec2 p=abs(vec2(roadCoord.x-col*strip,mod(row,22.31))-mid)-halfBox;
    float d=max(p.x,p.y)+.21*(chips.g-.157);
    float band=max(.013,.029+.33*(fwidth(roadCoord.x)+fwidth(roadCoord.y)));
    float rim=1.-smoothstep(.012,.036+band,abs(d));
    float coat=(1.-smoothstep(-band,band,d))*(.245+.09*sector(zone+.37));
    base*=1.-step(.879,roll)*(coat+rim*.215);
  }
  return base;
}
`;

export const applyRoadWear = (world, shader) => {
    if (!world.quality) {
        return;
    }

    if (!world.wearAtlas) {
        const map = new T.Texture(world.roadwear);
        world.wearAtlas = map;
        map.colorSpace = T.SRGBColorSpace;
        map.anisotropy = world.quality === 2 ? 8 : 4;
        map.needsUpdate = true;
    }

    shader.uniforms.wearAtlas = {value: world.wearAtlas};
    shader.fragmentShader = `${surfaceCode}\n${shader.fragmentShader}`;
};

export const getRoadGrainShader = (world, uv, margin, curve = '0.', lane = '0.') => {
    if (!world.quality) {
        return '';
    }

    return `diffuseColor.rgb=bedding(diffuseColor.rgb,${uv},${margin},${curve},${lane});`;
};
