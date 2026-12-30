import {buildRoadSignGroup} from '../../../../city/roads/restriction-signs.js';

import {buildCourtyardLightMast, buildOverheadLightWire} from './courtyard-lighting.js';
import {passageYardLights, passageHeatingRoute, passageTowAwaySign} from './passage-plan.js';

const {PI} = Math;
const paint = 0x34_39_36;
const flange = 0x68_62_57;

// the low pipe follows the fence on the industrial side. The foil jacket ends at each saddle
export const buildKaliningradskyHeatingPipe = builder => {
    const {metal, matte, drum, rod, box} = builder;
    const lines = passageHeatingRoute.map(([x, z]) => [x, 2.369 + builder.ground(x, z), z]);

    for (const [x, y, z] of lines) {
        drum(metal, paint, x, y * 0.5 - 0.262, z, 0.085, y + 0.351, 0.09, 7);
        box(metal, paint, x, y - 0.118, z, 0.259, 0.097, 0.509);
        drum(matte, flange, x, 0.11, z, 0.18, 0.362, 0.14, 7);
        rod(metal, flange, [x - 0.115, y, z], [x + 0.115, y, z], 0.294, 0.282, 9);
    }

    for (const [x, y, z] of [lines[0], lines.at(-1)]) {
        const sign = x < 0 ? -1 : 1;

        const a = [x + sign * 0.71, y, z],
            b = [x + sign * 1.038, y - 0.291, z];

        builder.line(metal, 0xb7_b6_ac, [[x, y, z], a, b, [b[0], -0.392, z]], 0.236, 0.237, 9);
        drum(metal, paint, b[0], 0.677, z, 0.146, 1.886, 0.145, 7);
    }

    for (let i = 1; i < lines.length; i++) {
        const [x, y, z] = lines[i - 1],
            [u, h, v] = lines[i];

        const point = t => [x + (u - x) * t, y + (h - y) * t, z + (v - z) * t];
        const n = Math.round((u - x) / 1.128);

        for (let j = 0; j < n; j++) {
            const tone = Math.cos(i * j * 5);

            let tint;

            if (tone < -0.931) {
                tint = 0x55_42_3b;
            } else if (tone > 0.611) {
                tint = 0xce_cf_cd;
            } else {
                tint = tone > -0.54 ? 0xb7_b6_ae : 0xac_a6_94;
            }

            const d = (j + 0.494) / n;
            const mid = point(d);
            mid[1] += 0.011 * tone;
            rod(metal, tint, point(j / n), mid, 0.233, 0.242, 8);
            rod(metal, tint, mid, point((j + 1) / n), 0.247, 0.239, 8);

            if (!j) {
                continue;
            }

            builder.level(112);
            rod(metal, flange, point((j - 0.017) / n), point((j + 0.027) / n), 0.248, 0.248, 8);
            builder.level();
        }
    }
};

export const buildKaliningradskyPassageLights = builder => {
    const anchors = passageYardLights.map(([x, z], i) => {
        const a = i < 2 ? PI : 0;
        buildCourtyardLightMast(builder, i % 2, [x, z, a]);
        return [x, builder.ground(x, z) + 8.39, z];
    });

    for (let i = 1; i < anchors.length; i++) {
        buildOverheadLightWire(builder, anchors[i - 1], anchors[i], 1, 1.29);
    }

    buildOverheadLightWire(builder, [20.765, 10.45, -8.351], anchors[0], 1, 0.89);
    buildOverheadLightWire(builder, [-22.972, 9.041, -8.644], anchors[1], 1, 0.926);
    buildOverheadLightWire(builder, [-39.041, 12.148, -23.7], anchors[2], 1, 0.681);
    buildRoadSignGroup(builder, [[...passageTowAwaySign, 1.431, 'tow']]);
};
