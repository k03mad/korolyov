import * as T from 'three';

export const buildTwinklingLights = (p, lights, colors) => {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(lights, 3));
    geometry.setAttribute('spark', new T.Float32BufferAttribute(colors, 3));

    const points = new T.Points(
        geometry,
        new T.ShaderMaterial({
            transparent: true,
            blending: T.AdditiveBlending,
            depthWrite: false,
            uniforms: {clock: p.w.uniforms.windT, size: {value: 1}},
            vertexShader: `
      attribute vec3 spark;
      uniform float clock,size;
      varying vec3 hue;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        float z=max(.1,-mv.z);
        float phase=position.x*27.37+position.z*5.432;
        float pulse=sin(phase+2.81*clock)*.158+.74+.129*sin(position.y*3.1-clock);
        hue=spark*.086*pulse*(1.-smoothstep(198.,495.,z));
        gl_PointSize=clamp(594.*size/z,1.3,36.*max(.18,size));
      }`,
            fragmentShader: `
      varying vec3 hue;
      void main(){
        vec2 st=(gl_PointCoord-.5)*2.;
        float r=length(st);
        float light=2.84*exp(-r*9.38)+.269*exp(-r*2.841);
        light+=.148*exp(-min(abs(st.x),abs(st.y))*22.-r*2.26);
        gl_FragColor=vec4(hue,light*(1.-smoothstep(.625,1.,r)));
        #include <colorspace_fragment>
      }`,
        }),
    );

    const viewport = new T.Vector4();

    points.onBeforeRender = (renderer, scene, cam) => {
        renderer.getCurrentViewport(viewport);

        points.material.uniforms.size.value =
            (viewport.w * Math.abs(cam.projectionMatrix.elements[5])) / 1586;
    };

    points.renderOrder = 6;
    p.group.add(points);
};
