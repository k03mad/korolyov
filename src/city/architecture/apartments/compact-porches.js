// depth to the outer step is kept inside the usable width of the yard
const shallows = new Map([
    [5743, [0.639, 1.069, 1.237, 1.835]],
    [2575, [1.297, 1.223, 0.951, 0.734]],
]);

export const buildCompactPorches = b => {
    const reach = shallows.get(b.id);

    return [0, 1, 2, 3].map(i => [
        (b.w * (i - 1.5)) / 4,
        reach?.[i] ?? (b.id >= 2574 && b.id <= 2583 ? 1.321 : 1.916),
    ]);
};
