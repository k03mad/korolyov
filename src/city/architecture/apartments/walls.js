import * as T from 'three';

import {standard} from '../../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../../engine/lighting/materials.js';
import {getStreetReflectionShader} from '../../../engine/materials/shop-reflections.js';

// three sheets with nine finishes each, plus lime and whitewashed brick
export const wallFinish = {
    chip: 0,
    tile: 1,
    whiteBrick: 2,
    brick: 3,
    concrete: 4,
    rib: 5,
    stucco: 6,
    slab: 7,
    clinker: 8,
    lime: 9,
    stack: 10,
    squares: 11,
    silicate: 12,
    painted: 13,
    fluted: 14,
    timber: 15,
    rust: 16,
    siding: 17,
    metal: 18,
    whitewash: 19,
    weathered: 20,
    tar: 21,
    flaking: 22,
    terracotta: 23,
    pebble: 24,
    render: 25,
    travertine: 27,
    granite: 28,
    bandedBrick: 29,
};

export const wallStyle = {
    flat: 0,
    panel: 1,
    grout: 2,
    balcony: 3,
    return: 4,
    stairs: 5,
    loggia: 6,
    modern: 7,
    classical: 8,
    cornice: 9,
    inset: 10,
    landing: 11,
    retrofit: 12,
    ribbon: 13,
    shaft: 14,
    porcelain: 15,
    boards: 16,
    veranda: 17,
    verandaSide: 18,
    stairwell: 19,
    transom: 20,
    precast: 21,
    surround: 22,
    metalFrame: 23,
    mosaic: 24,
    ceramic: 25,
    folded: 26,
    sash: 27,
    vacant: 28,
    anthracite: 29,
    planet: 30,
    planetCourt: 31,
    classroom: 32,
};

const header = `
  flat varying vec4 vStorey;
  flat varying vec4 vSurface;
  varying vec3 vExternal;
`;

const routines = `
  uniform sampler2D furnishings;
  uniform sampler2D tileSheet;
  uniform sampler2D patinaSheet;
  float variation(vec2 uv){
    vec3 n=fract(uv.xyx*vec3(.1131,.1241,.1573));
    n+=dot(n,n.yzx+23.417);
    return fract((n.x+n.y)*n.z);
  }
  float lineMask(float d,float w,float pixel){
    return 1.-smoothstep(w-pixel,w+pixel,d);
  }
  vec2 repeatSize(float k){
    if(k<.5)return vec2(1.544);
    if(k<1.5)return vec2(1.794);
    if(k<2.5)return vec2(1.775,1.219);
    if(k<3.5)return vec2(1.79,1.147);
    if(k<4.5)return vec2(3.38,2.95);
    if(k<5.5)return vec2(1.837,2.16);
    if(k<6.5)return vec2(2.826);
    if(k<7.5)return vec2(1.871);
    if(k<9.5)return vec2(1.81,1.277);
    if(k<10.5)return vec2(1.969,1.895);
    if(k<11.5)return vec2(2.061);
    if(k<12.5)return vec2(1.839,1.957);
    if(k<13.5)return vec2(3.819,3.728);
    if(k<14.5)return vec2(1.431,2.724);
    if(k<15.5)return vec2(1.465,2.152);
    if(k<16.5)return vec2(1.334);
    if(k<17.5)return vec2(2.739,1.614);
    if(k<19.5)return vec2(1.916,2.141);
    if(k<22.5)return vec2(3.627,2.91);
    if(k<23.5)return vec2(2.297);
    if(k<24.5)return vec2(2.591);
    if(k<25.5)return vec2(1.016);
    if(k<26.5)return vec2(1.327);
    if(k<27.5)return vec2(2.297,1.413);
    return vec2(1.279);
  }
  vec3 skinAt(sampler2D atlas,float k,vec2 at,vec2 gx,vec2 gy){
    vec2 freq=1./repeatSize(k);
    vec2 cell=at*freq;
    vec2 p=fract(cell);
    if(k==0.||k==4.||k==6.||k==13.||k==14.||k==15.||k==18.||k>21.5)p=abs(fract(cell*.5)*2.-1.);
    float tile=k>19.5?k-20.:k>9.5?k-10.:k;
    vec2 corner=vec2(mod(tile,3.),2.-floor(tile/3.));
    vec2 scale=freq*.332;
    vec2 coord=(corner+.007+p*.986)/3.;
    if(k>19.5)return textureGrad(patinaSheet,coord,gx*scale,gy*scale).rgb;
    if(k>9.5)return textureGrad(tileSheet,coord,gx*scale,gy*scale).rgb;
    return textureGrad(atlas,coord,gx*scale,gy*scale).rgb;
  }
  // parallax to the inner curtain, with a deeper ceiling on the open balconies
  vec3 flatImage(vec2 pos,vec2 span,vec2 stepIn,vec2 pixel,float id,float room,float openView,float detail){
    float halfDrawn=step(.73,fract(room*89.61));
    float deep=mix(.167,1.086,openView)+.298*halfDrawn;
    vec2 farWall=(pos+stepIn*deep)/span+.5;
    float cover=smoothstep(.0,.034,min(min(farWall.x,farWall.y),min(1.-farWall.x,1.-farWall.y)));
    vec2 corner=vec2(mod(id,4.),3.-floor(id*.25));
    vec2 uv=corner+.024+clamp(farWall,.0,1.)*.952;
    if(fract(room*12.33)<.51)uv.x=2.*corner.x+1.-uv.x;
    float level=log2(max(1.,81.*(pixel.x/span.x+pixel.y/span.y)));
    vec3 cloth=textureLod(furnishings,uv*.25,clamp(level,0.,4.51)).rgb;
    float ceiling=step(1.,farWall.y);
    float side=smoothstep(-.26,.094,min(farWall.x,1.-farWall.x));
    vec3 painted=vec3(.128,.104,.073)*(.41+.62*side+.77*ceiling);
    vec3 base=mix(painted,cloth,cover);
    vec3 hint=vec3(.196,.123,.082)*(.731+.644*room);
    return mix(hint,base,detail);
  }
`;

