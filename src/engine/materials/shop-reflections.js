import * as T from 'three';

// both street glazing and flats read the last completed paint capture
export const getStreetReflectionShader = (world, shader) => {
    world.paneScene ??= {live: {value: null}, eye: {value: new T.Vector4()}};
    const probe = world.paneScene;

    Object.assign(shader.uniforms, {
        exterior: probe.live,
        capture: probe.eye,
        clouds: {value: world.skyTexture},
    });

    return `
  uniform samplerCube exterior;
  uniform sampler2D clouds;
  uniform vec4 capture;
  vec3 streetImage(vec3 ray,vec3 face,vec3 spot,float detail){
    vec3 bounce=reflect(ray,face);
    float skyU=atan(bounce.x,-bounce.z)/6.2831853+.25;
    float skyV=asin(clamp(bounce.y,-1.,1.))*.65+.08;
    vec3 sky=texture2D(clouds,vec2(fract(skyU+.027)*.916,clamp(skyV,.01,.946)),1.44).rgb;
    vec3 foot=vec3(.056,.067,.067);
    vec3 shade=vec3(.072,.093,.113)+sky*.038;
    vec3 scene=mix(foot,shade,smoothstep(-.126,-.021,bounce.y));
    scene=mix(scene,sky,smoothstep(.08,.276,bounce.y));
    scene*=vec3(.763,.866,.918);
    float weight=capture.w*(1.-smoothstep(7.,19.,distance(cameraPosition,capture.xyz)))*detail;
    if(weight>.001){
      vec3 echo=bounce+(spot-capture.xyz)*.017;
      scene=mix(scene,textureCube(exterior,echo).rgb,weight*.851);
    }
    return scene;
  }
  `;
};
