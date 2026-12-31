export const addGrabinaDrives = (links, sides) => {
    // keep the paths at the ends of the towers outside cellar grilles and parking spaces
    sides[970] = [
        1,
        [-27_790, -13_819, -27_952, -13_819, -27_967, -13_806, -27_967, -13_732],
        1.427,
    ];

    sides[971] = [
        1,
        [
            ...sides[971][1].slice(0, 8),
            -28_211,
            -13_754,
            -28_150,
            -13_755,
            -28_037,
            -13_754,
            -28_026,
            -13_736,
            -28_027,
            -13_690,
        ],
        1.514,
    ];

    const south = links[743];
    const east = links[800];
    const west = links[808];

    // the two courtyards are open to cars below the third-floor galleries
    const to24 = [-27_769, -13_914];
    const to26 = [-28_012, -13_452];
    const gallery = [-27_994, -13_791];
    west[2] = 46;
    west[5] = [...to26, -28_009, -13_557, -27_995, -13_668, ...gallery];
    west[6] = [0, 3];

    east[5].splice(4, 0, ...to24);
    east[6] = [0, 2, 3];

    const to28 = [-26_917, -13_867];
    const to30 = [-27_183, -13_464];
    south[5].splice(40, 2, ...to26);
    south[5].splice(48, 0, ...to28);
    south[5].splice(46, 0, ...to30);
    south[6] = [0, 7, 11, 17, 20, 21, 23, 25, 26];

    links.push(
        [0, 0, 45, 1, 0, [...gallery, -27_995, -13_882, -27_972, -13_911, ...to24], [0, 3]],
        [
            0,
            0,
            43,
            1,
            0,
            [
                ...to30,
                -27_185,
                -13_720,
                -27_157,
                -13_764,
                -27_155,
                -13_868,
                -27_134,
                -13_891,
                ...to28,
            ],
            [0, 5],
        ],
    );
};
