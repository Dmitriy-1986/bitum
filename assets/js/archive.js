'use strict';

const tabContainer = document.querySelector('#tabContainer');

if (tabContainer) {
    tabContainer.innerHTML = `
        <div class="header-tabs">
            <ul class="header__articles">
                <li class="header__art-box active" data-id="1">
                    <div class="tab">
                        <h2 class="tab__title">Афіші</h2>
                    </div>
                </li>
                <li class="header__art-box" data-id="2">
                    <div class="tab">
                        <h2 class="tab__title">Преса</h2>
                    </div>
                </li>
                <li class="header__art-box" data-id="3">
                    <div class="tab">
                        <h2 class="tab__title">Грамоти</h2>
                    </div>
                </li>
                <li class="header__art-box" data-id="4">
                    <div class="tab">
                        <h2 class="tab__title">Відео</h2>
                    </div>
                </li>
            </ul>

            <ul class="header__btns">
                <li class="header__btn-box active" data-id="1">
                    <button type="button" aria-pressed="true">Афіші</button>
                </li>
                <li class="header__btn-box" data-id="2">
                    <button type="button" aria-pressed="false">Преса</button>
                </li>
                <li class="header__btn-box" data-id="3">
                    <button type="button" aria-pressed="false">Грамоти</button>
                </li>
                <li class="header__btn-box" data-id="4">
                    <button type="button" aria-pressed="false">Відео</button>
                </li>
            </ul>

            <ul class="header__articles">
                <li class="header__content-box active" data-id="1">
                    <div class="tab">
                        <h3 class="tab-content__title">Афіші</h3>
                        <p>
                            У категорії «Афіші» представлений невичерпний архів подій,
                            в котрих брав участь наш гурт за період існування.
                        </p>
                        <a href="./katehoriia-afishy.html" class="btn btn-primary">Читати більше</a>
                    </div>
                </li>
                <li class="header__content-box" data-id="2">
                    <div class="tab">
                        <h3 class="tab-content__title">Преса</h3>
                        <p>
                            У категорії «Преса» зібрані знімки газет, тут ви можете знайти статті, пов'язані з творчістю колективу реп-гурту «Бітум».
                        </p>
                        <a href="./katehoriia-presy.html" class="btn btn-primary">Читати більше</a>
                    </div>
                </li>
                <li class="header__content-box" data-id="3">
                    <div class="tab">
                        <h3 class="tab-content__title">Грамоти</h3>
                        <p>
                            Категорія «Грамоти» призначена для того, щоб показати досягнення, здобуті колективом за час своєї діяльності.
                        </p>
                        <a href="./katehoriia-hramoty.html" class="btn btn-primary">Читати більше</a>
                    </div>
                </li>
                <li class="header__content-box" data-id="4">
                    <div class="tab">
                        <h3 class="tab-content__title">Відео</h3>
                        <p>
                            У категорії «Відео» зібрані архівні відео реп-гурту «Бітум».
                        </p>
                        <a href="./katehoriia-video.html" class="btn btn-primary">Читати більше</a>
                    </div>
                </li>
            </ul>
        </div>
    `;

    const allArtsBoxes = document.querySelectorAll('.header__art-box');
    const allBtnsBoxes = document.querySelectorAll('.header__btn-box');
    const allContentsBoxes = document.querySelectorAll('.header__content-box');

    function resetActiveState() {
        allArtsBoxes.forEach((box) => box.classList.remove('active'));
        allContentsBoxes.forEach((box) => box.classList.remove('active'));
        allBtnsBoxes.forEach((box) => {
            box.classList.remove('active');
            const btn = box.querySelector('button');
            if (btn) btn.setAttribute('aria-pressed', 'false');
        });
    }

    allBtnsBoxes.forEach((btnBox) => {
        const btn = btnBox.querySelector('button');
        if (!btn) return;

        btn.addEventListener('click', () => {
            const targetId = btnBox.dataset.id;
            resetActiveState();

            btnBox.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');

            allArtsBoxes.forEach((artBox) => {
                if (artBox.dataset.id === targetId) {
                    artBox.classList.add('active');
                }
            });

            allContentsBoxes.forEach((contentBox) => {
                if (contentBox.dataset.id === targetId) {
                    contentBox.classList.add('active');
                }
            });
        });
    });
}
