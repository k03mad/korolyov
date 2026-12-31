// the low store beside the east wing and the painted transformer house both face the service lane
export const addGrabinaServicePlots = add => {
    const rectangle = (origin, w, d, height) => {
        add({
            origin,
            loop: [
                [w, -d],
                [w, d],
                [-w, d],
                [-w, -d],
            ],
            kind: 7,
            height,
        });
    };

    rectangle([-2984.576, -1455.884, -0.021], 4.618, 3.407, 2.658);
    rectangle([-2955.187, -1461.731, -0.012], 7.044, 5.092, 5.252);
};
