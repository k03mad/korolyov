import {createSiteFrame} from '../../../landmarks/site-frames.js';
import {buildOutdoorFitnessArea} from '../../playgrounds/outdoor-fitness.js';
import {buildPlaygroundSwings, buildClimbingFrame} from '../../playgrounds/playground-equipment.js';
import {
    createCentralParkFrame,
    centralParkReadingAreaPosition,
    centralParkBalloonPosition,
    centralParkPlayFortPosition,
    centralParkOrbitPosition,
    centralParkDrivingTrackPosition,
    centralParkFitnessPosition,
    centralParkStallPositions,
    centralParkSwingPositions,
    centralParkClimbingFrames,
    centralParkLanterns,
} from '../layout.js';

import {buildCentralParkBalloon} from './balloon.js';
import {buildCentralParkDrivingTrack} from './driving-track.js';
import {buildCentralParkPlayFort, buildCentralParkOrbitPlayground} from './play-structures.js';
import {buildCentralParkReadingArea} from './reading-area.js';

export const buildCentralParkEastFixtures = (site, {gardenLamp, waste, gardenCart}) => {
    const place = (point, fn, radius = 333, reach = 11) =>
        site(createCentralParkFrame(createSiteFrame, ...point), fn, radius, reach);

    place(centralParkBalloonPosition, buildCentralParkBalloon, 443, 11);
    place(centralParkDrivingTrackPosition, buildCentralParkDrivingTrack, 366, 29);
    place(centralParkFitnessPosition, buildOutdoorFitnessArea, 313, 22);
    place(centralParkReadingAreaPosition, buildCentralParkReadingArea, 289, 31);
    place(centralParkPlayFortPosition, buildCentralParkPlayFort, 428, 14);
    place(centralParkOrbitPosition, buildCentralParkOrbitPlayground, 354);

    for (const q of centralParkSwingPositions) {
        place(q, buildPlaygroundSwings, 208, 5);
    }

    for (const [x, z, a, k] of centralParkClimbingFrames) {
        place([x, z, a], p => buildClimbingFrame(p, k), 266, 6);
    }

    for (const [i, q] of centralParkStallPositions.entries()) {
        place(q, p => gardenCart(p, {refreshments: true, busy: i === 1}), 319, 5);
    }

    for (let i = 0; i < 3; i++) {
        const cx = 81.43 + i * 117.6;

        place(
            [cx, -99.16],
            p => {
                for (const [j, [x, z, a]] of centralParkLanterns.entries()) {
                    if (Math.round((x - 81.43) / 117.6) !== i) {
                        continue;
                    }

                    const u = x - cx,
                        v = z + 99.16;

                    gardenLamp(p, u, v, a);

                    if (j % 3 === 0) {
                        waste(p, u + 1.231 * Math.cos(a), v + 1.231 * Math.sin(a), 1);
                    }
                }
            },
            353,
            113,
        );
    }
};
