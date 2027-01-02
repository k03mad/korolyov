import {createCanvasTexture, standard} from '../../engine/geometry/primitives.js';

// paired directions use the same livery and a different destination
const lines = [
    ['4к', 'РКК «ЭНЕРГИЯ»', 'Ст. Подлипки'],
    ['4к', 'УЛ. СТАЛИНГРАДСКОЙ БИТВЫ', 'Пр-т Королёва'],
    ['13к', 'СТ. ПОДЛИПКИ', 'Пр-т Королёва'],
    ['13к', 'СТ. БОЛШЕВО', 'Через Юбилейный'],
    ['8к', 'СТ. ПОДЛИПКИ', 'Калининградская'],
    ['8к', 'ПЛ. ВАЛЕНТИНОВКА', 'Коммунальная'],
    ['9', 'УЛ. АКАДЕМИКА ЛЕГОСТАЕВА', 'Пр-т Космонавтов'],
    ['9', 'НПО ИТ', 'Ул. Циолковского'],
    ['15', 'ГИПЕРМАРКЕТ «ГЛОБУС»', 'Болшево'],
    ['15', 'СТ. ПОДЛИПКИ', 'Северная'],
    ['16', 'ТАРАСОВСКАЯ УЛ.', 'Болшевское шоссе'],
    ['16', 'СТ. ПОДЛИПКИ', 'Текстильщик'],
    ['17к', 'УЛ. ЛЕРМОНТОВА', 'Пионерская'],
    ['17к', 'СТ. ПОДЛИПКИ', 'Октябрьская'],
    ['31', 'ЛЕСНЫЕ ПОЛЯНЫ', 'Ст. Болшево'],
    ['31', 'СТ. ПОДЛИПКИ', 'Ст. Болшево'],
    ['3к', 'СТ. ПОДЛИПКИ', 'Ул. Исаева'],
    ['3к', 'ПРОМБАНК', 'Ул. Горького'],
    ['5', 'УЛ. МИЧУРИНА', 'Калининградская'],
    ['5', 'СТ. ПОДЛИПКИ', 'Пионерская'],
    ['7к', 'УЛ. МИЧУРИНА', 'Дзержинского'],
    ['7к', 'СТ. БОЛШЕВО', 'Больница'],
    ['12', 'СТ. БОЛШЕВО', 'Тарасовская'],
    ['12', 'СТ. ПОДЛИПКИ', 'Садовая'],
    ['19', 'УЛ. ГЕРОЕВ КУРСАНТОВ', 'Юбилейный'],
    ['19', 'СТ. ПОДЛИПКИ', 'Поликлиника'],
    ['10', 'СТ. БОЛШЕВО', 'Тихонравова'],
    ['10', 'СТ. ПОДЛИПКИ', 'Юбилейный'],
    ['6', 'ОБОЛДИНО', 'Орджоникидзе'],
    ['6', 'СТ. БОЛШЕВО', 'Дзержинского'],
    ['451', 'МЕТРО ВДНХ', 'Ярославское шоссе'],
    ['451', 'СТ. ПУШКИНО', 'Ярославское шоссе'],
];

const width = 1024;
const height = 2048;
const rowHeight = Math.floor(1536 / lines.length);

