// distances along the centreline are measured between couplers, in metres
const groups = {
    ivolga: {series: 'ЭГЭ2Тв', cab: 23.8, trailer: 22.8, width: 3.48, roof: 4.182, door: 1.4},
    ed: {series: 'ЭД4М', cab: 22.095, trailer: 22.06, width: 3.522, roof: 4.137, door: 1.25},
    late: {series: 'ЭД4М', cab: 22.095, trailer: 22.06, width: 3.522, roof: 4.167, door: 1.25},
    ep: {series: 'ЭП2ДМ', cab: 22.8, trailer: 22.06, width: 3.48, roof: 4.139, door: 1.25},
};

export const trainTypes = Object.entries(groups).map(([type, model]) => ({...model, type}));
const series = Object.fromEntries(trainTypes.map(model => [model.type, model]));
export const BOGIE_OFFSET = 7.5;
const consist = 11;

export const MAX_TRAIN_HALF_LENGTH = Math.max(
    ...trainTypes.map(t => t.cab + (consist - 2) * 0.5 * t.trailer),
);

// some trains continue beyond the map, the destination is also used on the concourse board
const services = [
    [
        ['ivolga', '074'],
        ['ivolga', '087'],
        ['ed', '0390', 'ЩЁЛКОВО'],
        ['ep', '0306', 'ФРЯЗЕВО'],
        ['late', '0459', 'БОЛШЕВО'],
        ['ep', '0308'],
    ],
    [
        ['ed', '0273'],
        ['ep', '0308'],
        ['ivolga', '083'],
        ['ed', '0286'],
        ['ep', '0306'],
        ['ivolga', '076'],
    ],
    [
        ['ivolga', '054'],
        ['ed', '0271'],
        ['ivolga', '083'],
        ['ep', '0308'],
        ['ed', '0243'],
        ['ivolga', '071'],
    ],
    [['ivolga', '084']],
    [['ed', '0259']],
];

const termini = ['МОНИНО', 'МОСКВА', 'ФРЯЗИНО', 'МОСКВА', 'ПУШКИНО'];

export const createTrainFormation = (route, departure) => {
    const pool = services[route];
    const [type, serial, label = termini[route]] = pool[departure % pool.length];
    const model = series[type];
    const half = model.cab + (consist - 2) * model.trailer * 0.5;
    const coaches = [];

    for (let i = 0; i < consist; i++) {
        const rear = i === consist - 1;
        const cab = i === 0 || rear;
        const length = cab ? model.cab : model.trailer;

        const shift = cab
            ? (half - model.cab * 0.5) * (rear ? -1 : 1)
            : ((consist - 1) * 0.5 - i) * length;

        const motor = !cab && i % 2 === 1;
        const collector = type === 'ivolga' ? i === 2 || i === 8 : motor;
        coaches.push({cab, rear, motor, collector, length, shift, axle: motor ? 1.3 : 1.2});
    }

    return {model, serial, label, coaches, length: consist, half};
};
