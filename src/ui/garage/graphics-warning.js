export const isSoftwareRenderer = gl => {
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const name = gl.getParameter(info?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER);

    return /swiftshader|llvmpipe|softpipe|swrast|software rasterizer|microsoft basic render driver|apple software renderer/i.test(
        name,
    );
};

const getAccelerationSteps = () => {
    const {userAgent} = navigator;

    if (/Android|iPhone|iPad|Mobile/.test(userAgent)) {
        return '<li>Попробуйте открыть игру в другом браузере или на компьютере с аппаратным ускорением.</li>';
    }

    if (userAgent.includes('Firefox/')) {
        return `<li>В настройках Firefox откройте «Основные» → «Производительность».</li>
            <li>Снимите флажок «Использовать рекомендуемые настройки производительности».</li>
            <li>Включите аппаратное ускорение и перезапустите Firefox.</li>`;
    }

    let settings = 'Откройте настройки браузера и найдите «ускорение».';

    if (userAgent.includes('YaBrowser/')) {
        settings = 'В Яндекс Браузере откройте «Настройки» → «Системные».';
    } else if (userAgent.includes('Edg/')) {
        settings = 'В Microsoft Edge откройте «Настройки» → «Система и производительность».';
    } else if (userAgent.includes('Chrome/')) {
        settings = 'В Google Chrome откройте «Настройки» → «Система».';
    }

    return `<li>${settings}</li>
        <li>Включите графическое или аппаратное ускорение.</li>
        <li>Перезапустите браузер и снова откройте игру.</li>`;
};

export const showGraphicsWarning = (modal, onContinue) => {
    modal.innerHTML = `<h2 id="graphicsTitle">Аппаратное ускорение недоступно</h2>
        <p>Браузер рисует игру на процессоре, а не на видеокарте. Игра может сильно тормозить.</p>
        <ol>${getAccelerationSteps()}</ol>
        <form method="dialog"><button class="primary">Продолжить всё равно</button></form>`;

    modal.className = 'graphicsWarning';
    modal.setAttribute('aria-labelledby', 'graphicsTitle');

    modal.addEventListener(
        'close',
        () => {
            modal.removeAttribute('aria-labelledby');
            modal.className = '';
            modal.replaceChildren();
            onContinue();
        },
        {once: true},
    );

    modal.showModal();
};
