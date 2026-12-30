import * as T from 'three';

export const createExhaust = (v, sources) => {
    const {w: world} = v;

    const p = [],
        t = [];

    for (const s of sources) {
        for (let k = 0; k < 33; k++) {
            p.push(s.x, s.y, s.z);
            t.push(k / 33, s.size ?? 1, s.rate ?? 0.043, s.heat ?? 0);
        }
    }

    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    geometry.setAttribute('steam', new T.Float32BufferAttribute(t, 4));

    const mat = new T.ShaderMaterial({
        uniforms: {time: world.uniforms.windT},
        transparent: true,
        depthWrite: false,
        vertexShader: `
      attribute vec4 steam;
      uniform float time;
      varying vec3 colour;varying float strength;varying float seed;
      void main(){
        float t=fract(steam.x+time*steam.z+position.x*.17);
        float k=steam.y;
        vec3 plume=vec3(pow(t,1.73)*79.,t*(44.+11.*sin(position.x)),-29.*t);
        vec3 drift=vec3(sin(steam.x*89.+time*.17),.6*sin(time*.27+steam.x*61.),cos(steam.x*81.))*t*8.;
        vec4 mv=modelViewMatrix*vec4(position+k*(plume+drift),1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(1740.*k*(2.1+t*10.8)/max(1.,-mv.z),3.,398.);
        strength=.147*(1.-t)*smoothstep(.0,.112,t)*(1.-smoothstep(269.,726.,-mv.z));
        colour=mix(vec3(.412,.41,.42),vec3(1.,.112,.022),exp(-t*12.)*steam.w);
        seed=steam.x*76.+time*.153;
      }`,
        fragmentShader: `
      varying vec3 colour;varying float strength;varying float seed;
      void main(){
        vec2 st=(gl_PointCoord-.5)*2.;
        float r=dot(st,st);
        float noise=.51+.26*sin(st.x*14.+seed)*sin(st.y*13.+seed*.71)+.17*sin(st.x*31.-seed+st.y*24.);
        float shade=(1.-smoothstep(.01,.954,r))*noise;
        gl_FragColor=vec4(colour,strength*shade);
        #include <colorspace_fragment>
      }`,
    });

    const tower = new T.Points(geometry, mat);
    tower.frustumCulled = false;
    tower.renderOrder = 5;
    world.scene.add(tower);
};
