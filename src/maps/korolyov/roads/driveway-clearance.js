// longitudinal marks on a dead-end drive refer to the centre of the vehicle
// leave room between the last usable mark and the gate or building wall
export const adjustDrivewayEnds = links => {
    for (const [id, x, z] of [
        [313, -41_993, -17_029],
        [451, -26_415, -4906],
        [727, -25_500, -6103],
        [836, -20_852, 3867],
        [2111, 2272, -4152],
        [2277, -7366, -18_586],
        [2278, -7807, -18_550],
    ]) {
        links[id][5].splice(0, 2, x, z);
    }

    for (const [id, x, z] of [
        [256, -42_548, -607],
        [522, -28_218, 1407],
        [896, -17_185, -3593],
        [1353, -34_152, -32_113],
        [1875, -5124, 681],
        [1881, -4428, 746],
        [1980, 3212, 7038],
        [2084, 146, -4307],
        [2102, 3640, 1824],
        [2487, 10_832, -8248],
    ]) {
        links[id][5].splice(-2, 2, x, z);
    }

    // follow the curved end of the service drive behind the dental clinic
    links[541][5].splice(4, 6, -34_574, -6635, -34_845, -6669, -34_885, -6365);
    // a narrow return past the projecting wings of Oktyabrskaya 9
    links[542][5].splice(2, 8, -34_490, -5804, -34_441, -6214, -33_897, -6148, -33_868, -6362);
    // the garage drive stops short of the portal between Mayakovskogo 4 and Leninskaya 11
    links[1268][5].splice(0, 4, -13_425, -16_401, -13_442, -16_401);
    links[841][5].splice(-4, 4, -19_958, 3272);
    links[841][6][1] = 1;

    // thread the drive around the inside corner of 7/12 on Karla Marksa
    links[686][5].splice(6, 2, -29_482, -9651);
    links[1898][5].splice(6, 2, -3539, -3518);
    // both street axes meet north of the chamfered corner on Chekhova
    links[2032][5][1] = 1600;
    links[2081][5][7] = 1600;
    // the shoulders at the garage row on Zheleznodorozhnaya and at Plekhanova 12
    const garages = links[2246];
    garages[5].splice(14, 0, 447, -13_473, 249, -13_520, 166, -13_534, -44, -13_562);
    // западнее площадок для въезда ось дороги огибает машины у ворот
    garages[5].splice(24, 2, -1090, -13_740, -1328, -13_780);
    garages[6].splice(3, 2, 11, 15);
    // curve around the post office loading dock behind Prospekt Korolyova 11
    links[1223][5].splice(6, 4, -8256, -9600, -8017, -9490);
    // между цветочным павильоном и холодильной установкой у «Виртуса»
    links[1972][5].splice(-2, 2, 44, 6112);
    links[1973][5].splice(0, 4, 44, 6112, 301, 6130);
    // clear both chamfered corners and the straight side of Kosmonavtov 43B
    links[1945][5].splice(8, 2, -93, 7582, -79, 7359);
    links[1945][6][2]++;
    // keep the customer bays and the bus stop clear on the Jupiter service loop
    links[1797][5].splice(2, 6, -393, 4795, -443, 5301, -464, 5580);
    // the lane bends around number 21, without cutting the corner of the ground floor
    links[2091][5].splice(14, 4, 898, -3261, 930, -3316, 1034, -3320);
    links[2091][6][4]++;
    // a gentle alignment through the two changes of angle on ulitsa Korolyova
    links[2513][5].splice(90, 4, 17_260, -11_094, 17_328, -11_063);
    // the S-bend at the end of Sakko i Vantsetti
    links[1210][2] = 75;

    // a side road separates before the first short link to the abutting drive
    const exit = (r, i, s, x, z) => {
        links[r][5].splice(i * 2, 2, x, z);
        links[s][5].splice(0, 2, x, z);
    };

    // clear the two projecting bays of Karla Marksa 25 without breaking either junction
    exit(474, 4, 674, -29_868, -5716);
    exit(474, 5, 675, -29_711, -6920);
    // keep the right edge of Oktyabrskaya clear of the end wall of Karla Marksa 18
    exit(640, 2, 641, -30_291, -5917);
    links[641][5].splice(2, 4, -30_343, -5925, -30_603, -5963);
    links[652][5].splice(-2, 2, ...links[641][5].slice(4, 6));
    exit(275, 1, 278, -44_657, -5980);
    links[275][5].splice(4, 2, -44_618, -6066);
    links[278][5].splice(2, 2, -44_602, -5963);
    exit(1313, 3, 1315, -34_640, -25_427);
    links[1313][5].splice(4, 2, -34_742, -25_240);
    exit(17, 1, 10, -60_817, 6570);
    links[17][5].splice(4, 2, -60_675, 6495);
    // clear the projecting south-west corner of 18Б on Sakko and Vantsetti
    links[1148][5].splice(2, 4, -12_988, -10_822, -13_042, -10_869);
    // the survey has two nearly coincident points on the same straight near Narodnaya
    links[3009][5].splice(4, 2);

    for (let i = 2; i < links[3009][6].length; i++) {
        links[3009][6][i]--;
    }

    const turn = links[3013];

    turn[5].splice(
        14,
        2,
        45_418,
        -43_196,
        45_559,
        -43_248,
        45_621,
        -43_258,
        45_720,
        -43_272,
        45_747,
        -43_289,
    );

    turn[6].splice(6, 3, 12, 16, 17);
};
