// the side paths and the hand-laid aprons meet on the same staggered courses of concrete blocks
export const pavingShaderSource = `
  vec3 entranceBricks(vec2 world,vec3 finish,bool neutral,bool square){
    vec2 d=world+vec2(2502.957,-66.3);
    vec2 uv=mat2(.999973,.007353,-.007353,.999973)*d;
    if(square)uv=mat2(-.131617,-.991301,.991301,-.131617)*(world+vec2(3216.63,568.96));
    else if(neutral)uv=uv.yx;
    vec2 p=uv/vec2(.214,.107);
    vec2 pixel=max(fwidth(p),vec2(.004));
    float size=max(pixel.x,pixel.y);
    p.x+=.5*mod(floor(p.y),2.);
    vec2 k=floor(p);
    vec3 hash=fract(k.xyx*vec3(.11393,.12341,.11089));
    hash+=dot(hash,hash.zxy+31.894);
    float n=fract((hash.x+hash.y)*hash.z);
    vec2 aa=clamp(pixel*.59,vec2(.006),vec2(.41));
    vec2 st=fract(p);
    vec2 joint=.5-abs(st-.5);
    vec2 gap=vec2(.018,.032);
    vec2 face=smoothstep(gap-aa,gap+aa,joint);
    float cut=1.-face.x*face.y;
    float lip=(1.-smoothstep(.0,.052+aa.y,abs(st.y-.075)))*.211;
    float clear=1.-smoothstep(.156,1.283,size);
    vec3 brick=neutral?vec3(.252,.232,.203):mix(vec3(.301,.151,.108),vec3(.327,.232,.193),.248+clear*(step(.867,n)-.216));
    float grit=dot(finish,vec3(.27,.48,.25));
    return brick*(.817+.85*min(1.11,grit))*(.893+.486*(n-.5)*clear)*(1.+clear*(lip-.631*cut));
  }
  vec3 avenuePaving(vec2 world,vec3 finish){
    vec2 delta=world+vec2(2064.,733.);
    vec2 p=mat2(.990268,.139173,-.139173,.990268)*delta;
    float edge=max(max(-32.-p.x,p.x-1321.),max(-28.-p.y,p.y-36.));
    float reach=distance(cameraPosition.xz,world);
    if(edge>0.||reach>73.)return finish;
    vec2 unit=p/vec2(.228,.114);
    vec2 pixel=max(fwidth(unit),vec2(.006));
    float t=.5-abs(fract(unit.x)-.5);
    float wave=clamp(t*10.4-2.067,0.,1.);
    unit.y+=.186*wave;
    vec2 st=fract(unit),joint=.5-abs(st-.5);
    vec2 aa=clamp(pixel*.625,vec2(.005),vec2(.39));
    vec2 spacing=vec2(.019,.028);
    vec2 seal=smoothstep(spacing-aa,spacing+aa,joint);
    float seam=(1.-seal.x*seal.y)/(1.+pixel.x*3.2);
    float highlight=(1.-smoothstep(.0,.033+aa.x,abs(joint.x-.039)))*step(.5,st.x);
    vec2 cell=floor(unit);
    vec3 hash=fract(vec3(cell.xyx)*vec3(.11393,.12341,.11089));
    hash+=dot(hash,hash.zxy+31.894);
    float n=fract((hash.x+hash.y)*hash.z);
    float age=.979+.138*n-.103*sin(p.x*1.721+sin(p.y*2.03));
    float grit=dot(finish,vec3(.268,.489,.243));
    vec3 tile=vec3(.264,.226,.194)*age*(.66+min(1.37,grit)*1.12);
    tile*=1.-.78*seam+.115*highlight/(pixel.x*7.+1.);
    return mix(finish,tile,(1.-smoothstep(-2.,0.,edge))*(1.-smoothstep(27.,73.,reach)));
  }
`;
