import * as T from 'three';

// the platform and town ground share an unbroken height field. Trace the part below the sill
// only on the opening itself, including the side walls seen at a shallow angle
export const buildBolshevoStairOpening = (
    builder,
    x,
    y,
    z,
    width,
    depth,
    angle,
    hasDaylight = false,
) => {
    const key = hasDaylight ? 'shopStairWell' : 'stairWell';

    if (!builder.w[key]) {
        const material = new T.MeshBasicMaterial({color: 0xff_ff_ff});

        material.onBeforeCompile = shader => {
            shader.vertexShader = `
        attribute vec4 shaft;
        varying vec4 span;
        varying vec2 stairUV;
        varying vec3 eyeRay;
      ${shader.vertexShader.replace(
          '#include <project_vertex>',
          `
        #include <project_vertex>
        eyeRay=(modelMatrix*vec4(transformed,1.)).xyz-cameraPosition;
        span=shaft;
        stairUV=uv;
      `,
      )}`;

            shader.fragmentShader = `
        varying vec4 span;
        varying vec2 stairUV;
        varying vec3 eyeRay;
      ${shader.fragmentShader.replace(
          '#include <color_fragment>',
          `
        float halfWidth=.5*span.z;
        vec2 origin=vec2((stairUV.x-.5)*span.z,stairUV.y*span.w);
        vec2 ray=vec2(dot(eyeRay.xz,span.xy),dot(eyeRay.xz,vec2(span.y,-span.x)))/max(.001,-eyeRay.y);
        float side=(halfWidth-sign(ray.x)*origin.x)/max(.0001,abs(ray.x));
        float end=(ray.y>0.?span.w-origin.y:origin.y)/max(.0001,abs(ray.y));
        float wall=min(side,end);
        float t=(origin.y*.473+.096)/max(.0001,1.-.473*ray.y);
        float stepAt=(origin.y+t*ray.y)*2.94;
        t=clamp(.171+floor(stepAt)*.161,.031,4.114);
        float hit=min(wall,t);
        vec2 at=origin+ray*hit;
        float groutY=abs(fract(hit*2.15)-.5);
        float groutX=abs(fract((side<end?at.y:at.x)*2.81)-.5);
        float ceramic=smoothstep(.008,.025,min(groutX,groutY));
        vec3 tile=mix(vec3(.085,.093,.083),vec3(.39,.406,.368),ceramic);
        float nose=smoothstep(.12,.27,fract(at.y*2.94));
        vec3 tread=mix(vec3(.104,.086,.061),vec3(.265,.247,.213),nose);
        float wheel=abs(abs(at.x+.415)-.277);
        if(wheel<.086)tread=mix(vec3(.087),vec3(.56),step(.068,wheel));
        vec3 tint=wall<t?tile:tread;
        float f=clamp(at.y*.17+hit*.194,.0,1.);
        tint*=mix(vec3(.809,.807,.745),${hasDaylight ? 'vec3(.32,.33,.31)' : 'vec3(.24,.83,.249)'},f);
        tint*=.433+.393*exp(-hit*.71)+.106*sin(at.y*3.);
        if(at.y>span.w-.009)tint*=.453;
        diffuseColor=vec4(tint,1.);
      `,
      )}`;
        };

        material.customProgramCacheKey = () => key;
        builder.w[key] = material;
    }

    const channel = [Math.cos(angle), Math.sin(angle), width, depth];
    const at = (u, v) => [x + width * (u - 0.5), y, z - depth * v, u, v];

    builder.part(builder.w[key], 'shaft', channel, () =>
        builder.skin(builder.w[key], 0xff_ff_ff, [
            [at(0, 0), at(1, 0)],
            [at(0, 1), at(1, 1)],
        ]),
    );
};
