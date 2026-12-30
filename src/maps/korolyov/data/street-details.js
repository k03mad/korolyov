import details from '../../../../assets/maps/korolyov/details.txt';

let data;
export const getStreetDetails = () => (data ??= JSON.parse(details));

export const getOrAddStreetNameIndex = (list, label) => {
    const id = list.indexOf(label);
    return id === -1 ? list.push(label) - 1 : id;
};
