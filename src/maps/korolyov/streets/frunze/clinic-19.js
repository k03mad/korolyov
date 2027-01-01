import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

const dark = 0x4c_34_30;
const cherry = 0x87_38_30;
const peach = 0xcc_97_77;
const white = 0xe7_e3_d9;
const brass = 0xb3_87_33;
const green = 0x2a_83_27;

const drawClinicBadge = c => {
    c.fillStyle = '#419530';
    c.beginPath();
    c.arc(128, 128, 127, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#f7f6ec';
    c.beginPath();
    c.ellipse(128, 128, 122, 89, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#253540';
    c.lineWidth = 4;
    c.lineJoin = 'round';
    c.lineCap = 'round';

    c.stroke(
        new Path2D(
            'M8 129H33L40 103L48 151L54 127L68 127L123 165Q139 173 136 159Q154 165 150 151Q166 154 162 140Q177 144 170 130L130 99L102 113Q80 117 88 104L125 80L177 96L197 126L204 125L212 104L220 148L226 127L249 127M57 124L64 88L112 87M137 159L112 141M151 151L125 132M163 140L136 121',
        ),
    );
};

const buildVetEntrance = builder => {
    const {box, metal, panel, letters} = builder;
    const yellow = 0xf0_bd_19;

    buildShopBay(builder, 0, 0.137, 1.349, 0.314, 2.284, {
        door: 0,
        leaves: 2,
        n: 2,
        id: 2,
        frame: dark,
        sill: 0.077,
        transom: 2.186,
    });

    buildStoop(builder, 0, 0.133, 2.716, 0.308, 2, 0.157, 1.553);
    ramp(builder, -1.349, 0.91, 0.307, 3.349, -1, cherry);

    for (const s of [-1, 1]) {
        box(metal, cherry, 1.266 * s, 1.53, 1.634, 0.064, 2.52, 0.073);
    }

    box(metal, yellow, 0, 3.178, 0.984, 3.711, 0.92, 1.802);
    box(metal, 0x52_47_40, 0, 2.717, 0.993, 3.717, 0.061, 1.791);
    const badge = builder.graphic('corvette-entrance', 256, 256, drawClinicBadge, true);
    panel(badge, white, -1.387, 3.177, 1.959, 1.139, 1.103);

    buildChannelLetters(
        builder,
        'ВЕТЕРИНАРНАЯ',
        0.497,
        3.347,
        1.888,
        2.186,
        0.218,
        green,
        dark,
        0.061,
    );

    buildChannelLetters(builder, 'КЛИНИКА', 0.064, 3.011, 1.888, 1.321, 0.219, green, dark, 0.064);
    panel(letters('CVC'), green, -1.877, 3.187, 0.91, 1.136, 0.334, Math.PI / 2);
};

const buildOfficeEntrance = builder => {
    const {box, metal} = builder;
    buildStoop(builder, 0, 0.139, 3.477, 0.567, 4, 0.146, 1.336, true);
    box(metal, dark, 0.412, 1.687, 0.193, 1.412, 2.28, 0.157);

    buildShopBay(builder, 0.179, 0.287, 0.682, 1.807, 0.583, {
        id: 6,
        n: 2,
        frame: dark,
        sill: 0.042,
        transom: 0,
    });

    box(metal, 0x46_37_36, 0, 3.518, 1.039, 3.892, 0.584, 1.934);

    for (const s of [-1, 1]) {
        box(metal, white, s * 1.251, 1.896, 1.402, 0.074, 2.701, 0.093);
    }
};

export const buildFrunze19Corvette = (builder, building) => {
    const {box, metal} = builder;

    buildArcadeShell(builder, corners(building, builder.f), 6.886, white, (k, w) => {
        buildElevation(builder, {
            w,
            z: 0.042,
            h: 3.568,
            base: -0.293,
            width: k === 1 ? 1.31 : 0,
            n: 6,
            height: 1.482,
            color: k === 0 ? 0xce_be_9d : peach,
            tile: k === 0 ? wallFinish.silicate : wallFinish.render,
        });

        buildElevation(builder, {
            w,
            z: 0.04,
            h: 3.574,
            base: 3.275,
            width: k === 0 || k === 3 ? 0 : 1.371,
            n: Math.round(w / 3.068),
            height: 1.559,
            color: 0xd3_c9_af,
            tile: wallFinish.silicate,
        });

        box(metal, 0x8e_8c_80, 0, 6.856, 0.075, w + 0.309, 0.127, 0.247);
        box(metal, 0x96_51_46, 0, 0.064, 0.053, w + 0.085, 0.381, 0.073);

        if (k === 3) {
            for (const x of [-9.321, -6.192, 0.735, 3.712]) {
                buildShopBay(builder, x, 0.073, 1.62, 0.989, 1.552, {
                    n: 3,
                    id: 2,
                    frame: white,
                    sill: 0.026,
                    transom: 1.317,
                });
            }

            for (const x of [-9.322, -6.174, -2.681, 0.742, 3.729, 5.691]) {
                buildShopBay(builder, x, 0.076, x > 5 ? 0.669 : 1.73, 4.259, 1.638, {
                    n: x > 5 ? 1 : 3,
                    id: 6,
                    frame: white,
                    sill: 0.014,
                    transom: 0,
                });
            }

            box(metal, brass, 0, 3.182, 0.126, w + 0.121, 0.063, 0.078);
            builder.pose(-2.691, 0, 0, 0, () => buildVetEntrance(builder));
            builder.pose(8.684, 0, 0, 0, () => buildOfficeEntrance(builder));
            buildAirConditioner(builder, 2.117, 2.441, 0.165);

            builder.pose(
                -9.45,
                2.902,
                0.074,
                0,
                () => addAddressPlate(builder, 'ФРУНЗЕ', '19', 0, 0, 0.126),
                0.735,
            );
        } else if (k === 0) {
            buildAirConditioner(builder, 3.453, 2.353, 0.103);
            box(metal, brass, 0.571, 1.524, 0.113, 0.067, 3.51, 0.063);
            const length = w * 0.5 - 0.571;
            box(metal, brass, 0.571 + length / 2, 3.181, 0.119, length, 0.063, 0.064);
        }
    });
};
