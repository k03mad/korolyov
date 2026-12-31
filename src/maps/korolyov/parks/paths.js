// keep the survey indices stable when an existing alley gains branches
export const setSquarePaths = (sides, origin, paths) => {
    const c = Math.cos(origin.a ?? 0);
    const s = Math.sin(origin.a ?? 0);

    const point = ([x, z]) => [
        Math.round((origin.x + c * x - s * z) * 10),
        Math.round((origin.z + s * x + c * z) * 10),
    ];

    for (const [id, width, points, type = 1] of paths) {
        const path = [type, points.flatMap(v => point(v)), width * 0.5];

        if (id === null) {
            sides.push(path);
        } else {
            sides[id] = path;
        }
    }
};
