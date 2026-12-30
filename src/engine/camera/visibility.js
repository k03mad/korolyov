import * as T from 'three';

const displaySize = new T.Vector2();

export const fitCanvas = (renderer, width, height, quality, scale = 1) => {
    if (!width || !height) {
        return false;
    }

    // scale the WebGL canvas with the scene, leaving the DOM and minimap at full resolution
    const native = Math.min(window.devicePixelRatio || 1, quality ? 1.5 : 1);
    const minimum = 690 / Math.min(width, height);
    const density = Math.min(native, Math.max(minimum, native * scale));
    renderer.getSize(displaySize);

    if (
        displaySize.x === width &&
        displaySize.y === height &&
        renderer.getPixelRatio() === density
    ) {
        return false;
    }

    renderer.setDrawingBufferSize(width, height, density);
    return true;
};

// layer zero is shared by every camera, including the small paint reflection probe
export const MIRROR_DETAIL = 1;
export const DRIVER_DETAIL = 2;
// full vehicles in front of the driver, closed silhouettes on paint and the shadow map
export const STREET_DETAIL = 3;
export const STREET_OUTLINE = 4;
export const VEHICLE_OUTLINE = 5;
export const STREET_MIRROR = 6;
// distant sites stay visible in the main view and water, but not in vehicle reflections
export const DISTANT_SCENERY = 7;

// opaque surfaces cast the same shadow with or without a colour map
const solidShadow = (renderer, object, view, light, geometry, depth) => {
    depth.map = null;
};

export const prepareShadows = (group, lens, camera) => {
    const cutouts = new Map();
    const back = [T.BackSide, T.FrontSide, T.DoubleSide];

    group.traverse(o => {
        const m = o.material;

        if (!o.castShadow || !m) {
            return;
        }

        const animated = o.customDepthMaterial;

        if (animated) {
            if (!m.alphaTest && !m.alphaHash && !m.alphaToCoverage && m.map && !animated.map) {
                o.onBeforeShadow = solidShadow;
            }

            // a cyclist or walker can first enter the shadow camera long after departure
            if (lens && o.isInstancedMesh && !cutouts.has(animated)) {
                animated.side = m.shadowSide ?? back[m.side];
                const sample = new T.InstancedMesh(o.geometry, animated, 1);
                sample.instanceColor = o.instanceColor;
                cutouts.set(animated, sample);
            }

            return;
        }

        if (!m.alphaTest && !m.alphaHash && !m.alphaToCoverage) {
            if (m.map) {
                o.onBeforeShadow = solidShadow;
            }

            // warm the flat and double-sided depth programs before any of the hidden streets come into view
            const side = m.shadowSide ?? back[m.side];

            if (
                lens &&
                o.isMesh &&
                !o.isInstancedMesh &&
                !o.isSkinnedMesh &&
                !o.geometry.isInstancedBufferGeometry
            ) {
                if (!cutouts.has(side)) {
                    cutouts.set(side, new T.Mesh(o.geometry, new T.MeshDepthMaterial({side})));
                }

                o.customDepthMaterial = cutouts.get(side).material;
            }
        } else if (lens && !o.isInstancedMesh && m.alphaTest) {
            // keep the cutout on bridge trusses and compile its depth shader before the drive
            if (!cutouts.has(m)) {
                const side = m.shadowSide ?? back[m.side];

                const depth = new T.MeshDepthMaterial({
                    side,
                    map: m.map,
                    alphaTest: m.alphaTest,
                    alphaMap: m.alphaMap ?? null,
                    displacementMap: m.displacementMap ?? null,
                    displacementScale: m.displacementScale ?? 1,
                    displacementBias: m.displacementBias ?? 0,
                });

                cutouts.set(m, new T.Mesh(o.geometry, depth));
            }

            o.customDepthMaterial = cutouts.get(m).material;
        }
    });

    if (cutouts.size === 0) {
        return;
    }

    const casters = new T.Group();
    casters.add(...cutouts.values());
    // the shadow pass shares the light setup but has no scene fog
    const {fog} = group;
    group.fog = null;

    try {
        lens.prepare(casters, camera, group);
    } finally {
        group.fog = fog;
    }
};

// a WebGL link can still leave the first draw of each layout to the GPU driver
export const prepareLandmarks = (world, renderer) => {
    const samples = new Map();

    const pick = node => {
        const {material} = node;

        if (
            !material ||
            !node.geometry ||
            node.isInstancedMesh ||
            node.geometry.isInstancedBufferGeometry ||
            node.isSkinnedMesh
        ) {
            return;
        }

        if (!node.isMesh || !material.isMeshStandardMaterial) {
            return;
        }

        const pr = renderer.properties.get(material).currentProgram;

        if (!pr) {
            return;
        }

        const first = samples.get(pr);

        if (
            !first ||
            first.geometry.attributes.position.count > node.geometry.attributes.position.count
        ) {
            samples.set(pr, node);
        }
    };

    // the ground samples the lake target, which is not readable during mirror passes
    world.decor.traverse(pick);
    const group = new T.Group();
    group.position.set(1e5, -1e5, 1e5);

    for (const sample of samples.values()) {
        const item = new T.Mesh(sample.geometry, sample.material);
        item.frustumCulled = false;
        group.add(item);
    }

    world.scene.add(group);
    return () => world.scene.remove(group);
};

// only ask for completed GPU results, never block the frame to find out if water is visible
export const waterVisibility = (world, renderer, main) => {
    const water = world.mirrorSurface;

    if (!water || !world.target) {
        return;
    }

    const gl = renderer.getContext();
    const query = gl.createQuery();

    if (!query) {
        return;
    }

    const target = gl.ANY_SAMPLES_PASSED;

    const old = main.position.clone(),
        orientation = main.quaternion.clone();

    let running = false;
    let pending = false;
    let visible = true;
    let frame = 0;
    let lastDraw = -1;
    // draw the opaque water after the streets, hills and houses have written their depth
    water.renderOrder = 10;

    water.onBeforeRender = (onBeforeRenderRenderer, scene, cam) => {
        if (cam !== main) {
            return;
        }

        lastDraw = frame;

        if (pending || (visible && frame % 5 !== 1)) {
            return;
        }

        running = true;
        gl.beginQuery(target, query);
    };

    water.onAfterRender = () => {
        if (!running) {
            return;
        }

        gl.endQuery(target);
        running = false;
        pending = true;
    };

    return {
        needed() {
            frame++;

            if (pending && gl.getQueryParameter(query, gl.QUERY_RESULT_AVAILABLE)) {
                visible = gl.getQueryParameter(query, gl.QUERY_RESULT);
                pending = false;
            }

            const refresh =
                world.cut ||
                frame === 1 ||
                old.distanceToSquared(main.position) > 144 ||
                Math.abs(orientation.dot(main.quaternion)) < 0.998;

            if (!refresh && (!visible || lastDraw < frame - 1)) {
                return false;
            }

            old.copy(main.position);
            orientation.copy(main.quaternion);
            return true;
        },
        dispose() {
            gl.deleteQuery(query);
        },
    };
};
