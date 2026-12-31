import {rect} from '../../../../core/planar.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

export const prepareChelyuskinskayaStation = cityData => {
    const {add, trains} = cityData;
    const [west, , east] = trains.platforms.filter(p => p.id === 7);
    const buildings = [];

    const building = (p, d, offset, w, l, turn, kind) => {
        const q = p.offset(d, offset);
        const f = createSiteFrame(q.x, q.z, q.a - Math.PI * 0.5 + turn);
        add(rect(f.x, f.z, w, l, f.a), kind === 'hall' ? 4.875 : 3.34, 'wall');

        if (kind !== 'hall') {
            buildings.push({f, w, kind});
        }
    };

    building(
        west,
        (3.5 * west.length) / west.sectionCount,
        west.width * 0.5 + 1.319,
        15.804,
        4.264,
        0,
        'hall',
    );

    building(west, 54.2, 7.873, 9.534, 3.26, Math.PI, 'stairs');
    building(west, 77.3, 8.231, 9.534, 3.26, 0, 'stairs');
    building(east, 55.3, 8.641, 9.847, 5.133, Math.PI, 'office');
    building(east, 65.94, 9.416, 10.769, 3.26, Math.PI / 2, 'stairs');

    const screens = [];

    const barrier = (path, from, to, offset, colour) => {
        const sections = Math.ceil((to - from) / 3.917);
        const points = [];

        for (let i = 0; i <= sections; i++) {
            const p = path.at(from + ((to - from) * i) / sections, offset);

            if (i) {
                const {x, z} = points.at(-1);
                const angle = Math.atan2(p.z - z, p.x - x);
                const length = Math.hypot(p.z - z, p.x - x);
                add(rect((x + p.x) * 0.5, (z + p.z) * 0.5, length, 0.173, angle), 3.167, 'wall');
            }

            points.push(p);
        }

        screens.push({points, colour});
    };

    const lines = trains.chelyuskinskaya;
    barrier(lines[0], 314, 647, 6.21, 0xc0_c6_ca);
    barrier(lines[3], 299, 671, -5.965, 0xb7_99_75);
    barrier(lines[0], west.center + 52, west.center + 61.15, 15.721, 0xc6_c9_c6);
    barrier(lines[0], west.center + 69.25, west.center + 102, 15.721, 0xc6_c9_c6);
    trains.chelyuskinskayaGrounds = {buildings, screens};
};
