// the same displacement on trim, registration plates, lights and sheet metal avoids detached parts
export const addPaintCreases = (material, paint) => {
    const before = material.onBeforeCompile,
        key = material.customProgramCacheKey();

    material.customProgramCacheKey = () => key + (paint ? '/crease-painted' : '/crease');

    material.onBeforeCompile = (shader, renderer) => {
        before.call(material, shader, renderer);

        shader.vertexShader = `attribute vec2 impactEnd;
      varying vec3 vScuff;
    ${shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      vScuff=vec3(0.);
      if(abs(impactEnd.x)>1.){
        float s=sign(impactEnd.x);
        float d=s*(impactEnd.x-position.z);
        float x=abs(position.x-impactEnd.y);
        float corner=1.-smoothstep(.15,.83,x);
        float crush=(1.-smoothstep(.08,.727,d))*(1.-smoothstep(.83,1.19,position.y))*corner;
        float crease=clamp(1.-abs(d-.24)*6.,0.,1.);
        transformed.z-=s*crush*(.087+.039*crease);
        float high=smoothstep(.685,.897,position.y);
        float fold=.121*crease*high+.052*high;
        transformed.y+=crush*(fold-.043+.013*crease);
        transformed.x-=impactEnd.y*crush*.036;
        vScuff=vec3(crush,position.x+position.z,position.y);
      }
    `,
    )}`;

        if (paint) {
            shader.fragmentShader = `varying vec3 vScuff;
      ${shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
        if(vScuff.x>.01){
          float s=vScuff.z+.026*vScuff.y+.016*sin(14.*vScuff.y);
          float scrape=1.-smoothstep(.02,.159,abs(s-.55));
          float stripe=sin(s*134.+4.*sin(14.*vScuff.y))+sin(s*318.+vScuff.y*21.);
          stripe*=1.-smoothstep(.007,.023,fwidth(s));
          float rust=clamp(vScuff.x*scrape*(.55+.394*stripe),.0,.91);
          outgoingLight*=1.-.354*vScuff.x;
          outgoingLight=mix(outgoingLight,outgoingLight*.126+.067*(1.17+.56*stripe),rust);
        }
        #include <opaque_fragment>
      `,
      )}`;
        }
    };
};
