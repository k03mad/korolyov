// the long, dry cut behind the cycle path needs a finer profile than the town relief
// d runs south from the road bridge, u across the banks towards the cycle path
const c = 0.9392163099390028,
    s = 0.3433259721380873;

const west = -2244.65;
const north = -699.85;
const offset = d => 0.1372 * Math.min(0, d + 1207);
const columns = 240;
const rows = 3841;
const first = -2640;
const step = 1.25;
const SCALE = 4.25;

export const getGreenwayRavineCoordinates = (x, z) => {
    const u = x - west;
    const v = z - north;
    const d = u * s + v * c;
    return [u * c - v * s - offset(d), d];
};

export const getGreenwayPoint = (u, d) => {
    const across = u + offset(d);
    return [west + across * c + d * s, north - across * s + d * c];
};

const ease = t => {
    if (t <= 0) {
        return 0;
    }

    return t >= 1 ? 1 : t * t * (3 - 2 * t);
};

const shoulder = t => {
    if (t <= 0 || t >= 1) {
        return t <= 0 ? 0 : 1;
    }

    // a nearly linear slope between two rounded corners
    const k = 0.189;

    let edge;

    if (t < k) {
        edge = (t * t * 0.5) / k;
    } else {
        edge = t > 1 - k ? 1 - k - ((1 - t) * (1 - t) * 0.5) / k : t - k * 0.5;
    }

    return edge / (1 - k);
};

// the asphalt walk follows the high strip between the two stairheads at Komitetsky Les
export const greenwayBanks = {
    bounds: [-2635, -1680, -2533, -1548],
    offset: (x, z) => {
        const [u, d] = getGreenwayRavineCoordinates(x, z);
        const ridge = shoulder((u - 0.16) / 3.498) * shoulder((16.727 - u) / 2.485);
        const ramp = shoulder((u + 27.738) / 1.974) * shoulder((-14.21 - u) / 11.972);
        const approach = 0.795 * ramp * ease((6.82 - Math.abs(d + 974.9)) / 4.41);
        const crest = 1.48 - 0.34 * ease((u - 5.31) / 7);
        return approach + crest * ridge * ease((38 - Math.abs(d + 980)) / 26);
    },
};

// left rim, foot of slope, opposite foot, right rim and depth in metres
// the three stair crossings match the landings in the street plan
const sections = [
    [-590, -17.2, -9.6, 6, 14.4, 2.4],
    [-530, -19.2, -11.2, 5.4, 13.3, 3.54],
    [-480, -18.477, -11.11, 5.78, 12.433, 3.399],
    [-378, -17.86, -9.11, 6.15, 13.13, 3.003],
    [-310, -15.937, -7.3, 7.19, 15.46, 3.141],
    [-207, -15.627, -6.59, 6.941, 15.23, 3.376],
    [-61, -15.14, -5.64, 6.39, 14.92, 3.418],
    [-25, -13.241, -6.48, 6.345, 14.892, 3.19],
    [0, -14.722, -6.07, 5.941, 14.59, 3.143],
    [53, -14.636, -5.884, 5.863, 14.332, 3.016],
    [118, -14.461, -5.47, 6.09, 14.109, 3.279],
    [209, -15.911, -5.565, 5.036, 12.423, 3.596],
    [311, -16.837, -5.83, 3.73, 11.948, 3.416],
    [411, -15.691, -5.653, 4.939, 12.174, 3.312],
    [501, -14.557, -4.983, 5.911, 12.749, 3.237],
    [777, -15.534, -5.931, 5.68, 13.128, 3.174],
    [921, -14.443, -5.967, 6.511, 14.02, 2.576],
    [1074, -14.406, -6.321, 6.317, 14.218, 2.424],
    [1580, -13.79, -5.447, 5.869, 14.714, 2.61],
    [1938, -13.722, -5.639, 6.043, 14.688, 2.493],
    [2160, -12.178, -5.131, 6.047, 15.617, 1.176],
];

const carve = (out, i, left, lo, hi, right, depth) => {
    if (depth <= 0) {
        return;
    }

    const from = Math.max(0, Math.floor(columns * 0.5 + left * 2));
    const to = Math.min(columns - 1, Math.ceil(columns * 0.5 + right * 2));

    for (let col = from; col <= to; col++) {
        const u = (col - columns * 0.5) * 0.5;
        const weight = shoulder(Math.min((u - left) / (lo - left), (right - u) / (right - hi)));
        const floor = depth * weight;
        out[i + col] = Math.max(out[i + col], Math.round((floor * 255) / SCALE));
    }
};

