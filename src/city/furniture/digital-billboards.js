// a single image and one clock drive all changing faces
const strips = [
    ['В кино с четверга', '6+', '#cc9451', '#131720'],
    ['Квартиры у парка', 'НОВЫЙ КВАРТАЛ', '#dfc085', '#092821'],
    ['По карте покупателя', 'ВЕСЬ МЕСЯЦ', '#ffd141', '#b22714'],
    ['Билеты в кассах арены', '0+', '#91d5fd', '#0f2442'],
    ['Коллекция сезона', 'САЛОН МЕБЕЛИ', '#f1c5fb', '#723072'],
    ['Праздничный концерт', '12+', '#ffe0ae', '#4d0e17'],
];

export const configureBillboardSequence = (p, screen) => {
    screen.onBeforeCompile = shader => {
        shader.uniforms.seconds = p.w.uniforms.windT;

        shader.vertexShader = `attribute float programme;uniform float seconds;varying float outputLevel;\n${shader.vertexShader.replace(
            '#include <uv_vertex>',
            `
        #include <uv_vertex>
        float frame=seconds/12.67+programme;
        float index=mod(floor(frame),6.);
        outputLevel=.465+.535*smoothstep(.0,.012,min(fract(frame),1.-fract(frame)));
        vMapUv=(vec2(mod(index,2.),2.-floor(index*.5))+.014+.972*uv)/vec2(2.,3.);
      `,
        )}`;

        shader.fragmentShader = `varying float outputLevel;\n${shader.fragmentShader.replace(
            '#include <map_fragment>',
            `
        #include <map_fragment>
        float pixel=vMapUv.y*546.;
        float grid=1.-smoothstep(.19,.62,fwidth(pixel));
        diffuseColor.rgb=(diffuseColor.rgb+vec3(.012,.013,.017))*outputLevel*(1.-grid*.137*(1.+cos(6.283185*pixel)));
      `,
        )}`;
    };

    screen.customProgramCacheKey = () => 'station-panels';
    screen.map.anisotropy = 4;
    return screen;
};

const artwork = builder => {
    if (builder.w.streetPanel) {
        return builder.w.streetPanel;
    }

    const screen = builder.graphic(
        'Уличные экраны',
        1264,
        1176,
        (ctx, w, h) => {
            const image = builder.w.screens;
            const width = w / 2;
            const height = h / 3;
            const dx = image.width / 2;
            const dy = image.height / 3;

            for (const [i, [title, label, ink, bg]] of strips.entries()) {
                const x = i % 2,
                    y = Math.floor(i / 2);

                ctx.save();
                ctx.translate(x * width, y * height);
                ctx.fillStyle = bg;
                ctx.fillRect(0, 0, width, height);

                ctx.drawImage(
                    image,
                    x * dx + 2,
                    y * dy + 2,
                    dx - 4,
                    dy - 4,
                    0,
                    0,
                    width,
                    height - 63,
                );

                ctx.fillStyle = ink;
                ctx.fillRect(0, height - 64, width, 3);
                ctx.textBaseline = 'middle';
                ctx.font = '700 28px Arial';
                ctx.fillText(title.toUpperCase(), 21, height - 31, 365);
                ctx.textAlign = 'right';
                ctx.font = label.length > 5 ? '700 18px Arial' : '700 25px Arial';
                ctx.fillStyle = '#fffbec';
                ctx.fillText(label, width - 23, height - 31, 199);
                ctx.restore();
            }
        },
        true,
    );

    configureBillboardSequence(builder, screen);
    builder.w.streetPanel = screen;
    return screen;
};

export const buildBillboardDisplay = (
    builder,
    x,
    y,
    z,
    width,
    height,
    angle,
    programme = 0,
    screen = artwork(builder),
) => {
    const intensity = 1.034;

    builder.part(screen, 'programme', programme, () => {
        builder.panel(screen, builder.light(0xff_fa_f7, intensity), x, y, z, width, height, angle);
    });
};

// cantilevered two-sided street case with a service door and vented lower ledge
export const buildStreetBillboard = (builder, x, y, z, a, programme = 0, offset = -1.05) => {
    const {box, metal, matte, drum, level} = builder;

    builder.pose(x, y, z, a, () => {
        const grey = 0x32_35_3e;
        const iron = 0x21_23_29;
        const black = 0x12_13_14;
        box(matte, 0x57_53_4c, 0, 0.112, 0, 0.956, 0.438, 0.859);
        box(metal, black, 0, 2.104, 0, 0.782, 4.039, 0.486);
        box(metal, iron, 0, 3.985, 0, 0.937, 0.922, 0.616);
        box(matte, grey, offset, 5.721, 0, 4.463, 3.103, 0.484);
        box(matte, iron, offset, 7.263, 0, 4.507, 0.086, 0.557);
        box(metal, 0x60_5e_5a, offset, 4.168, 0, 4.511, 0.056, 0.524);

        for (const side of [-1, 1]) {
            const angle = side < 0 ? Math.PI : 0;
            box(matte, black, offset, 5.741, side * 0.243, 4.224, 2.79, 0.084);

            buildBillboardDisplay(
                builder,
                offset,
                5.741,
                0.291 * side,
                4.018,
                2.584,
                angle,
                programme + (side < 0 ? 2.571 : 0),
            );

            level(196);
            box(matte, 0x35_25_4c, 0, 3.861, side * 0.314, 0.85, 0.348, 0.016);

            for (let i = 0; i < 2; i++) {
                box(
                    metal,
                    0xd5_d4_ce,
                    side * (i ? 0.035 : 0),
                    3.939 - i * 0.122,
                    side * 0.331,
                    i ? 0.41 : 0.636,
                    0.042,
                    0.008,
                );
            }

            box(matte, grey, 0, 1.121, side * 0.246, 0.559, 1.386, 0.021);
            box(metal, black, side * 0.177, 1.253, side * 0.268, 0.049, 0.156, 0.051);

            for (let j = 0; j < 7; j++) {
                box(matte, iron, 0, 0.512 + 0.046 * j, side * 0.263, 0.441, 0.017, 0.024);
            }

            for (let i = 0; i < 28; i++) {
                box(
                    matte,
                    iron,
                    offset + (i - 13.5) * 0.136,
                    4.268,
                    side * 0.244,
                    0.107,
                    0.041,
                    0.016,
                );
            }

            for (let k = 0; k < 4; k++) {
                drum(
                    metal,
                    0x49_49_50,
                    (k - 1.5) * 0.264,
                    0.348,
                    side * 0.324,
                    0.035,
                    0.092,
                    0.032,
                    6,
                );
            }

            level();
        }
    });
};
