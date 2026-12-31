import {groundGrid} from './pond-levels.js';
import {korolyovLandGrid} from './rasterization.js';

// leave room for the surfaces of pavements and streets above the terrain mesh
export const TERRAIN_SURFACE_OFFSET = -0.093;

const {west, north} = korolyovLandGrid;
const {nx, nz, pitch} = groundGrid;

// store one-metre offsets only where a kerb, ramp or bank needs a finer profile
const SPAN = 80;
const SIZE = SPAN + 1;
const COLUMNS = Math.ceil(((nx - 1) * pitch) / SPAN);
const ROWS = Math.ceil(((nz - 1) * pitch) / SPAN);
const ACROSS = Math.floor(nx / SIZE);
const START = nz + ROWS;

const tileX = x => Math.floor((x - west) / SPAN);
const tileZ = z => Math.floor((z - north) / SPAN);

export const createLocalRelief = regions => {
    const grid = Array.from({length: COLUMNS * ROWS});
    const tiles = [];

    for (const {
        bounds: [x0, z0, x1, z1],
        offset,
    } of regions) {
        for (let j = Math.max(0, tileZ(z0 - 1)); j <= Math.min(ROWS - 1, tileZ(z1)); j++) {
            for (let i = Math.max(0, tileX(x0 - 1)); i <= Math.min(COLUMNS - 1, tileX(x1)); i++) {
                const key = i + j * COLUMNS;
                const left = west + i * SPAN;
                const top = north + j * SPAN;

                // adjacent tiles share their last row and column, including on oblique roads
                for (let z = Math.max(top, z0); z <= Math.min(top + SPAN, z1); z++) {
                    for (let x = Math.max(left, x0); x <= Math.min(left + SPAN, x1); x++) {
                        const change = Math.round(offset(x, z) * 1024);

                        if (!change) {
                            continue;
                        }

                        if (!grid[key]) {
                            const samples = new Int16Array(SIZE * SIZE);
                            grid[key] = samples;
                            tiles.push({i, j, samples});
                        }

                        grid[key][x - left + (z - top) * SIZE] += change;
                    }
                }
            }
        }
    }

    const at = (x, z) => {
        const i = tileX(x);
        const j = tileZ(z);
        const values = grid[i + j * COLUMNS];

        if (!values || i < 0 || i >= COLUMNS || j < 0 || j >= ROWS) {
            return 0;
        }

        const u = x - west - i * SPAN;
        const v = z - north - j * SPAN;
        const a = Math.floor(u);
        const b = Math.floor(v);
        const dx = u - a;
        const dz = v - b;
        const n = a + b * SIZE;
        const top = values[n] * (1 - dx) + values[n + 1] * dx;
        const bottom = values[n + SIZE] * (1 - dx) + values[n + SIZE + 1] * dx;
        return (top * (1 - dz) + bottom * dz) / 1024;
    };

    return {at, tiles};
};

// keep the index and the signed height samples in the existing RG terrain texture
export const buildElevationMap = ({baseLand, relief}) => {
    const height = START + SIZE * Math.ceil(relief.tiles.length / ACROSS);
    const pixels = new Uint8Array(nx * height * 2);

    const write = (x, z, value) => {
        const n = (x + z * nx) * 2;
        pixels[n] = value >> 8;
        pixels[n + 1] = value & 255;
    };

    for (let j = 0; j < nz; j++) {
        for (let i = 0; i < nx; i++) {
            write(i, j, Math.round(baseLand(west + i * pitch, north + j * pitch) * 1024));
        }
    }

    for (const [id, {i, j, samples}] of relief.tiles.entries()) {
        const col = id % ACROSS;
        const row = Math.floor(id / ACROSS);
        write(i, j + nz, ((col + 1) << 8) | row);

        for (let z = 0; z < SIZE; z++) {
            for (let x = 0; x < SIZE; x++) {
                write(col * SIZE + x, START + row * SIZE + z, 32_768 + samples[x + z * SIZE]);
            }
        }
    }

    const source = `
        #define TOWN_FIELD
        uniform sampler2D townGround;
        float townHeight(vec2 p){
            vec2 grid=p+vec2(${-west}.,${-north}.);
            vec2 unit=1./vec2(${nx}.,${height}.);
            vec2 sampleAt=clamp(grid/${pitch}.,vec2(0.),vec2(${nx - 1}.,${nz - 1}.));
            vec2 scale=vec2(63.75,.2490234375);
            float ground=dot(texture2D(townGround,(sampleAt+.5)*unit).rg,scale);
            vec2 cell=floor(grid/${SPAN}.);
            vec2 lookup=(cell+vec2(.5,${nz}.5))*unit;
            vec2 tile=floor(texture2D(townGround,lookup).rg*255.+.5);
            if(tile.x>0. && cell.x>=0. && cell.x<${COLUMNS}. && cell.y>=0. && cell.y<${ROWS}.){
                vec2 uv=vec2(tile.x-1.,tile.y)*${SIZE}.+grid-cell*${SPAN}.;
                ground+=dot(texture2D(townGround,(uv+vec2(.5,${START}.5))*unit).rg,scale)-32.;
            }
            return ground;
        }
    `;

    return {pixels, height, source};
};
