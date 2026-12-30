import cabinwood from '../../assets/textures/architecture/cabinwood.webp';
import cladding from '../../assets/textures/architecture/cladding.webp';
import dachas from '../../assets/textures/architecture/dachas.webp';
import facing from '../../assets/textures/architecture/facing.webp';
import flats from '../../assets/textures/architecture/flats.webp';
import heritage from '../../assets/textures/architecture/heritage.webp';
import industrial from '../../assets/textures/architecture/industrial.webp';
import interiors from '../../assets/textures/architecture/interiors.webp';
import lowrise from '../../assets/textures/architecture/lowrise.webp';
import materialSheets from '../../assets/textures/architecture/masonry.webp';
import patina from '../../assets/textures/architecture/patina.webp';
import pediment from '../../assets/textures/architecture/pediment.webp';
import quarters from '../../assets/textures/architecture/quarters.webp';
import salon from '../../assets/textures/architecture/salon.webp';
import towers from '../../assets/textures/architecture/towers.webp';
import workshops from '../../assets/textures/architecture/workshops.webp';
import aprilPanel from '../../assets/textures/art/cosmonautics-day.webp';
import yardMural from '../../assets/textures/art/dekabristov-wall.webp';
import libraryArt from '../../assets/textures/art/kirova-books.webp';
import kominternArt from '../../assets/textures/art/komintern-walls.webp';
import orbital from '../../assets/textures/art/orbital.webp';
import reliefCarving from '../../assets/textures/art/relief.webp';
import smalt from '../../assets/textures/art/smalt.webp';
import dayImage from '../../assets/textures/environment/day.webp';
import panorama from '../../assets/textures/environment/ringday.webp';
import posters from '../../assets/textures/shops/posters.webp';
import shopPhotos from '../../assets/textures/shops/retail-photos.webp';
import retail from '../../assets/textures/shops/retail.webp';
import streetShops from '../../assets/textures/shops/shops-highstreet.webp';
import localShops from '../../assets/textures/shops/shops-local.webp';
import services from '../../assets/textures/shops/shops-service.webp';
import shops from '../../assets/textures/shops/shops.webp';
import showcase from '../../assets/textures/shops/showcase.webp';
import aggregate from '../../assets/textures/streets/aggregate.webp';
import asphalt from '../../assets/textures/streets/asphalt.webp';
import furniture from '../../assets/textures/streets/furniture.webp';
import roadwear from '../../assets/textures/streets/roadwear.webp';
import screens from '../../assets/textures/streets/screens.webp';
import atlas from '../../assets/textures/streets/terrain.webp';
import birches from '../../assets/textures/vegetation/birches.webp';
import boughs from '../../assets/textures/vegetation/boughs.webp';
import boulevard from '../../assets/textures/vegetation/boulevard.webp';
import crown from '../../assets/textures/vegetation/crown.webp';
import meadows from '../../assets/textures/vegetation/meadows.webp';
import parterre from '../../assets/textures/vegetation/parterre.webp';
import trees from '../../assets/textures/vegetation/pines.webp';
import scrub from '../../assets/textures/vegetation/scrub.webp';
import taiga from '../../assets/textures/vegetation/taiga.webp';
import willows from '../../assets/textures/vegetation/willows.webp';

// include the materials of distant sections before driving into a new district
const manifest = ({quality}) => {
    const files = {materialSheets, panorama, dayImage};
    const add = parts => Object.assign(files, parts);

    add({
        asphalt,
        heritage,
        shops,
        posters,
        interiors,
        localShops,
        streetShops,
        services,
        towers,
        retail,
    });

    add({
        taiga,
        trees,
        birches,
        willows,
        quarters,
        dachas,
        lowrise,
        cabinwood,
        industrial,
        aggregate,
        screens,
        showcase,
        furniture,
        libraryArt,
        kominternArt,
        yardMural,
        aprilPanel,
        shopPhotos,
        reliefCarving,
        pediment,
        cladding,
        facing,
        patina,
        workshops,
        flats,
        orbital,
        salon,
        smalt,
    });

    if (quality) {
        add({crown, boughs});
    }

    add({atlas, boulevard, scrub, roadwear, meadows, parterre});
    return files;
};

// keep only the current set of decoded bitmaps live between starts
const decoded = new Map();

const load = (key, url) => {
    const known = decoded.get(key);

    if (known) {
        return known;
    }

    const image = new Image();
    image.src = url;

    const pending = image.decode();

    const work = (async () => {
        try {
            await pending;
            return image;
        } catch (err) {
            if (decoded.get(key) === work) {
                decoded.delete(key);
            }

            throw err;
        }
    })();

    decoded.set(key, work);
    return work;
};

export const loadTextures = async (config, progress) => {
    const files = manifest(config),
        keys = Object.keys(files);

    for (const key of decoded.keys()) {
        if (!files[key]) {
            decoded.delete(key);
        }
    }

    let count = 0;
    const images = {};
    await progress(0, 'Подготовка текстур');

    await Promise.all(
        keys.map(async key => {
            images[key] = await load(key, files[key]);
            const done = ++count;
            await progress((0.104 * done) / keys.length, `Текстуры · ${done} из ${keys.length}`);
        }),
    );

    return images;
};
