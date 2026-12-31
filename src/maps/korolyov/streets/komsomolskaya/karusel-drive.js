// the public driveway ends at the path to the railway, the loop south of the gate belongs to the playground
export const prepareKaruselDrive = links => {
    const drive = links[811];
    drive[5].splice(12, drive[5].length - 12, -27_354, -18_824);
    drive[6] = [0, 6];
};
