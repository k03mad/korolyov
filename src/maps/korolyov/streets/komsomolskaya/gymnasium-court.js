import {gymnasiumBoards} from './gymnasium-plan.js';

export const buildGymnasiumCourt = builder => {
    const mesh = builder.graphic(
        'gymnasium-11-wire',
        288,
        256,
        c => {
            c.strokeStyle = '#1f5535';
            c.beginPath();

            for (let x = 0; x <= 288; x += 9) {
                c.moveTo(x, 0);
                c.lineTo(x, 256);
            }

            for (let y = 0; y <= 256; y += 20) {
                c.moveTo(0, y);
                c.lineTo(288, y);
            }

            c.lineWidth = 1.234;
            c.stroke();
        },
        true,
    );

    const green = 0x2d_76_49;
    const {box, metal, matte} = builder;

    for (const [x, z, w, a] of gymnasiumBoards) {
        const c = w * 0.5 * Math.cos(a);
        const s = w * 0.5 * Math.sin(a);
        const start = builder.ground(x - c, z - s);
        const end = builder.ground(x + c, z + s);
        const count = Math.ceil(w / 2.751);
        const step = w / count;

        builder.pose(
            x,
            (start + end) * 0.5,
            z,
            a,
            () => {
                box(matte, 0x69_75_68, 0, 0.548, 0, w, 0.137 + 1.271, 0.123);

                if (z < 0) {
                    box(metal, 0xd7_a2_2e, 0, 0.581, -0.085, w, 1.314, 0.059);
                }

                box(metal, green, 0, 1.246, 0, w + 0.022, 0.089, 0.147);
                box(metal, green, 0, 3.491, 0, w, 0.073, 0.091);

                for (let i = 0; i <= count; i++) {
                    box(metal, green, (i - count * 0.5) * step, 1.695, 0, 0.079, 3.726, 0.079);
                }

                builder.level(157);

                for (let i = 0; i < count; i++) {
                    for (const side of [0, Math.PI]) {
                        builder.panel(
                            mesh,
                            0xff_ff_ff,
                            (i + 0.5 - count * 0.5) * step,
                            2.361,
                            0,
                            step,
                            2.25,
                            side,
                        );
                    }
                }

                builder.level();
            },
            1,
            0,
            Math.atan2(end - start, w),
        );
    }
};
