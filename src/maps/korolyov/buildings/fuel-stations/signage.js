// photographs from 15 June 2026. A null value means that the digits were not legible
const teboil = (grades, prices, canopy, extra) => ({
    kind: 0,
    grades,
    prices,
    canopy,
    pumpLogo: true,
    shop: 'МИНИМАРКЕТ',
    ...extra,
});

// canopy numbers start at the front and run around the left end to the rear
export const stationSigns = [
    {
        kind: 1,
        grades: ['95+', '95', '92', 'ДТ', 'ДТ'],
        prices: ['89.99', '85.99', '79.99', '95.99', '00.00'],
    },
    teboil(['92', '95', '95+', 'ДТ'], [null, null, null, null], [0, 1, 3], {
        display: true,
        numberPost: true,
        wifi: true,
    }),
    teboil(['92', '95+', 'ДТ'], [null, '77.19', '80.09'], [1, 2], {numberPost: true, wifi: true}),
    teboil(
        ['92', '95', '95+', '100+', 'ДТ'],
        ['67.99', '74.59', '77.19', '----', '80.09'],
        [0, 1],
        {numberPost: true, digital: true},
    ),
    teboil(['92', '95', '95+'], ['----', '----', '----'], [0, 3], {wifi: true, reverseBays: true}),
    teboil(['92', '95', '95+', 'ДТ'], ['67.99', '73.59', '76.19', '80.09'], [0, 1], {
        wifi: true,
        numberPost: true,
    }),
    {kind: 2, grades: ['95', '92', 'ДТ'], canopy: [0], pumpLogo: true},
    {
        kind: 3,
        grades: ['95', '95', '92', 'D'],
        prices: ['00.00', '00.00', '00.00', '00.00'],
        canopy: [0, 2],
        reverseBays: true,
        pumpLogo: true,
    },
    {
        kind: 4,
        grades: ['95', '92', 'ДТ'],
        prices: ['85.95', '79.95', '95.95'],
        canopy: [0, 1],
        reverseBays: true,
        pumpLogo: true,
    },
    {kind: 5, grades: [], numberDiamond: true},
    {
        kind: 6,
        grades: ['92', '95', '98', 'ДТ'],
        prices: [null, '84.90', null, '84.90'],
        numberDiamond: true,
    },
    {
        kind: 7,
        grades: ['95', '92', 'ДТ'],
        prices: ['----', '65.90', '77.90'],
        reverseBays: true,
        numberPost: true,
    },
];
