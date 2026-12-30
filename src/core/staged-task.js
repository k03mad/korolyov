// the loading screen and a direct request can finish the same job, in any order
export const createStagedTask = build => {
    let queue,
        ready = false,
        result;

    const steps = function* (...args) {
        if (!ready) {
            queue ??= build(...args);
        }

        while (!ready) {
            const step = queue.next();

            if (step.done) {
                queue = null;
                result = step.value;
                ready = true;
            } else {
                yield step.value;
            }
        }

        return result;
    };

    const finish = (...args) => {
        if (!ready) {
            const work = steps(...args);

            while (!work.next().done) {
                // finish the remaining steps synchronously
            }
        }

        return result;
    };

    finish.steps = steps;
    return finish;
};
