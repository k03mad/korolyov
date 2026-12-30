// очертания фигур задаются в плитках, каждый ряд смещён вдоль общего шва
export const buildSmaltMosaic = (builder, name, cols, rows, paint, grain = 1) => {
    const pitch = 6;

    return builder.graphic(`smalt-${name}`, cols * pitch, rows * pitch, (c, w, h) => {
        c.save();
        c.scale(pitch, pitch);
        paint(c, cols, rows);
        c.restore();
        const img = c.getImageData(0, 0, w, h);
        const a = img.data;
        let seed = 147_651 + cols * 1013;

        const jitter = () => {
            seed = (Math.imul(seed, 1_664_525) + 1_013_904_223) >>> 0;
            return seed / 4_294_967_296;
        };

        for (let row = 0; row < rows; row++) {
            const y = row * pitch;
            const shift = Math.floor(jitter() * 3);

            for (let x = -shift; x < w; x += pitch) {
                const src = ((y + 3) * w + Math.min(w - 1, x + 3)) * 4;
                const score = (jitter() - 0.56) * grain;
                const bright = 1 + score * 0.241;
                const flake = score < -0.541 && jitter() > 0.847;
                const r = a[src] * bright;
                const g = a[src + 1] * bright;
                const b = a[src + 2] * bright;
                const breakAt = jitter() < 0.33 ? 1.5 : 0;

                for (let i = 0; i < pitch; i++) {
                    let k = ((y + i) * w + x) * 4;

                    for (let j = 0; j < pitch; j++, k += 4) {
                        if (x + j < 0 || x + j >= w) {
                            continue;
                        }

                        const line = !i || !j || j + i < breakAt;

                        let f;

                        if (flake) {
                            f = 0.316;
                        } else if (line) {
                            f = 0.515;
                        } else if (i === 1) {
                            f = 1.131;
                        } else {
                            f = j === 1 ? 1.085 : 1;
                        }

                        let grout;

                        if (flake) {
                            grout = 76;
                        } else {
                            grout = line ? 37 : 0;
                        }

                        a[k] = r * f + grout;
                        a[k + 1] = g * f + grout;
                        a[k + 2] = b * f + grout * 0.96;
                    }
                }
            }
        }

        c.putImageData(img, 0, 0);
    });
};
