// distances from the centre of the vehicle to each wheel mount in metres
export const getHalfWheelbase = model => (model === 1 ? 1.355 : 1.328);

export const getHalfTrack = (h3, front) => {
    if (!h3) {
        return 0.794;
    }

    return front ? 0.7915 : 0.7965;
};
