// keep the indoor scenes and door positions stable when the sign catalogue changes
const interiorRooms = [
    16, 3, 18, 19, 17, 22, 17, 3, 19, 16, 4, 4, 4, 11, 11, 20, 0, 23, 21, 20, 0, 0, 4, 21, 2, 2, 25,
    12, 25, 12, 8, 8, 8, 9, 9, 14, 14, 10, 10, 30, 30, 30, 27, 15, 15, 15, 31, 31, 5, 5, 5, 27, 27,
    28, 28, 28, 26, 26, 26, 29, 29, 24, 24, 6, 6, 13, 13, 13, 6, 1, 17, 16, 9, 21, 0, 29, 10, 12, 2,
    24, 6, 28, 28, 23, 20, 4, 22, 3, 7,
];

const service = new Set([2, 6, 17, 24, 25, 29]);

export const getWindowInterior = (row, index) =>
    interiorRooms[(row * 31 + index * 19) % interiorRooms.length];

// use the same coordinates for the door, the room and the walk from the kerb
export const getShopUnitPlan = (room, w, n) => {
    const simple = service.has(room),
        sx = n % 2 ? -1 : 1;

    let gap;

    if (n % 3 === 0) {
        gap = 0.563;
    } else {
        gap = n % 5 === 3 ? 0.771 : 0.348;
    }

    const pair = w > 12.348;
    const present = pair ? w * 0.596 : w;
    const width = Math.min(present - gap, 8.454 + (n % 4) * 0.658);
    const wall = present - width;
    const cx = sx * ((w - present) * 0.5 + (n % 4 === 0 ? 0.271 : 0) * wall);
    const double = width > 5.33 && (simple || n % 3 === 1);
    const size = double ? 1.914 : 1.113;
    const offset = width > 4.18 && n % 4 !== 1 ? sx * (width - size) * 0.423 : 0;
    return {simple, sx, width, cx, size, double, offset, present, door: cx + offset};
};