const draw = ctx => {
    const pale = '#f5f4ec';
    const navy = '#202736';
    const red = '#cb2516';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.save();
    ctx.scale(1, rowHeight / 96);

    for (const [j, [num, title, via]] of lines.entries()) {
        const top = j * 96;
        const ink = j < 4 || j === 12 || j === 13 ? red : navy;
        ctx.fillStyle = pale;
        ctx.fillRect(0, top, 1024, 96);
        ctx.fillStyle = ink;
        ctx.font = '900 96px Arial';
        ctx.fillText(num, 90, top + 54, 151);
        ctx.fillStyle = navy;
        ctx.font = 'bold 54px Arial';
        ctx.fillText(title, 475, top + 32, 577);
        ctx.font = 'bold 31px Arial';
        ctx.fillText(via, 474, top + 75, 550);
        ctx.fillStyle = '#ffcb31';
        ctx.fillRect(781, top, 243, 96);
        ctx.fillStyle = navy;
        ctx.font = 'bold 22px Arial';
        ctx.fillText('ОПЛАТА', 899, top + 22, 219);
        ctx.font = 'bold 41px Arial';
        ctx.fillText('СТРЕЛКА', 902, top + 62, 221);
    }

    ctx.restore();
    ctx.fillStyle = '#ecece9';
    ctx.fillRect(0, 1536, 1024, 512);

    for (const [j, label] of ['АВТОТРЭВЭЛ', 'МОСТРАНСАВТО'].entries()) {
        const y = 1540 + j * 101;
        ctx.fillStyle = j ? navy : '#eb7b25';
        ctx.font = 'bold 76px Arial';

        if (j) {
            ctx.fillText(label, 418, y + 47, 758);
        } else {
            ctx.fillText('АВТО', 252, y + 51, 266);
        }

        if (j) {
            ctx.font = 'bold 17px Arial';
            ctx.fillText('Т Р А Н С П О Р Т    П О Д М О С К О В Ь Я', 429, y + 86, 724);
        } else {
            ctx.fillStyle = '#50575c';
            ctx.fillText('ТРЭВЭЛ', 531, y + 51, 338);
        }
    }

    for (const [j, n] of ['Р 524 СО', 'Т 398 ТС', 'В 117 ОН', 'У 694 МР'].entries()) {
        const y = 1748 + Math.floor(j / 2) * 148;
        const x = (j % 2) * 512;
        ctx.fillStyle = '#151923';
        ctx.lineWidth = 7;
        ctx.strokeStyle = '#151923';
        ctx.strokeRect(x + 14, y + 13, 484, 121);
        ctx.font = 'bold 87px Arial';
        ctx.fillText(n, x + 199, y + 78, 353);
        ctx.font = 'bold 65px Arial';
        ctx.fillText(j === 1 ? '790' : '750', 442 + x, y + 53, 97);
        ctx.font = 'bold 30px Arial';
        ctx.fillText('RUS', 442 + x, y + 106, 101);
        ctx.fillRect(x + 386, y + 11, 5, 121);
    }

    for (const [s, j] of [
        ['i', 0],
        ['', 1],
    ]) {
        const y = 1546 + 98 * j;
        ctx.fillStyle = '#0b599c';
        ctx.beginPath();
        ctx.arc(927, y + 43, 41, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 65px Arial';
        ctx.fillStyle = pale;

        if (j) {
            ctx.strokeStyle = pale;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(920, y + 53, 17, 0.312, 4.383);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(916, y + 20, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(917, y + 30);
            ctx.lineTo(923, y + 48);
            ctx.lineTo(941, y + 48);
            ctx.lineTo(947, y + 61);
            ctx.lineTo(953, y + 59);
            ctx.stroke();
            ctx.fillRect(921, y + 34, 16, 5);
        } else {
            ctx.fillText(s, 926, y + 45, 70);
        }
    }
};

export const createShuttlePaint = () => {
    const map = createCanvasTexture(width, height, draw);

    const paint = standard(0xff_ff_ff, 0.088, 0.481, {
        map,
        vertexColors: true,
        emissiveMap: map,
        emissive: 0xff_ff_ff,
        emissiveIntensity: 0.068,
    });

    paint.onBeforeCompile = s => {
        s.vertexShader = `attribute vec4 service;\n${s.vertexShader
            .replace(
                '#include <begin_vertex>',
                `
        #include <begin_vertex>
        if(service.z<0. && uv.y>.149 && (uv.y>.951 || uv.x<.822))transformed=vec3(0.);
        `,
            )
            .replace(
                '#include <uv_vertex>',
                `
      #include <uv_vertex>
      if(uv.y>.951)vMapUv.y=1.-((1.-uv.y)*${rowHeight / 96}+service.z*(${rowHeight}./2048.));
      else if(uv.y<.149){
        vMapUv.x+=mod(service.w,2.)*.5;
        vMapUv.y-=floor(service.w*.5)*(148./2048.);
      }else if(uv.x<.822&&(service.z>3.5&&service.z<11.5||service.z>13.5)){
        vMapUv.y-=101./2048.;
      }
      vEmissiveMapUv=vMapUv;
    `,
            )}`;
    };

    return paint;
};

export const createShuttleSignBuilder =
    (builder, paint) =>
    (key, x, y, z, w, h, a = 0, tilt = 0) => {
        const [u, v, l, k] = {
            plate: [8, 1752, 496, 137],
            carrier: [8, 1543, 810, 93],
            route: [2, 2, 1018, 92],
            number: [3, 2, 174, 92],
            access: [881, 1644, 91, 90],
            info: [881, 1544, 91, 90],
        }[key];

        const row = (dy, uv) =>
            [-1, 1].map(s => [
                s * w * 0.5,
                dy * h,
                0,
                (u + (s + 1) * l * 0.5) / width,
                1 - uv / height,
            ]);

        builder.pose(
            x,
            y,
            z,
            a,
            () => builder.skin(paint, 0xff_ff_ff, [row(-0.5, v + k), row(0.5, v)]),
            1,
            tilt,
        );
    };
