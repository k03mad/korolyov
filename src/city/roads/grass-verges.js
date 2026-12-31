// distances follow the road axis, with negative offsets on the left
export const hasGrassVerge = (road, side, start, end = start) => {
    const span = side < 0 ? road.greenLeft : road.greenRight;
    return Boolean(span && end >= span[0] && start <= span[1]);
};