// vMapUv measures metres on the plane. Keep derivatives continuous at floor boundaries
const surface = `
  float surface=floor(vSurface.x+.001);
  float layoutId=vSurface.y;
  float seed=vSurface.z;
  bool patched=layoutId==21.||layoutId==22.;
  bool panel=layoutId==1.||layoutId==2.||layoutId==9.;
  bool retrofit=layoutId==12.;
  bool ribbon=layoutId==13.;
  bool inset=layoutId==10.||retrofit||ribbon;
  bool mosaic=layoutId==24.;
  bool tiled=mosaic||layoutId==25.;
  bool folded=layoutId==26.;
  bool strip=layoutId==23.||folded;
  bool enclosed=layoutId==17.||layoutId==18.||strip;
  bool balcony=layoutId==3.||layoutId==4.||layoutId==6.||inset||enclosed;
  bool flank=layoutId==4.||layoutId==18.;
  bool landing=layoutId==11.;
  bool shaft=layoutId==14.;
  bool walkup=layoutId==19.;
  bool atrium=layoutId==5.||landing||shaft||walkup;
  bool vacant=layoutId==28.;
  bool graphite=vacant||layoutId==29.;
  bool planet=layoutId==30.||layoutId==31.;
  bool classroom=layoutId==32.;
  bool newBuild=layoutId==7.||graphite||planet;
  bool empire=layoutId==8.;
  vec2 stepSize=vStorey.xy;
  vec2 apert=vStorey.zw;
  vec2 metres=vMapUv;
  vec2 dx=dFdx(metres),dy=dFdy(metres);
  vec2 px=clamp(.646*(abs(dx)+abs(dy)),vec2(.0001),vec2(.274));
  float softened=max(px.x,px.y);
  vec2 cell=floor(metres/stepSize);
  vec2 st=metres-cell*stepSize;
  float decor=variation(cell+vec2(seed*526.61,seed*251.37));
  float second=fract(decor*13.127);
  float types=fract(decor*23.731);
  vec2 seam=min(st,stepSize-st);
  float camDistance=length(vViewPosition);
  float nearWeight=1.-smoothstep(66.,184.,camDistance);
  vec2 texCoord=metres+vec2(vSurface.w,.0);
  if(patched){
    // offset the rain streaks by panel and line up their source with the top joint
    texCoord.x+=4.731*fract(decor*17.184);
    texCoord.y=st.y*2.9/stepSize.y;
  }
  bool bandedBrick=surface==29.;
  if(bandedBrick)surface=2.;
  bool lime=surface==9.;
  bool paintedBrick=surface==19.;
  if(paintedBrick)surface=12.;
  if(lime)surface=4.;
  bool horizontal=surface==5.&&(layoutId==.0||inset);
  vec3 wall=horizontal?skinAt(map,surface,texCoord.yx,dx.yx,dy.yx):skinAt(map,surface,texCoord,dx,dy);
  if(paintedBrick)wall=.609+.46*wall;
  if(surface==10.)wall=mix(wall,vec3(dot(wall,vec3(.26,.65,.09))),.196)+vec3(.063,.043,.028);
  if(lime){
    float chipped=smoothstep(.367,.72,wall.g);
    wall=vec3(.417,.478,.539)+wall*.44+chipped*.123;
  }
  vec3 tint=vColor.rgb;
  if(bandedBrick){
    // pale courses repeat five times per floor and blend into the wall at a distance
    float course=abs(fract(metres.y/.605)-.5)*.605;
    float band=mix(lineMask(course,.142,px.y),.469,smoothstep(.082,.246,px.y));
    tint=mix(tint,vec3(.912,.769,.542),band);
  }
  vec3 stucco=wall*tint;
  vec3 lintel=vec3(.751,.765,.739);
  float age=fract(seed*18.72);
  if(panel){
    float wide=layoutId==2.?.055:.023;
    float jointY=seam.y;
    float jointX=seam.x;
    float along=1.;
    if(layoutId==2. && apert.x>.06){
      jointX=abs(abs(st.x-.5*stepSize.x)-apert.x*.488);
      along=step(.578,st.y);
      jointX=mix(seam.x,jointX,along);
      jointY=min(jointY,abs(st.y-.578));
    }
    float edge=max(lineMask(jointX,wide,px.x),lineMask(jointY,wide,px.y));
    float crack=max(lineMask(jointX,.009,px.x),lineMask(jointY,.009,px.y));
    float shadow=max(lineMask(jointX,wide+.023,px.x),lineMask(jointY,wide+.018,px.y));
    vec3 caulk=layoutId==2.?lintel:mix(stucco*.38,vec3(.648,.609,.565),age*.71+.119);
    float noise=dot(wall,vec3(.256,.654,.09));
    stucco*=.939+.117*second;
    stucco*=1.-.26*shadow;
    stucco=mix(stucco,caulk*(.804+noise*.369),edge);
    stucco*=1.-crack*(layoutId==2.?.257:.512);
    if(layoutId==9.){
      float vent=length((st/stepSize-.5)*vec2(1.75,1.));
      stucco*=1.-.89*lineMask(vent,.044,softened*.51);
    }
  }
  if(layoutId==15.){
    vec2 d=vec2(.6,.573);
    vec2 grid=texCoord/d;
    vec2 gap=(.5-abs(fract(grid)-.5))*d;
    float grout=max(lineMask(gap.x,.006,px.x)*min(1.,.017/px.x),lineMask(gap.y,.006,px.y)*min(1.,.017/px.y));
    float tone=variation(floor(grid)+vec2(.71,2.238));
    stucco=tint*(.679+.032*tone+.344*wall)*(.994-.674*grout);
  }else if(layoutId==16.){
    float gap=.055-abs(mod(metres.y,.11)-.055);
    float strand=variation(vec2(floor(metres.y/.11),seed));
    float groove=lineMask(gap,.008,px.y)*min(1.,.014/px.y);
    stucco=tint*(.536+wall*.724)*(.84+.218*strand-.494*groove);
  }
  if(patched){
    // renewed bitumen runs wider in local repairs and picks up the sand of the painted panels
    float grain=dot(wall,vec3(.32,.54,.14));
    float repair=fract(72.719*decor);
    float jointWidth=.046+.012*second+.047*step(.799,repair)+.083*(grain-.657);
    float horizontal=lineMask(seam.y,jointWidth,px.y);
    float vertical=lineMask(seam.x,jointWidth*.8,px.x);
    float weight=max(horizontal,vertical);
    float hair=max(lineMask(seam.y,.018,px.y),lineMask(seam.x,.016,px.x));
    float cover=step(.73,types);
    vec3 caulk=mix(vec3(.091,.081,.065),vec3(.659,.642,.605),cover);
    caulk=mix(caulk,vec3(.043,.047,.05),step(.837,repair));
    float high=step(20.,surface)*step(surface,22.);
    stucco=mix(stucco,mix(vec3(grain),wall,.254)*tint,high);
    stucco*=.97+.113*second;
    if(surface==21.){
      float drip=1.-smoothstep(.0,.526,grain);
      stucco*=1.-.56*drip;
    }
    float run=1.-smoothstep(.0,.326,stepSize.y-st.y);
    stucco*=1.-run*(.066+.21*repair);
    stucco=mix(stucco,caulk*(.842+.235*grain),weight*.818);
    stucco*=1.-.292*hair;
  }
  if(tiled){
    // small ceramic squares were laid in sheets on each precast panel
    vec2 freq=abs(fract(metres/vec2(.714,.561))-.5);
    float sheet=max(lineMask((.5-freq.x)*.714,.006,px.x)*min(1.,.017/px.x),lineMask((.5-freq.y)*.561,.005,px.y)*min(1.,.016/px.y));
    float join=max(lineMask(seam.y,.035,px.y),lineMask(seam.x,.019,px.x));
    float shadow=max(lineMask(seam.y,.064,px.y),lineMask(seam.x,.039,px.x));
    if(apert.x==.0&&stepSize.x>2.31)join*=1.-.586*step(seam.x,seam.y);
    if(mosaic){
      float top=stepSize.y-st.y;
      float fromEdge=abs(st.x-.5*stepSize.x)-apert.x*.5;
      float brow=lineMask(top,.307,px.y);
      float cap=1.-smoothstep(.607-px.y,.607+px.y,top);
      float baseBand=lineMask(st.y,.394,px.y);
      float rim=lineMask(fromEdge,.128,px.x);
      float cheek=lineMask(fromEdge,.247,px.x);
      float tip=1.-smoothstep(.973-px.y,.973+px.y,top);
      float inlay=max(brow,max(baseBand,max(min(cap,1.-lineMask(seam.x,.063,px.x)),max(rim,cheek*tip))));
      if(stepSize.x<1.6)inlay=.0;
      if(apert.x==.0)inlay=0.;
      stucco=mix(stucco*1.42,.321+.704*wall,inlay);
    }else stucco*=1.229;
    stucco*=(.957+.113*second)*(1.-.172*sheet)*(1.-.216*shadow);
    stucco=mix(stucco,vec3(.236,.224,.205)*(.419+.815*decor),join*.899);
  }
  if(planet){
    // white seams around paired windows, coloured ceramic returns climbing diagonally
    vec2 grid=vec2(4.,5.)*metres/stepSize;
    vec2 edging=(.5-abs(fract(grid)-.5))*stepSize/vec2(4.,5.);
    float grout=max(lineMask(edging.x,.009,px.x)*min(1.,.026/px.x),lineMask(edging.y,.008,px.y)*min(1.,.021/px.y));
    vec3 ivory=vec3(.756,.79,.796);
    if(layoutId==30.){
      float columnOffset=(cell.x+.5)*stepSize.x+vSurface.w;
      float pair=mod(floor(cell.x)+floor(cell.y*.51),2.);
      float stripe=step(stepSize.x-.373,st.x)*pair+step(st.x,.373)*(1.-pair);
      float cap=1.-smoothstep(.458-px.y,.458+px.y,stepSize.y-st.y);
      float band=step(.251,st.y)*max(stripe,cap);
      float arc=mod(columnOffset+4.31*cell.y,138.);
      vec3 enamel=arc<19.?vec3(.661,.052,.044):arc<38.?vec3(.968,.377,.021):arc<57.?vec3(.032,.316,.112):
        arc<78.?vec3(.038,.354,.344):arc<99.?vec3(.038,.247,.519):arc<118.?vec3(.056,.136,.346):vec3(.319,.101,.161);
      tint=mix(ivory,enamel,band);
    }else{
      float rim=step(.937,abs(st.x/stepSize.x-.5)*2.);
      float dy=cell.y+vSurface.w;
      float fade=step(4.,dy)*.44+step(7.,dy)*.56;
      tint=mix(mix(tint,vec3(.94,.601,.233),step(4.,dy)*.315),ivory,max(rim,fade));
    }
    stucco=tint*(.697+.039*second+.283*wall)*(1.-.719*grout);
  }
  float openLoggia=.0;
  if(balcony&&!enclosed){
    openLoggia=step(ribbon?.991:inset?.934:.868,types);
    vec3 cover=mix(vec3(.939,.978,1.05),vec3(.724,.803,.886),second);
    if(decor<.162)cover=vec3(.251,.278,.303);
    if(decor>.881)cover=vec3(.88,.841,.746);
    float sheet=second>.841?17.:second>.484?5.:second<.088?15.:second<.137?18.:4.;
    vec3 siding=skinAt(map,sheet,texCoord,dx,dy);
    vec3 cladding=(siding*.709+vec3(.444,.469,.52))*cover;
    if(sheet==15.||sheet==18.)cladding=siding*(.761+.425*decor);
    cladding*=.752+.248*smoothstep(.0,.24,seam.x);
    if(ribbon){
      float renewed=step(.657,types);
      vec3 original=stucco*(.763+.397*second);
      vec3 marks=original*(.81+.19*smoothstep(.04,.31,seam.x));
      cladding=mix(marks,cladding,renewed);
      cladding*=.94-.29*lineMask(seam.y,.126,px.y);
    }else if(retrofit){
      float weathered=smoothstep(.04,.25,second);
      cladding=mix(cladding,mix(stucco,cladding,step(.593,types)),weathered);
      cladding*=.676+.471*decor;
    }else if(layoutId==6.||inset)cladding=mix(stucco,cladding,step(inset?.963:.604,second));
    if(inset)cladding*=.683+.317*smoothstep(.02,.189,seam.x);
    stucco=mix(cladding,vec3(.119,.148,.176),step(.103,st.y)*openLoggia);
    float edge=lineMask(seam.y,.092,px.y);
    float opening=max(lineMask(seam.x,.061,px.x),edge);
    stucco=mix(stucco,vec3(.521,.522,.496)*wall,opening*(inset?.087:1.));
    float bar=lineMask(abs(fract(st.x*7.37)-.5),.084,px.x*7.37);
    float rail=max(lineMask(abs(st.y-.877),.024,px.y),bar*(1.-smoothstep(.88,.923,st.y)));
    stucco=mix(stucco,vec3(.167,.144,.123),rail*openLoggia);
  }
  if(folded){
    openLoggia=step(.921,types);
    vec3 sheet=wall*(.668+.533*decor);
    if(second>.723)sheet=vec3(.577,.629,.643)*(.647+.346*wall);
    if(second<.116)sheet=vec3(.317,.286,.247)*(.414+.554*wall);
    float skirt=lineMask(st.y-.454,.389,px.y);
    float concrete=1.-smoothstep(.62-px.y,.62+px.y,st.y);
    stucco=mix(sheet,tint*wall*(1.146+.318*decor),concrete);
    stucco*=.734+.365*skirt;
    stucco=mix(stucco,vec3(.119,.095,.07),openLoggia*step(.905,st.y));
    float rim=max(lineMask(abs(st.y-.917),.034,px.y),lineMask(abs(st.y-.657),.021,px.y));
    stucco*=1.-rim*.637;
  }
  if(enclosed){
    stucco*=.808+.192*smoothstep(.03,.175,seam.x);
    stucco*=1.-.481*lineMask(seam.y,.081,px.y);
  }
  float atBase=smoothstep(.011,1.94,metres.y);
  diffuseColor.rgb=stucco;
  float glazing=layoutId==15.?.764:surface==26.?.762:surface>26.?.199:.0;
  vec3 apartmentLight=vec3(.0);
  float lumens=step(.974,decor);
  if(atrium)lumens=.918;
  if(vacant)lumens=.0;
  if(apert.x>.061){
    float sizeY=apert.y;
    float sill=landing?1.054:shaft?.231:atrium?.338:ribbon?1.019:balcony?.967:empire?.694:.791;
    if(patched)sill=.696;
    if(tiled)sill=.672;
    if(newBuild)sill=clamp((stepSize.y-sizeY)*.527,.053,.843);
    if(sizeY+sill>stepSize.y-.071)sill=.5*(stepSize.y-sizeY);
    vec2 pos=st-vec2(stepSize.x*.5,sill+.5*sizeY);
    vec2 gap=apert*.5-abs(pos);
    float insideA=min(smoothstep(-px.x,px.x,gap.x),smoothstep(-px.y,px.y,gap.y));
    float trim=lineMask(abs(gap.x),.097,px.x)*smoothstep(-.226,-.169,gap.y);
    if(empire){
      float brim=lineMask(abs(gap.y+.099),.106,px.y)*smoothstep(-.219,-.157,gap.x);
      diffuseColor.rgb=mix(diffuseColor.rgb,lintel*wall*1.217,max(trim,brim));
    }
    if(patched){
      float frame=min(gap.x,gap.y);
      float rim=lineMask(abs(frame+.121),.031,softened);
      float shade=lineMask(abs(frame+.157),.052,softened);
      diffuseColor.rgb*=1.-.593*shade;
      if(layoutId==22.)diffuseColor.rgb=mix(diffuseColor.rgb,lintel*wall*1.314,smoothstep(-.218,-.141,frame));
      diffuseColor.rgb+=rim*.093;
    }
    float stainWidth=1.-smoothstep(.0,.118,abs(gap.x+.023));
    float tail=1.-smoothstep(.19,.729,abs(gap.y));
    float stains=stainWidth*tail*step(pos.y,.0)*step(gap.y,.0);
    float lintelShade=exp(min(.0,6.4*gap.y))*step(pos.y,.0)*smoothstep(-.236,-.038,gap.x);
    diffuseColor.rgb*=1.-.216*stains-.334*lintelShade;
    if(insideA>.0){
      vec3 face=normalize(vExternal);
      vec3 ray=normalize(vRoadWorld-cameraPosition);
      vec3 right=vec3(face.z,.0,-face.x);
      float facing=clamp(dot(face,-ray),.06,1.);
      vec2 stepIn=vec2(dot(ray,right),ray.y)/facing;
      float depth=balcony?.036:newBuild?.079:empire?.212:.139;
      vec2 rebate=stepIn*depth;
      vec2 inner=pos+rebate;
      vec2 reveal=apert*.5-abs(inner);
      float edges=min(reveal.x,reveal.y);
      vec3 returns=mix(stucco,vec3(.374,.351,.322),.592);
      float below=step(.0,-inner.y)*step(reveal.y,reveal.x);
      returns*=mix(.318,.85,below);
      float ledge=lineMask(abs(gap.y),.056,px.y)*step(pos.y,.0);
      returns=mix(returns,lintel*.773,ledge);
      float modern=step(inset?.341:balcony?.197:.174,second);
      vec3 frame=modern>.5?vec3(.801,.825,.842):vec3(.253,.239,.217);
      if(second<.081)frame=vec3(.129,.092,.073);
      if((patched||tiled)&&second>.035)frame=vec3(.841,.836,.798);
      if(balcony&&decor<.158)frame*=.39;
      if(atrium)frame=shaft?vec3(.477,.476,.442):vec3(.77,.739,.715);
      if(ribbon&&types<.296)frame*=.42;
      float rim=balcony?.072:newBuild?.055:.081;
      float n=ribbon?floor(6.43+second*2.941):shaft?floor(apert.x/.728+.61):landing?4.:atrium?2.:flank?1.:retrofit?floor(2.84+second*1.814):balcony?floor(3.21+second*2.247):apert.x>3.?4.:apert.x>1.72?3.:apert.x<1.?1.:2.;
      if(planet){
        n=clamp(floor(.5+apert.x/.911),1.,4.);
        frame=vec3(.829,.843,.85);
        rim=.068;
      }
      if(classroom){
        n=clamp(floor(.5+apert.x/1.025),2.,6.);
        frame=vec3(.895,.898,.878);
        rim=.069;
      }
      if(layoutId==15.){
        n=apert.x<1.304?1.:2.;
        frame=vec3(.814,.834,.871);
        rim=.069;
      }
      if(graphite){
        frame=vec3(.11,.092,.087);
        n=clamp(floor(.55+apert.x/.807),1.,4.);
        rim=.074;
      }
      if(layoutId==27.){
        n=max(1.,floor(.594+apert.x/(.711+.126*types)));
        if(second>.044)frame=vec3(.917,.911,.889);
        rim=.071;
      }
      if(strip){
        n=max(folded?1.:3.,floor(apert.x/(.696+second*.224)+.52));
        frame=second>(folded?.385:.457)?vec3(.739,.756,.772):second<.22?vec3(.056,.044,.038):vec3(.136,.117,.091);
      }
      float axis=inner.x/apert.x+.5;
      float crossbar=atrium?.681:empire?.747:balcony?.839:.697;
      float hsep=lineMask(abs(inner.y+sizeY*(.5-crossbar)),.037,px.y);
      if(second>.292&&!atrium&&!empire&&!classroom&&layoutId!=20.)hsep*=step(.831,second)*step(axis,1./n);
      if(landing||enclosed||patched||tiled||layoutId==15.||layoutId==27.)hsep=0.;
      if(strip&&second<(folded?.192:.342))hsep=lineMask(abs(inner.y-sizeY*.314),.032,px.y);
      if(planet)hsep=lineMask(abs(inner.y+sizeY*.219),.026,px.y);
      if(graphite)hsep=lineMask(abs(inner.y+sizeY*.304),.028,px.y)*step(1.81,sizeY);
      float upright=(.5-abs(fract(axis*n)-.5))*apert.x/n;
      float column=lineMask(upright,balcony?.043:.036,px.x);
      float joint=max(column,hsep);
      if(walkup){
        float low=inner.y+sizeY*.194;
        joint=max(max(mix(.0,column,step(low,.0)),hsep),lineMask(abs(low),.037,px.y));
      }
      if(strip&&apert.x>5.46)joint=max(joint,lineMask(abs(inner.x),.073,px.x));
      if(ribbon){
        float splice=lineMask(abs(inner.x),.068,px.x);
        joint=max(joint,splice);
        joint=max(joint,lineMask(abs(inner.y+.348),.027,px.y)*step(.872,decor));
      }
      if(folded)rim=.094;
      float clearPane=smoothstep(rim-softened,rim+softened,edges)*(1.-joint);
      vec3 moulding=frame*(.714+.264*smoothstep(-.04,.04,inner.x));
      moulding*=.627+.373*smoothstep(-.007,.056,edges);
      vec3 sash=mix(returns,moulding,smoothstep(-softened,softened,edges));
      float access=balcony?openLoggia:.0;
      clearPane=mix(clearPane,.94,access);
      glazing=insideA*clearPane;
      vec2 screen=clamp(inner,apert*-.5,apert*.5);
      float roomId=floor(fract(decor*29.31)*16.);
      if(balcony&&second<.491)roomId=8.+step(.21,second);
      float visible=nearWeight*step(.01,clearPane);
      vec3 furnishingsColor=vacant?vec3(.022,.028,.043):flatImage(screen,apert,stepIn,px,roomId,decor,access,visible);
      float cool=step(.731,types);
      vec3 temperature=mix(vec3(1.,.876,.681),vec3(.623,.917,1.476),cool);
      float ao=.671+.329*smoothstep(.027,.217,min(gap.x,gap.y));
      float intensity=(.249+.74*fract(decor*91.321))*lumens;
      if(atrium){
        intensity=.439+decor*.291;
        vec3 base=vec3(.648,.601,.526);
        float rail=abs(pos.y+.197+.377*pos.x);
        float midHeight=1.-smoothstep(.028,.046+px.y,rail);
        furnishingsColor=base*(.613+.314*smoothstep(-.44,.68,pos.y))*(1.-.813*midHeight);
        furnishingsColor*=.64+.35*smoothstep(-.57,.14,pos.y);
        if(shaft){
          float frosted=step(.712,fract(decor*19.331));
          float bulkhead=1.-smoothstep(.0,.13,pos.y+.13);
          furnishingsColor=mix(furnishingsColor,vec3(.22,.24,.31),.339+.522*bulkhead);
          furnishingsColor*=.643+.355*frosted;
          intensity*=.84;
        }
      }
      vec3 glass=vec3(.039,.062,.088)+furnishingsColor*vec3(.172,.224,.28);
      if(balcony)glass+=vec3(.041,.062,.079)*(second+.134);
      if(second>.73&&balcony)glass+=.181*furnishingsColor*vec3(.721,.89,1.173);
      glass*=ao*(.739+.628*types)*(1.-.296*access);
      if(folded)glass*=.77;
      if(strip){
        float leaf=fract(floor(axis*n)*.53214+decor*8.112);
        float curtain=step(.803,leaf)*step(leaf,.964);
        float blade=.83+.17*cos(axis*n*41.);
        glass=mix(glass*vec3(.649,.571,.559)*(.763+.617*leaf),vec3(.337,.292,.257)*blade,curtain*.69);
      }
      float fresnel=pow(1.-facing,3.);
      vec3 outside=streetImage(ray,face,vRoadWorld,nearWeight);
      vec3 roomGlow=furnishingsColor*temperature*intensity*(1.-.688*fresnel);
      vec3 reflection=outside*vec3(.873,.94,1.)*(.168+.461*fresnel)*(1.-.816*access);
      reflection*=mix(.734,1.09,second)*(strip?.579:1.);
      apartmentLight=glazing*(reflection+roomGlow*.326*ao);
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(sash,glass,clearPane),insideA);
    }
    float ridge=lineMask(abs(gap.y+.021),.053,px.y)*smoothstep(-.08,-.034,gap.x)*step(pos.y,.0);
    diffuseColor.rgb=mix(diffuseColor.rgb,lintel*.73,ridge);
  }
  diffuseColor.rgb*=.862+.138*atBase;
`;

