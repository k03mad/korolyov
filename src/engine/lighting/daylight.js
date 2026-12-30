import * as T from 'three';

// only the last city field survives a car change or a restart
let last;

const sameSites = sites => {
    const before = last.sites;

    return (
        before.length === sites.length &&
        sites.every((b, i) => {
            const a = before[i];

            return (
                a.x === b.x &&
                a.z === b.z &&
                a.w === b.w &&
                a.l === b.l &&
                a.a === b.a &&
                a.height === b.height
            );
        })
    );
};

const bake = (cityData, facilities, {step, columns, rows, west, north}, sx, sz) => {
    const pixels = new Uint8Array(columns * rows * 4);

    const footprint = (x, z, width, depth, a, height, paved = 8) => {
        const c = Math.cos(a),
            s = Math.sin(a);

        const b = width * 0.5,
            d = depth * 0.5;

        const l = Math.abs(b * c) + Math.abs(d * s);
        const k = Math.abs(b * s) + Math.abs(d * c);
        const extrude = Math.min(height, 254);

        // flat paving has no ambient occlusion halo or extruded shadow
        const m =
            height > 0 ? Math.max(paved + 3, 13) : (paved + 0.7) * (Math.abs(c) + Math.abs(s));

        const i0 = Math.max(0, Math.floor((x - l - m - Math.max(sx * extrude, 0) - west) / step));

        const i1 = Math.min(
            columns - 1,
            Math.ceil((x + l + m - Math.min(sx * extrude, 0) - west) / step),
        );

        const j0 = Math.max(0, Math.floor((z - k - m - Math.max(sz * extrude, 0) - north) / step));

        const j1 = Math.min(
            rows - 1,
            Math.ceil((z + k + m - Math.min(sz * extrude, 0) - north) / step),
        );

        const du = sx * c + sz * s,
            dv = sz * c - sx * s;

        const ru = 1 / (Math.abs(du) > 0.0001 ? du : 0.0001),
            rv = 1 / (Math.abs(dv) > 0.0001 ? dv : 0.0001);

        const hu = Math.abs(b * ru),
            hv = Math.abs(d * rv);

        const um = (west + step * (i0 + 0.5) - x) * c,
            vm = -(west + step * (i0 + 0.5) - x) * s;

        if (!height) {
            const r = paved + 0.7;

            for (let j = j0; j <= j1; j++) {
                const dz = north + step * (j + 0.5) - z;
                let u = um + dz * s;
                let v = vm + dz * c;
                let n = (j * columns + i0) * 4;

                for (let i = i0; i <= i1; i++, n += 4, u += step * c, v -= step * s) {
                    const value = (r - Math.max(Math.abs(u) - b, Math.abs(v) - d)) * 94;

                    if (value > pixels[n]) {
                        pixels[n] = Math.min(255, value);
                    }
                }
            }

            return;
        }

        for (let j = j0; j <= j1; j++) {
            const dz = north + step * (j + 0.5) - z;
            let u = um + dz * s;
            let v = vm + dz * c;
            let n = (j * columns + i0) * 4;

            for (let i = i0; i <= i1; i++, n += 4, u += step * c, v -= step * s) {
                const edge = Math.max(Math.abs(u) - b, Math.abs(v) - d);

                if (edge < m) {
                    if (paved > 0) {
                        pixels[n] = Math.max(pixels[n], Math.min(255, (paved + 0.7 - edge) * 94));
                    }

                    if (height > 0) {
                        const q = Math.max(0, edge);
                        const f = 1 / (1 + q * (0.146 + 0.029 * q));
                        pixels[n + 1] = Math.max(pixels[n + 1], f * 249);
                    }
                }

                if (!extrude) {
                    continue;
                }

                const lu = -u * ru,
                    lv = -v * rv;

                const upper = Math.min(extrude, lu + hu, lv + hv);

                if (upper > Math.max(0, lu - hu, lv - hv)) {
                    pixels[n + 2] = Math.max(pixels[n + 2], upper);
                }
            }
        }
    };

    const dot = (x, z, r, channel, amount, soft) => {
        const i0 = Math.max(0, Math.ceil((x - r - west) / step - 0.5));
        const i1 = Math.min(columns - 1, Math.floor((x + r - west) / step - 0.5));
        const j0 = Math.max(0, Math.ceil((z - r - north) / step - 0.5));
        const j1 = Math.min(rows - 1, Math.floor((z + r - north) / step - 0.5));

        for (let j = j0; j <= j1; j++) {
            const dz = north + step * (j + 0.5) - z;
            let n = (j * columns + i0) * 4 + channel;

            for (let i = i0; i <= i1; i++, n += 4) {
                const dx = west + step * (i + 0.5) - x;
                const q = 1 - (dx * dx + dz * dz) / (r * r);

                if (q <= 0) {
                    continue;
                }

                pixels[n] = Math.max(pixels[n], amount * Math.min(1, q * soft));
            }
        }
    };

    for (let i = 0; i < cityData.field.length; i++) {
        const zone = cityData.field[i];

        let landShade;

        if (zone === 6 || zone === 7 || zone === 11 || zone === 17) {
            landShade = 255;
        } else {
            landShade = zone === 10 || zone === 13 ? 53 : 0;
        }

        pixels[4 * i] = landShade;
    }

    for (const b of cityData.bays) {
        if (b.kerb) {
            footprint(b.x, b.z, 2.4, 6.2, b.a, 0, 0.61);
        }
    }

    for (const seg of cityData.plan.segments) {
        const {p, q} = seg;

        if (p.lift >= 1.6) {
            footprint(
                (p.x + q.x) * 0.5,
                (p.z + q.z) * 0.5,
                seg.path.width + 0.961,
                seg.l + 1.04,
                Math.atan2(seg.rx, -seg.rz),
                Math.min(p.lift, q.lift) - 0.29,
                0,
            );
        } else if (!seg.path.dirt) {
            footprint(
                (p.x + q.x) * 0.5,
                (p.z + q.z) * 0.5,
                seg.path.width + 0.36,
                seg.l + 1.23,
                Math.atan2(seg.rx, -seg.rz),
                0,
                0.278,
            );
        }
    }

    for (const b of cityData.architecture) {
        if (b.platform) {
            continue;
        }

        const paved = b.type === 2 ? 0.095 : 1.115;
        const {spans} = b;

        if (b.volumes) {
            for (const v of b.volumes) {
                footprint(v.x, v.z, v.width, v.depth, v.a, v.height, paved);
            }
        } else if (spans) {
            for (let j = 0; j < spans.length; j += 4) {
                footprint(spans[j], spans[j + 1], spans[j + 2], spans[j + 3], b.a, b.height, paved);
            }
        } else {
            footprint(b.x, b.z, b.width, b.depth, b.a, b.height, paved);
        }
    }

    for (const b of facilities) {
        if (b.w * b.l > 20) {
            footprint(b.x, b.z, b.w, b.l, b.a, b.height, 6);
        }
    }

    for (const b of cityData.parks) {
        if (['green', 'park', 'gorky', 'garden', 'pond', 'victory', 'msu'].includes(b.type)) {
            footprint(b.x, b.z, 4, b.l, b.a, 0, 1.82);
            footprint(b.x, b.z, b.w, 5, b.a, 0, 1.82);
        } else if (!['kremlin', 'stadium', 'sport'].includes(b.type)) {
            footprint(b.x, b.z, b.w, b.l, b.a, 0, 3);
        }
    }

    for (const t of cityData.trees) {
        const size = t.h * (t.type === 1 ? 0.226 : 0.385);
        dot(t.x, t.z, size + 2.6, 1, 164, 1.21);
        dot(t.x - sx * t.h * 0.639, t.z - sz * t.h * 0.639, size + 0.68, 3, 226, 1.67);
        dot(t.x - sx * t.h * 0.406, t.z - sz * t.h * 0.406, size, 3, 138, 1.22);
    }

    return pixels;
};

