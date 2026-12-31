export const canalCheckpoint = {x: -577.93, z: 1534.95, a: -1.3525};

export const prepareCanalEntrance = (cityData, {estate, block, tileArea, glow}) => {
    const {f, railing, tree} = estate(canalCheckpoint);
    tileArea(f, -4.876, -2.433, -2.937, 1.223, 2);
    tileArea(f, 3.073, -1.979, 6.634, 2.1, 2);
    block(f, -3.447, -0.21, 0.447, 0.487, 1.147, 'rail');
    block(f, 3.388, -0.215, 0.147, 0.147, 1.128, 'rail');
    glow(f, 3.833, -1.331, 2.875, 0xff_df_ae);
    railing(-4.029, -0.102, -11.43, -0.148, 0x68_75_68, 2.226, 9);
    railing(6.414, -1.54, 16.911, -1.64, 0x68_75_68, 2.226, 9);

    for (const s of [-1, 1]) {
        for (let i = 0; i < 14; i++) {
            const x = s * (6.73 + (i % 4) * 1.83);
            const z = 4.779 + 6.05 * i;

            if (s > 0 || z < 14.1 || (z > 41.8 && z < 48.63)) {
                tree(x, z, 10.81 + 1.94 * Math.sin(i), i % 3 ? 4 : 6);
            }
        }
    }

    // the two red brick structures flank the open strip above the conduits
    for (const [id, len] of [
        [774, 18.3],
        [775, 17.89],
    ]) {
        const lawn = estate(id);
        const w = len * 0.5;
        lawn.railing(-w, -10.07, w, -10.07, 0x4c_65_54, 1.924, 7);
        lawn.railing(-w, 10.07, w, 10.07, 0x4c_65_54, 1.924, 7);

        for (let j = 0; j < 4; j++) {
            lawn.tree(6.758 - j * 4.354, 11.603 + 0.515 * Math.sin(j), 1.93, 8);
        }
    }

    const verge = estate({x: -608.46, z: 1546.63, a: 0});

    for (let i = 0; i < 9; i++) {
        verge.tree(-5.31 + Math.sin(i) * 1.3, -1.37 + i * 7.655, 10.867 + (i % 3), 0);
        verge.tree(5.541 + i * 1.63, -3.073, 1.26 + (i % 2) * 0.717, 8);
    }
};
