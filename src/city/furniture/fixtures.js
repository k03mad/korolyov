// keep the anchor and material on the immutable city, its motion in the current drive
export const fixture = (body, kind, base, board) => {
    body.fixture = kind;
    body.base = base;

    if (board) {
        body.board = board;
    }

    return body;
};

// the rigid body and its lens travel together, even across streamed sectors
export const buildLightPost = (
    body,
    base,
    {side = 1, curved, concrete, twin, classic, heads, lean, angle = 0, reach, bulb = 0} = {},
) => {
    body.mount = {side, curved, concrete, twin, classic, heads, lean, angle, reach, bulb};

    if (heads > 1 && body.height > 16) {
        body.breakSpeed = 6.3;
    } else if (concrete) {
        body.breakSpeed = 4.28;
    } else {
        body.breakSpeed = classic ? 2.45 : 3.26;
    }

    return fixture(body, 'lamp', base);
};
