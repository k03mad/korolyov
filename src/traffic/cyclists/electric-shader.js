import {electricBikeSpec, scooterSpec} from './electric-vehicles.js';

const vec = a => `vec3(${a.join(',')})`;

// each instance stores the fleet slot above its wait fraction and emergency fade
export const ELECTRIC_MOTION_GLSL = `
  uniform float cycleClock;
  void glide(inout vec3 p,inout vec3 n){
    float trip=detail.x;
    float steer=detail.y;
    float index=floor(detail.w/256.);
    bool bike=index<8.;
    float state=detail.w-256.*index;
    float wait=floor(state+.00005)/192.;
    dissolve=2.*fract(state+.00005)-.0001;
    float h=bike?${electricBikeSpec.h}:${scooterSpec.h};
    float span=bike?${electricBikeSpec.axle}:${scooterSpec.axle};
    vec3 hub=vec3(0.,h,-span);
    vec3 grip=bike?${vec(electricBikeSpec.grip)}:${vec(scooterSpec.grip)};
    float spinBody=sin(trip*1.193)*.008;
    float heave=.006*sin(2.93*cycleClock+index)+.008*sin(.814*trip);
    vec3 shift=vec3(.041,-.028,-.021)*wait;
    vec3 pose=bike?vec3(0.,.888,.134):vec3(0.,1.04,.065);
    vec3 shoulder=shift+vec3(.077*steer+spinBody,heave,.014*sin(trip*.713));
    if(joint==1.||joint==2.){
      vec2 center=vec2(h,joint==2.?-span:span);
      mat2 roll=spin(-trip/h);
      p.yz=roll*(p.yz-center)+center;
      n.yz=roll*n.yz;
    }
    if(joint==2.||joint==4.){
      p=handle(p-hub,steer)+hub;
      n=handle(n,steer);
    }
    if(joint==7.){
      p+=mix(shift,shoulder,smoothstep(pose.y,pose.y+.339,p.y));
    }
    if(joint==8.){
      float look=steer*.633+.079*sin(cycleClock*1.413+index)+wait*.317*sin(cycleClock*2.114+index);
      vec2 neck=vec2(0.,bike?-.038:-.021);
      p.xz=spin(look)*(p.xz-neck)+neck;
      n.xz=spin(look)*n.xz;
      p+=shoulder;
    }
    if(joint>=9.){
      float side=joint<16.?-1.:1.;
      float limb=mod(joint-9.,7.);
      float foot=side>0.?wait:0.;
      vec3 sole=bike?vec3(side*.162,.305,.066):vec3(side*.03,.162,.042+.163*side);
      sole=mix(sole,vec3(bike?.291:.218,.004,.119),foot);
      if(limb==1.){
        mat2 footTurn=spin(bike?.079*side:.235+.119*side);
        p.xz=footTurn*p.xz;
        n.xz=footTurn*n.xz;
        p+=sole;
      }else if(limb<4.){
        vec3 hip=pose+vec3(side*.089,0.,0.)+shift;
        vec3 ankle=sole+vec3(0.,.104,.079);
        vec3 knee=elbow(hip,ankle,.437,.441,1.);
        knee.x+=side*(bike?.047:.018);
        if(limb==2.)linkTo(hip,knee,p,n);
        else linkTo(knee,ankle,p,n);
      }else{
        vec3 upper=pose+vec3(side*(bike?.191:.178),.408,bike?-.111:-.062)+shoulder;
        grip.x*=side;
        vec3 hand=handle(grip-hub,steer)+hub;
        vec3 wrist=hand+vec3(0.,.041,.039);
        vec3 hinge=elbow(upper,wrist,.303,.314,-1.);
        hinge.x+=side*(bike?.065:.042);
        if(limb==4.)linkTo(upper,hinge,p,n);
        else if(limb==5.)linkTo(hinge,wrist,p,n);
        else p+=hand;
      }
    }
    mat2 roll=spin(detail.z+spinBody*.45-.045*wait);
    p.xy=roll*p.xy;
    n.xy=roll*n.xy;
  }
`;

// fabric, case graphics, running lights and reflective strips share the rider draw call
export const buildDeliveryCase = (shader, map) => {
    shader.uniforms.cases = {value: map};

    shader.vertexShader = `varying vec3 vLabel;\n${shader.vertexShader.replace(
        '#include <color_vertex>',
        `
    #include <color_vertex>
    float pattern=floor(detail.w/256.);
    vLabel=vec3((pattern+.017+.966*uv.x)*.125,(1.-color.g+.022+.956*uv.y)*.5,color.b);
    if(color.b<-.5)vColor.rgb=vec3(1.);
    else if(color.g< -1.5){
      float code=mod(pattern,4.);
      vColor.rgb=pattern>=8.||code<.5?instanceColor:code<1.5?vec3(.027,.036,.045):code<2.5?vec3(.053,.036,.061):vec3(.687,.687,.603);
    }else if(color.g<0.)vColor.rgb=abs(vColor.rgb);
    else vColor.rgb=color.rgb;
  `,
    )}`;

    shader.fragmentShader = `varying vec3 vLabel; uniform sampler2D cases;\n${shader.fragmentShader
        .replace(
            '#include <map_fragment>',
            `
    #include <map_fragment>
    if(vLabel.z< -4.5)diffuseColor.rgb=vec3(.518,.563,.581);
    else if(vLabel.z< -3.5)diffuseColor.rgb=vec3(.92,.043,.017);
    else if(vLabel.z< -2.5)diffuseColor.rgb=vec3(.943,.97,1.);
    else if(vLabel.z< -.5)diffuseColor.rgb=texture2D(cases,vLabel.xy).rgb;
  `,
        )
        .replace(
            '#include <emissivemap_fragment>',
            `
    #include <emissivemap_fragment>
    if(vLabel.z< -4.5)totalEmissiveRadiance+=vec3(.024);
    else if(vLabel.z< -2.5)totalEmissiveRadiance+=diffuseColor.rgb*.639;
  `,
        )}`;
};