export const prepareGreenwayRavineRelief = function* () {
    const pixels = new Uint8Array(columns * rows);
    let section = 0;

    for (let j = 0; j < rows; j++) {
        if (j % 512 === 0) {
            yield;
        }

        const d = first + j * step,
            i = j * columns;

        const a = 0.132 * Math.sin(0.041 * d) + 0.094 * Math.cos(0.127 * d);
        const b = 0.216 * Math.cos(0.063 * d) - 0.066 * Math.sin(0.249 * d);

        if (d < -697) {
            // separate the two wooded gullies under the four pedestrian spans in Yubileyny
            const end = ease((-699 - d) / 49.7) * ease((d + 2511) / 102);
            const grade = ease((Math.abs(d + 1317) - 19) / 42);
            const height = grade * end;
            const bend = ease((-1098 - d) * 0.0117);
            const u = 2.77 * bend;

            // north of the bridges the path follows a broad flat ridge between the ditches
            const ridge = ease((-1090 - d) / 118);
            const middle = (-d - 1310) * 0.0137 - 24 * ease((-d - 2350) / 170);
            // leave a full earthen seat under both staircases, including their bottom platforms
            const left = 5.29 * ease((13.26 - Math.abs(d + 975.12)) / 9.8);
            const right = 5.17 * ease((13.26 - Math.abs(d + 984.09)) / 9.8);
            const slope = (bridge, forest) => bridge + (middle + forest - bridge) * ridge;

            carve(
                pixels,
                i,
                slope(u - 14.08, -23.18) + a,
                slope(u - 8.311, -18.68) + b,
                slope(u - 1.153 - left, -15.27) + a,
                slope(u + 4.18 - left, -8.87) + b,
                (2.765 + 0.43 * bend - 0.36 * a) * height,
            );

            carve(
                pixels,
                i,
                slope(13.397 - u + right, 8.56) - a,
                slope(18.469 - u + right * 0.74, 14.93) + a,
                slope(23.938 - u, 18.119) + b,
                slope(29.262 - u, 22.633) - b,
                (3.258 - 0.881 * bend + b) * height,
            );

            const drain = height * ease((180 - Math.abs(d + 980)) / 116);
            carve(pixels, i, -40.074 + b, -36.029, -32.175, -28.297 + a, 1.87 * drain);

            carve(
                pixels,
                i,
                44.941 - b,
                47.737,
                49.347,
                52.982 - b,
                1.387 * drain * ease((61 - Math.abs(d + 986)) / 52),
            );

            continue;
        }

        const cut =
            ease((d + 576) / 46) *
            ease((Math.abs(d - 851) - 43) / 48) *
            ease((Math.abs(d - 1611) - 16) / 48) *
            ease((2071 - d) / 67);

        if (!cut) {
            continue;
        }

        while (d > sections[section + 1][0]) {
            section++;
        }

        const from = sections[section],
            to = sections[section + 1];

        const t = ease((d - from[0]) / (to[0] - from[0]));
        const value = k => from[k] + (to[k] - from[k]) * t;

        carve(
            pixels,
            i,
            value(1) + a,
            value(2) + b,
            value(3) - a,
            value(4) + b,
            cut * (value(5) + 0.163 * a),
        );
    }

    // bilinear interpolation is identical to the vertex shader on the moving ground mesh
    const depth = (x, z) => {
        if (x < -3454 || x > -1428 || z < -3110 || z > 1299) {
            return 0;
        }

        const a = x - west,
            b = z - north,
            d = a * s + b * c;

        const u = (a * c - b * s - offset(d)) * 2 + columns * 0.5,
            v = (d - first) / step;

        if (u < 0 || u >= columns - 1 || v < 0 || v >= rows - 1) {
            return 0;
        }

        const k = Math.floor(u);
        const j = Math.floor(v);
        const t = u - k;
        const h = v - j;
        const i = j * columns + k;
        const l = pixels[i] + t * (pixels[i + 1] - pixels[i]);
        const r = pixels[i + columns] + t * (pixels[i + 1 + columns] - pixels[i + columns]);
        return (l + (r - l) * h) * (SCALE / 255);
    };

    return {pixels, depth, columns, rows, first, step};
};

export const greenwayAxisShader = `
  uniform sampler2D parkCut;
  vec2 greenwayPosition(vec2 p){
    vec2 shift=p+vec2(${-west},${-north});
    vec2 axis=vec2(${s},${c});
    float d=dot(shift,axis);
    float u=dot(shift,vec2(axis.y,-axis.x))-.1372*min(0.,d+1207.);
    return vec2(u,d);
  }
`;

export const getGreenwayRavineShader = width => `
  ${greenwayAxisShader}
  float greenDepth(vec2 p){
    vec2 local=greenwayPosition(p);
    float u=local.x,d=local.y;
    if(abs(u)>59.8||d< -2550.||d>2100.)return 0.;
    vec2 uv=vec2(2.*u+${columns / 2 + 0.5},(d+${-first}.)/${step}+.5);
    return texture2D(parkCut,uv/vec2(${width}.,${rows}.)).r*${SCALE};
  }
`;
