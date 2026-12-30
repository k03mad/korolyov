import * as T from 'three';

import {createGeometryBuilder} from '../../engine/geometry/assembly.js';

const {PI} = Math;

export const buildRiderFrame = (m, low, dye) => {
    const root = new T.Group();
    const builder = createGeometryBuilder(root);
    const count = n => (low ? Math.min(n, 6) : n);

    const cut = (col, rows, N = 12) => {
        const n = count(N);

        builder.skin(
            m,
            col,
            rows.map(([y, w, d, z = 0, x = 0]) => {
                const ring = [];

                for (let j = 0; j <= n; j++) {
                    const a = (PI * 2 * j) / n;
                    ring.push([x + w * Math.sin(a), y, z + d * Math.cos(a)]);
                }

                return ring;
            }),
        );
    };

    return {
        low,
        dye,
        cut,
        pose: builder.pose,
        skin: (...args) => builder.skin(m, ...args),
        shape: (...args) => builder.geometry(m, ...args),
        box: (...args) => builder.box(m, ...args),
        ball: (col, x, y, z, w, h, d, n = 9) => builder.orb(m, col, x, y, z, w, h, d, count(n)),
        rod: (col, a, b, width, n = 6) => builder.rod(m, col, a, b, width, width, count(n)),
        line: (col, a, w, d, n = 0) => builder.line(m, col, a, w, d, count(n)),
        label: (...args) => builder.panel(m, ...args),
        ring: (g, col, x, y, z) => builder.geometry(m, col, g, x, y, z, 1, 1, 1, PI * 0.5),
        hub: (c, y, z, w, d) =>
            builder.pose(
                0,
                y,
                z,
                0,
                () => builder.drum(m, c, 0, 0, 0, w, d, w, low ? 7 : 13),
                1,
                0,
                PI * 0.5,
            ),
        joint: (id, draw) => builder.part(m, 'joint', id, draw),
        finish: () => {
            builder.finish();
            return root.children[0].children[0].geometry;
        },
    };
};

export const joints = `
  attribute vec4 detail;
  attribute float joint;
  varying float dissolve;
  mat2 spin(float a){
    float c=cos(a),s=sin(a);
    return mat2(c,s,-s,c);
  }
  vec3 handle(vec3 p,float turn){
    vec3 n=vec3(0.,.965459,.260557);
    return p*cos(turn)-cross(n,p)*sin(turn)+n*dot(n,p)*(1.-cos(turn));
  }
  vec3 elbow(vec3 a,vec3 b,float l,float r,float bend){
    vec3 d=b-a;
    float len=max(.001,length(d));
    d/=len;
    float along=.5*(len+(l*l-r*r)/len);
    float h=sqrt(max(.0,l*l-along*along));
    vec3 side=normalize(cross(vec3(1.,.0,.0),d));
    return a+d*along+side*(bend*h);
  }
  void linkTo(vec3 a,vec3 b,inout vec3 p,inout vec3 normal){
    vec3 v=a-b;
    vec3 y=normalize(v);
    vec3 z=normalize(cross(vec3(1.,0.,0.),y));
    vec3 x=cross(y,z);
    p=a+mat3(x,v,z)*p;
    normal=mat3(x,y/length(v),z)*normal;
  }
`;
