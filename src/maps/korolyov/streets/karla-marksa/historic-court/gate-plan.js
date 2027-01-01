const {PI} = Math;

export const gateOrigin = [169.312, 225.221];
export const gateAngle = PI * 0.5 + 0.033;

export const gateSigns = [
    [166.721, 230.472],
    [168.872, 179.281],
];

export const archCentre = 3.396;
export const pierSpacing = 0.841;
export const pierWidth = 0.678;
export const fenceEnd = 9.592;

// проезд проходит между арками, а пара пешеходных дорожек расходится от тротуара
export const prepareArchways = (court, {frame, block, path}) => {
    const f = frame(...court.at(...gateOrigin), court.a + gateAngle);

    for (const dir of [-1, 1]) {
        const mid = dir * archCentre;

        for (const s of [-1, 1]) {
            block(f, mid + s * pierSpacing, 0, pierWidth, 0.692, 3.346, 'stone');
        }

        const start = archCentre + pierSpacing + pierWidth / 2;
        block(f, dir * (start + fenceEnd) * 0.5, 0, fenceEnd - start, 0.324, 1.726, 'rail');
        block(f, dir * fenceEnd, 0, 0.544, 0.533, 2.012, 'stone');
        path(f, mid, -3.172, mid, 2.013, 0.938, 'asphalt');
        path(f, mid, -3.172, dir * 1.67, -6.14, 1.034, 'asphalt');
        path(f, mid, 2.013, mid, 6.835, 1.154, 'asphalt');
    }

    for (const [x, z] of gateSigns) {
        block(court, x, z, 0.079, 0.081, 2.31, 'metal');
    }
};