// the channels store paving, ambient shade, sunward height and foliage
export const createCityLighting = (world, cityData, facilities) => {
    const {domain} = cityData;
    const {step, columns, rows, west, north} = domain;

    const sx = world.lightOffset.x / world.lightOffset.y,
        sz = world.lightOffset.z / world.lightOffset.y;

    if (
        !last ||
        last.data !== cityData ||
        last.sx !== sx ||
        last.sz !== sz ||
        !sameSites(facilities)
    ) {
        last = null;
        const pixels = bake(cityData, facilities, domain, sx, sz);
        const sites = facilities.map(({x, z, w, l, a, height}) => ({x, z, w, l, a, height}));
        last = {pixels, data: cityData, sx, sz, sites};
    }

    const {pixels} = last;

    const texture = new T.DataTexture(pixels, columns, rows, T.RGBAFormat, T.UnsignedByteType);
    texture.magFilter = T.LinearFilter;
    texture.minFilter = T.LinearMipmapLinearFilter;
    texture.generateMipmaps = true;
    texture.needsUpdate = true;
    world.cityShadow = texture;

    Object.assign(world.uniforms, {
        cityField: {value: texture},
        cityDomain: {value: new T.Vector4(-west, -north, 1 / (step * columns), 1 / (step * rows))},
        citySun: {value: new T.Vector2(sx, sz)},
    });

    // a planter needs an entire grass cell, a tyre only needs its local contact patch
    world.lawn = (x, z) => {
        const i = Math.trunc((x - west) / step);
        const j = Math.trunc((z - north) / step);

        return i > 0 && i < columns && j > 0 && j < rows && pixels[(j * columns + i) * 4] < 74;
    };

    world.looseGround = (x, z, threshold = 119) => {
        const u = (x - west) / step - 0.5,
            v = (z - north) / step - 0.5;

        const i = Math.floor(u),
            j = Math.floor(v);

        if (i < 0 || j < 0 || i >= columns - 1 || j >= rows - 1) {
            return true;
        }

        const k = (j * columns + i) * 4;
        const h = k + columns * 4;
        const dx = u - i;
        const dz = v - j;
        const a = pixels[k] + (pixels[k + 4] - pixels[k]) * dx;
        const b = pixels[h] + (pixels[h + 4] - pixels[h]) * dx;
        return a + (b - a) * dz < threshold;
    };
};

export const LIGHT_FIELD_GLSL = `
  uniform sampler2D cityField;
  uniform vec4 cityDomain;
  uniform vec2 citySun;
  vec2 fieldUV(vec2 p){return (p+cityDomain.xy)*cityDomain.zw;}
  vec3 cascade(vec3 position){
    vec2 uv=fieldUV(position.xz);
    vec4 ai=texture2D(cityField,uv);
    float h=max(.0,position.y);
    #ifdef TOWN_FIELD
      h=max(.0,h-townHeight(position.xz)-.14);
    #endif
    float ao=ai.g*(1.-smoothstep(.0,7.59,h));
    float reach=distance(cameraPosition,position);
    vec2 sunUV=fieldUV(position.xz-citySun*h);
    vec4 sampleSun=texture2D(cityField,sunUV);
    float height=sampleSun.b*255.;
    float footprint=smoothstep(h+.95,h+5.,height);
    float crown=sampleSun.a*(1.-smoothstep(2.,11.,h));
    float castShade=max(footprint,crown);
    float dist=20.+smoothstep(26.,61.,reach)*9.;
    float blend=smoothstep(dist,dist+14.,reach);
    float shade=castShade*min(1.,.154+blend);
    return vec3(ao,shade,ai.r);
  }
`;
