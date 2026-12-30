import {watch} from 'node:fs';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

import {build} from 'esbuild';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = 'dist/index.html';
const read = path => readFile(root + path, 'utf8');
const mb = bytes => `${(bytes / 1e6).toFixed(2)} МБ`;

const bundle = async () => {
    const [{outputFiles}, template, projectLicense, threeLicense] = await Promise.all([
        build({
            absWorkingDir: root,
            entryPoints: ['src/main.js'],
            bundle: true,
            format: 'iife',
            write: false,
            outfile: 'game.js',
            target: 'es2021',
            charset: 'utf8',
            minify: true,
            legalComments: 'inline',
            loader: {'.webp': 'dataurl', '.mp3': 'dataurl'},
        }),
        read('src/shell.html'),
        read('LICENSE'),
        read('node_modules/three/LICENSE'),
    ]);

    const part = ext => outputFiles.find(file => file.path.endsWith(ext)).text;

    const licenses = `/*! Королёв — код игры\n${projectLicense}*/\n/*! Three.js\n${threeLicense}*/`;

    const html = template
        .replace('/* STYLE */', () => part('.css'))
        .replace('/* SCRIPT */', () => `${licenses}\n${part('.js')}`);

    const size = Buffer.byteLength(html);
    const budget = 100_000_000;
    await mkdir(`${root}dist`, {recursive: true});
    await writeFile(root + output, html);
    console.log(`${output}  ${mb(size)} / ${mb(budget)}`);

    if (size > budget) {
        console.warn('Размер файла превысил 100 МБ');
    }
};

const rebuild = async previous => {
    await previous;

    try {
        await bundle();
    } catch (err) {
        console.error(err.message);
    }
};

await bundle();

if (process.argv.includes('--watch')) {
    let timer;
    let queue = Promise.resolve();

    const scheduleBuild = () => {
        clearTimeout(timer);

        timer = setTimeout(() => {
            queue = rebuild(queue);
        }, 80);
    };

    watch(`${root}LICENSE`, scheduleBuild);

    for (const dir of ['src', 'assets']) {
        watch(root + dir, {recursive: true}, scheduleBuild);
    }
}
