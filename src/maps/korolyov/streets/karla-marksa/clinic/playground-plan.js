import {addFenceColliders} from '../../../buildings/courtyard-layout.js';
import {stationYard} from '../station-yard-plan.js';

export const playCentre = [204.179, -52.813];
export const playSurface = [-3.794, -12.669, 3.825, 13.114];

export const playEdges = draw => {
    const [x, z, u, v] = playSurface;
    draw(x, z, u, z);
    draw(x, z, x, 1.019);
    draw(x, 2.822, x, v);
    draw(u, z, u, -3.672);
    draw(u, -1.709, u, v);
    draw(x, v, u, v);
};

export const prepareClinicPlayground = (cityData, {estate, frame, path, apron, block, glow}) => {
    const yard = frame(...stationYard);
    const {f, bench} = estate(frame(...yard.at(...playCentre), yard.a));
    apron(f, ...playSurface, -0.024, cityData.plantingCover);

    playEdges((x, z, u, v) =>
        addFenceColliders(
            f,
            block,
            [
                [x, z],
                [u, v],
            ],
            0.65,
        ),
    );

    block(f, 0.079, 6.677, 4.987, 4.41, 3.339, 'rail');
    block(f, 0.078, 9.12, 1.32, 1.163, 2.167, 'rail');
    block(f, 0, -7.647, 3.832, 1.968, 2.627, 'rail');

    path(f, -6.985, 1.926, -0.064, 1.926, 1.287, 1);
    path(f, 0.021, 1.926, 0.021, -2.678, 1.176, 1);
    path(f, 0.02, -2.699, 8.225, -2.699, 1.261, 1);

    for (const s of [-1, 1]) {
        bench(s * 3.012, -7.513, s * Math.PI * 0.5);
        bench(s * 3.012, 10.714, s * Math.PI * 0.5);
    }

    block(f, -3.184, -11.927, 0.138, 0.136, 4.86, 'rail');
    glow(f, -2.641, -11.937, 4.692);
};
