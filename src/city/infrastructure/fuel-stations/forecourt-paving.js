// the fuel court is an inlay in the road mesh, graded to the actual ground at each corner
export const buildFuelForecourtPaving = (cityData, road) => {
    for (const s of cityData.stations) {
        const {w, d, x, z, a} = s.roof;
        const width = w + 1.26;
        const length = d + 1.944;

        const nx = Math.ceil(width / 1.94),
            nz = Math.ceil(length / 1.94);

        road.add(s.f.x, s.f.z, ({vertex, quad}) => {
            const row = j => {
                const v = length * (j / nz - 0.5);

                return Array.from({length: nx + 1}, (_, i) => {
                    const u = width * (i / nx - 0.5);

                    const [px, pz] = s.f.at(
                        x + Math.cos(a) * u - Math.sin(a) * v,
                        z + Math.cos(a) * v + Math.sin(a) * u,
                    );

                    return vertex(
                        px,
                        cityData.land(px, pz) + 0.018,
                        pz,
                        0,
                        1,
                        0,
                        px * 0.123,
                        pz * 0.123,
                        u,
                        v,
                        width * 0.5,
                        length * 0.5 + v,
                        length * 0.5 - v,
                        3.54,
                        64,
                        0,
                    );
                });
            };

            let previous = row(0);

            for (let j = 1; j <= nz; j++) {
                const next = row(j);

                for (let i = 0; i < nx; i++) {
                    quad(next[i], next[i + 1], previous[i], previous[i + 1]);
                }

                previous = next;
            }
        });
    }
};

// mark the grey concrete pavers around the pumps
export const fuelForecourtShader = `
  if(vProfile.z>63.5&&vProfile.z<64.5){
    float curb=min(outer,junction);
    sheltered=smoothstep(.561,1.754,curb+.652*(chip.g-.127));
    vec2 bond=vec2(vStreet.x,course)*vec2(4.321,8.642);
    bond.x+=.5*mod(floor(bond.y),2.);
    vec2 ledge=abs(fract(bond)-.5);
    float soften=1.-smoothstep(.032,.128,max(aa,aaV));
    float joints=smoothstep(.394,.498,max(ledge.x,ledge.y))*soften;
    float shade=dot(chip,vec3(.493,1.228,.242))+.562;
    vec3 tiles=mix(vec3(.169,.173,.178),worn*1.283,.573)*shade*(1.-.317*joints);
    float channel=abs(junction-.346);
    float holes=1.-smoothstep(.32,.44,abs(fract(vStreet.x*16.)-.5));
    float ironBar=.278+.422*soften*holes;
    float grille=1.-smoothstep(.081,.095+aaV,channel);
    float flange=1.-smoothstep(.109,.13+aaV,channel);
    tiles=mix(tiles,mix(vec3(.278),vec3(.123,.122,.115)*ironBar,grille),flange*.961);
    float seam=abs(mod(vStreet.x+2.921,5.842)-2.921);
    tiles*=.982+.029*sin(bond.y*1.37)*soften-.217*(1.-smoothstep(.011,.026+aa,seam));
    worn=tiles;
  }
`;
