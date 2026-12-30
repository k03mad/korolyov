import {standard, surface} from '../../engine/geometry/primitives.js';

// an aspheric glass element with the emitter behind it, in polar UV coordinates
export const buildProjectors = c => {
    const element = standard(0x36_37_36, 0.79, 0.092, {envMapIntensity: 2.14});
    const beam = {value: 0};
    element.customProgramCacheKey = () => `collimating-lens-${Number(c.h)}`;

    element.onBeforeCompile = shader => {
        shader.uniforms.bulbCurrent = beam;

        shader.vertexShader = `varying vec2 polarUV;\n${shader.vertexShader.replace(
            '#include <uv_vertex>',
            `
      #include <uv_vertex>
      polarUV=uv;
    `,
        )}`;

        shader.fragmentShader = `varying vec2 polarUV;uniform float bulbCurrent;\n${shader.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
      float theta=polarUV.x*6.2831853;
      float radius=1.-polarUV.y;
      vec2 loc=vec2(cos(theta),sin(theta))*radius;
      vec3 direction=normalize(vViewPosition);
      vec3 reflected=reflect(-direction,normal);
      float incidence=clamp(dot(direction,normal),.0,1.);
      float ridge=smoothstep(.72,.93,radius);
      float rim=exp(-abs(radius-.924)*43.);
      float glass=pow(1.-incidence,2.);
      float beam=(.22+.78*incidence)*bulbCurrent;
      float fresnel=exp(-length(loc+reflected.xy*.319)*2.5);
      float hot=exp(-length(loc+.156*reflected.xy)*5.46);
      float cutoff=smoothstep(-.386,.18,loc.y);
      // a warm dichroic band, the shield and alternating bright facets of the reflector cup
      vec2 uv=loc-.24*reflected.xy;
      float arch=uv.y+.16*uv.x*uv.x;
      float blade=exp(-abs(arch+.08)*46.)*(1.-smoothstep(.48,.97,abs(uv.x)));
      float slot=smoothstep(.31,.43,sin(56.*uv.x+9.*uv.y))*(1.-smoothstep(.03,.24,fwidth(uv.x)));
      float groove=(.316+.684*step(.06,sin(22.*theta+.4)))*ridge;
      float bounce=smoothstep(.1,.57,-arch)*(.42+.58*slot);
      vec3 silver=vec3(.973,.986,1.);
      vec3 film=vec3(.36,.206,.067)*exp(-abs(arch+.21)*12.)+vec3(.062,.21,.431)*exp(-abs(arch-.25)*14.);
      vec3 glare=vec3(.81,.914,1.)*exp(-abs(uv.y-.64+.27*uv.x)*15.);
      vec3 core=vec3(.72,.884,1.)*(.44+.48*cutoff+fresnel*1.72+3.68*hot)*(1.-ridge*.53);
      outgoingLight=outgoingLight*.63+film*(.37+.66*glass)+glare*.362+core*beam;
      outgoingLight+=silver*(.045*ridge+.136*groove+.48*blade+rim*(.29+.14*cutoff)+.338*bounce);
      outgoingLight+=vec3(.92,.836,.698)*exp(-length(uv+vec2(.34,.32))*7.)*.526;
      ${c.h ? '' : 'outgoingLight*=mix(.237,1.,smoothstep(.0,.48,bulbCurrent));'}
      #include <opaque_fragment>
    `,
        )}`;
    };

    c.bulbCurrent = beam;

    c.projector = (ring, face, deep) => {
        const rows = [];

        for (let i = 0; i <= 9; i++) {
            const radius = 1 - i / 9;
            rows.push(ring(radius * 0.998, face + deep * Math.sqrt(1 - radius * radius * 0.984)));
        }

        surface(c.body, element, rows);
    };
};

// fluted backing behind the acrylic lens, with retroreflective facets and a recessed lamp
export const buildTailLights = c => {
    const level = {value: 0},
        reverse = {value: 0};

    const matrix = (red, cols, rows, axis) => {
        const material = standard(red ? 0x96_03_16 : 0x79_87_95, 0.64, 0.141, {
            envMapIntensity: 1.923,
        });

        material.customProgramCacheKey = () => `faceted-tail-${[red, cols, rows, axis].join('-')}`;

        material.onBeforeCompile = shader => {
            shader.uniforms.tailCurrent = level;
            shader.uniforms.tailReverse = reverse;

            shader.vertexShader = `varying vec2 matrixUV;\n${shader.vertexShader.replace(
                '#include <uv_vertex>',
                `
        #include <uv_vertex>
        matrixUV=${axis ? 'uv.yx' : 'uv'};
      `,
            )}`;

            shader.fragmentShader = `varying vec2 matrixUV;uniform float tailCurrent,tailReverse;\n${shader.fragmentShader.replace(
                '#include <opaque_fragment>',
                `
        vec2 st=matrixUV;
        vec2 pt=st*vec2(${cols}.,${rows}.);
        vec2 p=fract(pt)-.5;
        float blur=max(fwidth(pt.x),fwidth(pt.y));
        vec3 dir=normalize(vViewPosition);
        vec3 bounce=reflect(-dir,normal);
        float k=clamp(dot(dir,normal),.0,1.);
        float corner=1.-smoothstep(.279,.523,max(abs(p.x),abs(p.y)));
        float facet=dot(p,vec2(.41,.59))+.18*bounce.x;
        float cell=smoothstep(.011,.069,facet);
        float gleam=exp(-abs(facet-.139)*19.);
        float prism=corner*(.093+cell*.216+gleam*.583);
        float bezel=smoothstep(.0,.123,min(st.y,1.-st.y));
        prism=mix(prism,.201,smoothstep(.213,1.22,blur));
        vec2 lamp=vec2(2.6,.781)*(st-.5-bounce.xy*.086);
        float focus=exp(-dot(lamp,lamp)*6.);
        float shadow=exp(-abs(st.y-.169)*22.);
        float vertical=sin(pt.x*3.141593);
        vertical=mix(vertical*vertical,.5,smoothstep(.38,1.12,blur));
        ${
            red
                ? `
        float light=(.69+focus*1.6+vertical*.54+prism*1.13)*(.049+tailCurrent*.431);
        vec3 dye=vec3(.692,.003,.015);
        outgoingLight=outgoingLight*.723+dye*(prism+light+.046*shadow)*bezel;
        outgoingLight+=vec3(.987,.634,.565)*pow(prism,3.)*k*(.187+.394*tailCurrent);
        `
                : `
        float lift=(.68+vertical*.31+focus*.853);
        vec3 silver=vec3(.629,.67,.734);
        outgoingLight=outgoingLight*.451+silver*(prism*.451+lift*.168+shadow*.067)*bezel;
        outgoingLight+=vec3(.874,.955,1.)*lift*tailReverse*1.872;
        `
        }
        #include <opaque_fragment>
      `,
            )}`;
        };

        return material;
    };

    c.reflectingLens = matrix(true, c.h ? 9 : 13, c.h ? 4 : 2, false);
    c.whiteLens = matrix(false, c.h ? 6 : 23, c.h ? 5 : 3, !c.h);
    c.tailCurrent = level;
    c.tailReverse = reverse;
};