const sheet = image => {
    const texture = new T.Texture(image);
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
    return texture;
};

export const getApartmentTexture = world => {
    if (world.flatTexture) {
        return world.flatTexture;
    }

    const furnishings = sheet(world.flats);
    world.mapsToDrop.push(furnishings);
    return (world.flatTexture = furnishings);
};

const residential = world => {
    if (world.apartmentWalls) {
        return world.apartmentWalls;
    }

    const furnishings = getApartmentTexture(world);
    const facing = sheet(world.facing);
    const patina = sheet(world.patina);
    world.mapsToDrop.push(facing, patina);

    const material = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.046, 0.83, {
            vertexColors: true,
            map: sheet(world.cladding),
            side: T.FrontSide,
        }),
        'apartments',
    );

    const original = material.onBeforeCompile;

    material.onBeforeCompile = (shader, r) => {
        original(shader, r);
        shader.uniforms.furnishings = {value: furnishings};
        shader.uniforms.tileSheet = {value: facing};
        shader.uniforms.patinaSheet = {value: patina};

        shader.vertexShader = `${
            header
        }attribute vec4 storey;attribute vec4 surface;\n${shader.vertexShader.replace(
            '#include <uv_vertex>',
            `
        #include <uv_vertex>
        vStorey=storey;
        vSurface=surface;
        vExternal=mat3(modelMatrix)*normal;
      `,
        )}`;

        shader.fragmentShader =
            header +
            getStreetReflectionShader(world, shader) +
            routines +
            shader.fragmentShader
                .replace('#include <map_fragment>', surface)
                .replace('#include <color_fragment>', '')
                .replace(
                    '#include <roughnessmap_fragment>',
                    'float roughnessFactor=mix(roughness,.267,glazing);',
                )
                .replace(
                    '#include <opaque_fragment>',
                    `
        outgoingLight+=apartmentLight;
        #include <opaque_fragment>
      `,
                );
    };

    world.apartmentWalls = material;
    return material;
};

// one face describes any number of floors and adjoining spans, with no overlapping glass
export const buildElevation = (builder, options) => {
    const {
        w,
        x = 0,
        z = 0,
        base = 0,
        h = 2.812,
        n = 1,
        rows = 1,
        width = 1.453,
        height = 1.534,
        tile = wallFinish.stucco,
        kind = wallStyle.flat,
        color = 0xef_e9_dc,
        seed = 0.728,
        course = x - w * 0.5,
        topInset = 0,
    } = options;

    const mat = residential(builder.w);
    const a = x - w * 0.5;
    const b = x + w * 0.5;
    const v = h * rows;
    const top = base + v;

    builder.part(mat, 'storey', [w / n, h, width, height], () => {
        builder.part(mat, 'surface', [tile, kind, seed, course], () => {
            builder.skin(mat, color, [
                [
                    [a, base, z, 0, 0],
                    [b, base, z, w, 0],
                ],
                [
                    [a + topInset, top, z, topInset, v],
                    [b - topInset, top, z, w - topInset, v],
                ],
            ]);
        });
    });
};
