export const addCottagePlots = (add, cottages) => {
    for (const [x, z, a, w, d, levels] of cottages) {
        const u = w * 0.5;
        const v = d * 0.5;

        add({
            origin: [x, z, a],
            loop: [
                [-u, -v],
                [u, -v],
                [u, v],
                [-u, v],
            ],
            kind: 2,
            levels,
            height: levels * 2.844 + 0.616,
            isCustom: false,
        });
    }
};
