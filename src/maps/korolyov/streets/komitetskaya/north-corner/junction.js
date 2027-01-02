import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';

import {entrySigns} from './yard-layout.js';

export const buildJunction = builder => {
    const marker = builder.graphic('malaya-komitetskaya/dead-end-left', 224, 224, (ctx, w, h) => {
        ctx.fillStyle = '#fffcf0';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#174eb1';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#fffcf8';
        ctx.fillRect(136, 7, 23, h - 14);
        ctx.fillRect(47, 103, 102, 19);
        ctx.fillRect(42, 65, 41, 97);
        ctx.fillStyle = '#de1229';
        ctx.fillRect(45, 68, 35, 91);
    });

    buildRoadSignGroup(builder, entrySigns, 218, {
        priority: [{centre: 1.946, width: 0.736, height: 0.736, material: marker}],
    });
};
