(() => {
  const VERSION = "20260929-technical-depth-v1";

  const facts = [
    {
      no: "01",
      title: "Пірамідальне дно",
      text: "Геометрія дна спрямовує дренаж до зовнішнього периметра. Це зменшує локальну перезволожену зону внизу контейнера та залишає центр кореневого об’єму відкритішим для газообміну."
    },
    {
      no: "02",
      title: "Повітря в центр кореневої маси",
      text: "Недренуючі центральні отвори працюють як вентиляційні канали: вони підводять повітря в середину субстрату, але не створюють прямий шлях для втрати субстрату вниз."
    },
    {
      no: "03",
      title: "Розрив водяного натягу",
      text: "Крайові дренажні отвори конструктивно пов’язані з ніжками. Така схема допомагає воді залишати дно контейнера замість утворення застійної насиченої зони."
    },
    {
      no: "04",
      title: "Air-pruning",
      text: "Дренаж виходить у відкриту зону з інтенсивним рухом повітря. Корінь, що доходить до цієї межі, природно підсушується на кінчику, що стримує вихід коренів назовні та формує розгалуження всередині субстрату."
    },
    {
      no: "05",
      title: "Відрив від ґрунту",
      text: "Ніжки піднімають кореневу зону над поверхнею. Це покращує відведення дренажу, зменшує контакт коренів із ґрунтом і знижує прямий контакт із ґрунтовими патогенами."
    },
    {
      no: "06",
      title: "Інтеграція поливу",
      text: "U-пази та посадочні місця для кліпс фіксують поливну трубу в заданому положенні. Це спрощує монтаж, обслуговування й повторюваність конфігурації вздовж ряду."
    }
  ];

  const removeMarketBridge = () => {
    document.querySelectorAll(
      ".market-bridge-section,.market-hero-link,.featured-market-link,.section-market-link,.market-card-note"
    ).forEach((node) => node.remove());
    document.querySelectorAll("[data-market-url]").forEach((node) => {
      node.removeAttribute("data-market-url");
      node.removeAttribute("data-market-linked");
      node.removeAttribute("title");
    });
  };

  const rewriteHero = () => {
    const hero = document.querySelector(".hero");
    if (!hero || hero.dataset.technicalDepth === VERSION) return;
    hero.dataset.technicalDepth = VERSION;

    const h1 = hero.querySelector("h1");
    if (h1) h1.textContent = "Горщики та системи для сучасного вирощування";

    const description = hero.querySelector(".hero-description");
    if (description) {
      description.textContent =
        "Контейнерне та безґрунтове вирощування лохини, полуниці, малини, овочів та інших культур.";
    }

    const buttons = hero.querySelector(".hero-buttons");
    if (buttons) {
      const first = buttons.querySelector("a.button");
      if (first) {
        first.href = "#offer";
        first.firstChild && (first.firstChild.textContent = "Переглянути рішення ");
      }
      const second = buttons.querySelector("a.text-button");
      if (second) {
        second.href = "#crops";
        second.firstChild && (second.firstChild.textContent = "Обрати за культурою ");
      }
    }
  };

  const rewriteNavigation = () => {
    document.querySelectorAll("a").forEach((link) => {
      const label = link.textContent.trim();
      if (label === "Технологія") {
        link.href = "#technical-core";
      } else if (label === "Продукти") {
        link.textContent = "Конструкції";
        link.href = "#family-engineering";
      } else if (label === "Приклади") {
        link.textContent = "Коренева зона";
        link.href = "#root-zone";
      } else if (label === "Контроль") {
        link.textContent = "Моніторинг";
        link.href = "#system-interfaces";
      } else if (label === "Культури") {
        link.href = "/crops/";
      }
    });
  };

  const rewriteOffer = () => {
    const offer = document.querySelector("#offer");
    if (!offer || offer.dataset.technicalDepth === VERSION) return;
    offer.dataset.technicalDepth = VERSION;

    const heading = offer.querySelector(".clarity-heading h2");
    if (heading) heading.textContent = "Продукти та елементи системи";

    const p = offer.querySelector(".clarity-heading p");
    if (p) {
      p.textContent =
        "Горщики, жолоби, основи, дренажні рішення та аксесуари для різних технологій вирощування.";
    }
  };

  const makeTechnicalCore = () => {
    if (document.querySelector("#technical-core")) return true;
    const target = document.querySelector("#corporate-video") || document.querySelector("#offer");
    if (!target) return false;

    const section = document.createElement("section");
    section.className = "technical-core section";
    section.id = "technical-core";
    section.innerHTML = `
      <div class="wrap">
        <div class="technical-core-head">
          <div>
            <span class="tech-eyebrow">PLANTLOGIC / ROOT ZONE ENGINEERING</span>
            <h2>Дно, ніжки, отвори та повітряний простір</h2>
          </div>
          <p>
            Дно, ніжки, дренажні отвори та повітряний простір впливають на рух води, аерацію і розвиток кореневої системи.
          </p>
        </div>
        <div class="technical-core-grid">
          ${facts.map((item) => `
            <article class="technical-core-card">
              <span class="technical-core-no">${item.no}</span>
              <h3>${item.title}</h3>
              <p>${item.text}</p>
            </article>
          `).join("")}
        </div>
      </div>
    `;
    target.after(section);
    return true;
  };

  const makeRootZone = () => {
    if (document.querySelector("#root-zone")) return true;
    const target = document.querySelector("#technical-core");
    if (!target) return false;

    const section = document.createElement("section");
    section.className = "root-zone section";
    section.id = "root-zone";
    section.innerHTML = `
      <div class="wrap root-zone-grid">
        <div class="root-zone-copy">
          <span class="tech-eyebrow">КОРЕНЕВА ЗОНА / ВОДА + ПОВІТРЯ</span>
          <h2>Як вода й повітря проходять через кореневу зону</h2>
          <p>
            У звичайному контейнері нижній шар субстрату легко стає найбільш насиченим. У PlantLogic геометрія дна
            спрямовує воду до периферії, а центральні отвори використовуються для підведення повітря вглиб кореневої маси.
          </p>
          <div class="root-zone-points">
            <div><strong>1</strong><span>Полив зволожує робочий об’єм субстрату.</span></div>
            <div><strong>2</strong><span>Пірамідальне дно відводить надлишок до країв.</span></div>
            <div><strong>3</strong><span>Крайові отвори + ніжки допомагають розірвати водяний натяг.</span></div>
            <div><strong>4</strong><span>Центральні отвори подають повітря в середину кореневої маси.</span></div>
            <div><strong>5</strong><span>Відкрита зона під контейнером створює умови для air-pruning.</span></div>
          </div>
        </div>
        <div class="root-zone-visual" aria-label="Схема принципу роботи кореневої зони PlantLogic">
          <div class="root-zone-pot">
            <div class="root-zone-substrate">
              <span class="root-zone-moisture high">волога</span>
              <span class="root-zone-moisture mid">баланс</span>
              <span class="root-zone-air">O₂</span>
            </div>
            <div class="root-zone-pyramid"></div>
            <div class="root-zone-center-air">O₂ ↑</div>
            <div class="root-zone-edge-drain left">H₂O ↓</div>
            <div class="root-zone-edge-drain right">H₂O ↓</div>
            <div class="root-zone-leg left"></div>
            <div class="root-zone-leg right"></div>
          </div>
          <div class="root-zone-airflow">AIR FLOW → ROOT SELF-PRUNING</div>
          <div class="root-zone-legend">
            <span><i class="legend-water"></i>дренаж</span>
            <span><i class="legend-air"></i>кисень</span>
            <span><i class="legend-root"></i>коренева маса</span>
          </div>
        </div>
      </div>
    `;
    target.after(section);
    return true;
  };

  const makeGeometry = () => {
    // The consolidated layout removes geometry after building the family comparison.
    if (document.querySelector("#geometry") || document.querySelector("#family-engineering")) return true;
    const target = document.querySelector("#root-zone");
    if (!target) return false;

    const section = document.createElement("section");
    section.className = "geometry section";
    section.id = "geometry";
    section.innerHTML = `
      <div class="wrap">
        <div class="geometry-head">
          <span class="tech-eyebrow">ГЕОМЕТРІЯ / НЕ ДЕКОР</span>
          <h2>Дно, ніжки, отвори та U-пази — частини однієї конструкції</h2>
        </div>
        <div class="geometry-grid">
          <article class="geometry-feature geometry-feature-large">
            <div class="geometry-media"><img src="/media/family-u-groove-40l.webp" alt="Горщик PlantLogic з U-пазами" loading="lazy"></div>
            <div class="geometry-copy">
              <span>U-GROOVE</span>
              <h3>Поливна труба має своє місце</h3>
              <p>U-пази виконуються під конкретний діаметр і положення труби. Це зменшує випадкове зміщення лінії поливу та робить монтаж уздовж ряду повторюваним.</p>
              <ul>
                <li>варіанти під 16 або 20 мм;</li>
                <li>стабільне положення труби;</li>
                <li>просте відкриття/закриття або обслуговування лінії.</li>
              </ul>
            </div>
          </article>
          <article class="geometry-feature">
            <div class="geometry-media"><img src="/media/round.webp" alt="Круглий горщик PlantLogic" loading="lazy"></div>
            <div class="geometry-copy">
              <span>LEGS + BASE</span>
              <h3>Висота ніжок — частина гідравліки</h3>
              <p>30–70 мм опори створюють повітряний проміжок під дном, виводять дренаж у відкриту зону й відривають корінь від ґрунту.</p>
            </div>
          </article>
          <article class="geometry-feature">
            <div class="geometry-media"><img src="/media/zephyr.webp" alt="Zephyr V2 PlantLogic" loading="lazy"></div>
            <div class="geometry-copy">
              <span>ZEPHYR V2</span>
              <h3>Аерація по висоті та широка опорна база</h3>
              <p>Серія 25/30/40 л має 70-мм ніжки, широку опорну базу, посилене з’єднання стінок із дном і варіанти щільності аераційних отворів.</p>
            </div>
          </article>
        </div>
      </div>
    `;
    target.after(section);
    return true;
  };

  const makeFamilyEngineering = () => {
    if (document.querySelector("#family-engineering")) return true;
    const target = document.querySelector("#geometry");
    if (!target) return false;

    const section = document.createElement("section");
    section.className = "family-engineering section";
    section.id = "family-engineering";
    section.innerHTML = `
      <div class="wrap">
        <div class="family-engineering-head">
          <div>
            <h2>Порівняння конструкцій горщиків PlantLogic</h2>
          </div>
          <p>
            Круглий · Квадратний · U-пази · Zephyr V2 · Збір дренажу. Порівнюємо за поливом, дренажем, поверхнею встановлення та щільністю ряду.
          </p>
        </div>

        <div class="family-selector" role="list" aria-label="Порівняння конструктивних рішень PlantLogic">
          <article class="family-card" role="listitem">
            <div class="family-card-media">
              <img src="/media/round.webp" alt="Круглий горщик PlantLogic" loading="lazy">
            </div>
            <div class="family-card-copy">
              <h3>Круглий</h3>
              <strong class="family-card-purpose">Збалансований водно-повітряний режим</strong>
              <p>Кругла форма, пірамідальне дно й вентиляційні отвори допомагають відводити зайву воду та забезпечувати доступ повітря.</p>
              <dl>
                <div><dt>Коли</dt><dd>універсальна посадка та стійкість на м’якій поверхні</dd></div>
                <div><dt>Конструкція</dt><dd>крайовий дренаж + центральна аерація</dd></div>
                <div><dt>Перевага</dt><dd>стабільна коренева зона без зайвої складності</dd></div>
              </dl>
            </div>
          </article>

          <article class="family-card" role="listitem">
            <div class="family-card-media">
              <img src="/media/family-square-20l.webp" alt="Квадратний горщик PlantLogic" loading="lazy">
            </div>
            <div class="family-card-copy">
              <h3>Квадратний</h3>
              <strong class="family-card-purpose">Більша щільність у ряду</strong>
              <p>Квадратні моделі зручно розміщувати в рядах. Отвори в основі забезпечують дренаж і повітрообмін.</p>
              <dl>
                <div><dt>Коли</dt><dd>важливі щільність посадки та геометрія ряду</dd></div>
                <div><dt>Конструкція</dt><dd>пірамідальне дно + центральні повітряні отвори</dd></div>
                <div><dt>Перевага</dt><dd>ефективніше використання виробничої площі</dd></div>
              </dl>
            </div>
          </article>

          <article class="family-card family-card-accent" role="listitem">
            <div class="family-card-media">
              <img src="/media/family-u-groove-40l.webp" alt="Горщик PlantLogic з U-пазами" loading="lazy">
            </div>
            <div class="family-card-copy">
              <h3>U-пази</h3>
              <strong class="family-card-purpose">Поливна труба зафіксована в горщику</strong>
              <p>U-пази допомагають закріпити поливну трубу в однаковому положенні вздовж ряду.</p>
              <dl>
                <div><dt>Коли</dt><dd>поливна труба проходить безпосередньо через ряд</dd></div>
                <div><dt>Конструкція</dt><dd>пази під трубу 16 або 20 мм залежно від моделі</dd></div>
                <div><dt>Перевага</dt><dd>менше зміщень і швидший монтаж</dd></div>
              </dl>
            </div>
          </article>

          <article class="family-card family-card-dark" role="listitem">
            <div class="family-card-media">
              <img src="/media/zephyr.webp" alt="Горщик PlantLogic Zephyr V2" loading="lazy">
            </div>
            <div class="family-card-copy">
              <h3>Zephyr V2</h3>
              <strong class="family-card-purpose">Коренева зона вище поверхні</strong>
              <p>Ніжки 70 мм і широка опорна база створюють дренажний просвіт та відокремлюють контейнер від ґрунту.</p>
              <dl>
                <div><dt>Коли</dt><dd>потрібні ізоляція, стійкість і доступ під горщиком</dd></div>
                <div><dt>Конструкція</dt><dd>70-мм ніжки + широка база + вузька дренажна щілина</dd></div>
                <div><dt>Моделі</dt><dd>25 / 30 / 40 л</dd></div>
              </dl>
            </div>
          </article>

          <article class="family-card" role="listitem">
            <div class="family-card-media">
              <img src="/media/featured.webp" alt="Горщик PlantLogic зі збором дренажу" loading="lazy">
            </div>
            <div class="family-card-copy">
              <h3>Збір дренажу</h3>
              <strong class="family-card-purpose">Дренаж зібраний і контрольований</strong>
              <p>Зайва вода відводиться через окремий вихід — у жолоб, лінію дренажу або на вимірювання.</p>
              <dl>
                <div><dt>Коли</dt><dd>потрібен контроль стоку або чиста зона під рядами</dd></div>
                <div><dt>Конструкція</dt><dd>збірні виходи + піднята коренева зона</dd></div>
                <div><dt>Перевага</dt><dd>можна вимірювати й керовано відводити дренаж</dd></div>
              </dl>
            </div>
          </article>
        </div>

        <div class="family-decision" aria-label="Логіка вибору конструкції">
          <div class="family-decision-title">
            <h3>Що врахувати під час вибору</h3>
            <p>Вибір моделі залежить від субстрату, схеми поливу, поверхні під горщиком і способу відведення дренажу. Після цього зручно порівнювати об’єми.</p>
          </div>
          <div class="family-decision-flow">
            <div><strong>Субстрат</strong><span>водоутримання та швидкість дренажу</span></div>
            <i>→</i>
            <div><strong>Полив</strong><span>частота, витрата, положення труби</span></div>
            <i>→</i>
            <div><strong>Поверхня</strong><span>ґрунт, плівка, жолоб або стіл</span></div>
            <i>→</i>
            <div><strong>Дренаж</strong><span>вільний, зібраний або вимірюваний</span></div>
            <i>→</i>
            <div><strong>Конструкція</strong><span>кругла, квадратна, U-пази, Zephyr або збір дренажу</span></div>
          </div>
        </div>

        <div class="family-special-note">
          <strong>V-ребра спрямовують коріння вздовж стінки</strong>
          <p>У круглому горщику 30 л V-ребра задають кореням напрямок уздовж стінки, не змінюючи базовий принцип відведення води та доступу повітря.</p>
        </div>
      </div>
    `;
    target.after(section);
    return true;
  };

  const rewriteFormatExamples = () => {
    const heading = document.querySelector("#formats");
    if (heading && heading.dataset.technicalDepth !== VERSION) {
      heading.dataset.technicalDepth = VERSION;
      const first = heading.querySelector(".eyebrow");
      if (first) first.textContent = "ВІЗУАЛЬНІ ПРИКЛАДИ КОНСТРУКЦІЙ";
      const last = heading.querySelector("span:last-child");
      if (last) last.textContent = "Не каталог — приклади геометрії";
    }

    const copyByCode = {
      "#1308020": "Round · базова геометрія для керованого дренажу та центральної аерації.",
      "#1309020": "Square · та сама коренева логіка з акцентом на щільність розміщення.",
      "#1308041": "U-Groove · інтегроване позиціонування поливної труби у геометрії контейнера.",
      "#1301144": "Zephyr V2 · 70-мм відрив від поверхні та окрема посилена опорна база."
    };

    document.querySelectorAll("#formats + .product-grid .product-card, #formats ~ .product-grid .product-card").forEach((card) => {
      const code = [...card.querySelectorAll("span")].map((n) => n.textContent.trim()).find((v) => copyByCode[v]);
      const p = card.querySelector(":scope > p");
      if (code && p) p.textContent = copyByCode[code];
    });
  };

  const makeZephyrDeep = () => {
    if (document.querySelector("#zephyr-engineering")) return true;
    const formats = document.querySelector("#formats");
    if (!formats) return false;
    const grid = formats.parentElement?.querySelector(".product-grid");
    if (!grid) return false;

    const section = document.createElement("section");
    section.className = "zephyr-engineering";
    section.id = "zephyr-engineering";
    section.innerHTML = `
      <div class="zephyr-engineering-grid">
        <div class="zephyr-engineering-media">
          <img src="/media/zephyr.webp" alt="Zephyr V2 — технічна конструкція" loading="lazy">
          <div class="zephyr-spec">25 / 30 / 40 L</div>
          <div class="zephyr-spec zephyr-spec-bottom">70 mm legs</div>
        </div>
        <div class="zephyr-engineering-copy">
          <span class="tech-eyebrow">ZEPHYR V2 / DEEP DIVE</span>
          <h2>Коренева зона на 70 мм вище поверхні</h2>
          <div class="zephyr-facts">
            <div><strong>70 мм</strong><span>висота ніжок — найбільша в лінійці PlantLogic.</span></div>
            <div><strong>3 мм</strong><span>вузька дренажна щілина, розрахована на утримання субстрату.</span></div>
            <div><strong>25 / 30 / 40 л</strong><span>три базові об’єми однієї конструктивної платформи.</span></div>
            <div><strong>0× / 1× / 2×</strong><span>варіанти щільності бічної аерації під потрібний баланс вологи та кисню.</span></div>
          </div>
          <p class="zephyr-note">
            Широка база Zephyr V2 має більш ніж у 5 разів більшу опорну площу порівняно з типовими горщиками на ніжках.
          </p>
        </div>
      </div>
    `;
    grid.after(section);
    return true;
  };

  const makeDrainageDeep = () => {
    if (document.querySelector("#drainage-engineering")) return true;
    const target = document.querySelector("#drainage");
    if (!target) return false;

    const section = document.createElement("section");
    section.className = "drainage-engineering section";
    section.id = "drainage-engineering";
    section.innerHTML = `
      <div class="wrap">
        <div class="drainage-engineering-head">
          <div>
            <span class="tech-eyebrow">DRAINAGE COLLECTION / CLOSED FLOW</span>
            <h2>Як відвести дренаж з усього ряду</h2>
          </div>
          <p>
            У моделях зі збором дренажу вода з дна контейнера спрямовується до заданого виходу. Так стік можна відвести з тунелю або подати на контрольну пробу, не залишаючи його під рядами.
          </p>
        </div>
        <div class="drainage-engineering-grid">
          <div class="drainage-engineering-image">
            <img src="/media/featured.webp" alt="25 л Drainage Collection PlantLogic" loading="lazy">
            <span>#1304125 · 25 L</span>
          </div>
          <div class="drainage-engineering-facts">
            <article><strong>100%</strong><h3>збір дренажу</h3><p>Вода потрапляє в жолоб або окрему лінію, а не залишається під контейнером.</p></article>
            <article><strong>7</strong><h3>центральних дренажних виходів</h3><p>У 25-літровій моделі #1304125 вони направляють воду в зону збору.</p></article>
            <article><strong>38</strong><h3>бічних повітряних отворів</h3><p>Підтримують газообмін і допомагають уникати анаеробної зони.</p></article>
            <article><strong>71.7 мм</strong><h3>висота ніжок</h3><p>Коренева зона фізично віддалена від поверхні ґрунту та дренажу.</p></article>
          </div>
        </div>
      </div>
    `;
    target.after(section);
    return true;
  };

  const makeSystemInterfaces = () => {
    if (document.querySelector("#system-interfaces")) return true;
    const target = document.querySelector("#drainage-engineering") || document.querySelector("#drainage");
    if (!target) return false;

    const section = document.createElement("section");
    section.className = "system-interfaces section";
    section.id = "system-interfaces";
    section.innerHTML = `
      <div class="wrap">
        <div class="system-interfaces-head">
          <div>
            <span class="tech-eyebrow">SYSTEM INTERFACES / ВІД ПОДАЧІ ДО OUT</span>
            <h2>Як вода проходить через систему — від поливу до дренажу</h2>
          </div>
          <p>
            Поливна лінія подає розчин у субстрат, конструкція горщика відводить надлишок води й залишає доступ повітря, а зібраний дренаж можна направити в жолоб або лізиметр для вимірювання.
          </p>
        </div>

        <div class="interfaces-flow">
          <article>
            <span class="interfaces-no">01</span>
            <div class="interfaces-icon">IN</div>
            <h3>Поливна труба залишається на місці</h3>
            <p>U-пази або кліпси утримують поливну трубу в однаковому положенні вздовж ряду, щоб вона не зміщувалась під час роботи.</p>
            <ul>
              <li>U-пази утримують трубу на краю контейнера;</li>
              <li>є моделі з пазами під трубу 16 або 20 мм;</li>
              <li>кліпси фіксують шланг і допомагають прибрати мікротрубку із зони проходу.</li>
            </ul>
          </article>
          <div class="interfaces-arrow">→</div>
          <article>
            <span class="interfaces-no">02</span>
            <div class="interfaces-icon">ROOT</div>
            <h3>Вода відходить, повітря заходить знизу</h3>
            <p>Форма дна спрямовує зайву воду до дренажних отворів, а отвори в основі та зазор під горщиком залишають доступ повітря до нижньої частини субстрату.</p>
            <ul>
              <li>зайва вода відходить до дренажних отворів;</li>
              <li>центральні отвори залишають доступ повітря;</li>
              <li>зазор під горщиком не дає перекривати нижні отвори.</li>
            </ul>
          </article>
          <div class="interfaces-arrow">→</div>
          <article>
            <span class="interfaces-no">03</span>
            <div class="interfaces-icon">OUT</div>
            <h3>Надлишок води виходить з контейнера</h3>
            <p>У звичайному горщику стік виходить під контейнер. У моделях зі збором дренажу його можна спрямувати в жолоб або окрему лінію.</p>
            <ul>
              <li>менше застійної води під контейнером;</li>
              <li>можливий централізований відвід із тунелю;</li>
              <li>дренаж можна зібрати для контролю або повторного відведення.</li>
            </ul>
          </article>
          <div class="interfaces-arrow">→</div>
          <article>
            <span class="interfaces-no">04</span>
            <div class="interfaces-icon">QC</div>
            <h3>Контроль поливу й дренажу</h3>
            <p>Лізиметр збирає стік безпосередньо під горщиком і допомагає отримати чистішу пробу для контролю поливу та живлення.</p>
            <ul>
              <li>порівняння поданого розчину та дренажу;</li>
              <li>об’єм дренажу;</li>
              <li>pH та EC вимірюються зовнішніми приладами.</li>
            </ul>
          </article>
        </div>

        <div class="interfaces-detail-grid">
          <article class="interfaces-detail-card">
            <span>HOSE CLIP</span>
            <h3>Одна кліпса утримує поливну трубу й допоміжні елементи</h3>
            <p>Кліпса PlantLogic підтримує труби 14–16 та 17–22 мм, фіксує поливний шланг і дріт шпалери. Поливну лінію можна тримати ближче до контейнера та зменшити вільну довжину мікротрубки.</p>
          </article>
          <article class="interfaces-detail-card">
            <span>LYSIMETER KIT</span>
            <h3>Як перевіряти полив і дренаж</h3>
            <p>Лізиметри доступні у двох розмірах: приблизно 22 × 22 та 31,6 × 31,6 см. Ємності для поливу й дренажу дають змогу порівнювати кількість поданої та відведеної води.</p>
          </article>
          <article class="interfaces-detail-card">
            <span>DESIGN PRINCIPLE</span>
            <h3>Результат залежить не лише від горщика</h3>
            <p>Конструкція допомагає відводити зайву воду й забезпечувати доступ повітря. Але режим поливу, pH, EC та властивості субстрату залишаються не менш важливими.</p>
          </article>
        </div>
      </div>
    `;
    target.after(section);
    return true;
  };

  const makeMonitoringDeep = () => {
    if (document.querySelector("#monitoring-engineering") || document.querySelector("#lysimeter[data-plantlogic-quality=\"v1\"]")) return true;
    const target = document.querySelector("#lysimeter");
    if (!target) return false;

    const section = document.createElement("section");
    section.className = "monitoring-engineering";
    section.id = "monitoring-engineering";
    section.innerHTML = `
      <div class="monitoring-engineering-inner">
        <span class="tech-eyebrow">MEASUREMENT LOOP</span>
        <h2>Полив → коренева зона → дренаж → вимірювання → корекція</h2>
        <div class="monitoring-loop">
          <div><b>01</b><strong>IN</strong><span>вода / живильний розчин</span></div>
          <i>→</i>
          <div><b>02</b><strong>ROOT ZONE</strong><span>вологість, EC, газообмін</span></div>
          <i>→</i>
          <div><b>03</b><strong>OUT</strong><span>дренаж / leachate</span></div>
          <i>→</i>
          <div><b>04</b><strong>MEASURE</strong><span>об’єм, pH, EC зовнішніми приладами</span></div>
        </div>
        <p>
          Сталевий лізиметр PlantLogic призначений для точного збору дренажу: V-подібна геометрія направляє пробу до регульованого виходу, а кришка захищає її від листя, плодів і бруду.
        </p>
      </div>
    `;
    target.after(section);
    return true;
  };

  const makeCropEngineering = () => {
    if (document.querySelector("#crop-engineering") || document.querySelector("#lysimeter[data-plantlogic-quality=\"v1\"]")) return true;
    const target = document.querySelector("#monitoring-engineering") || document.querySelector("#strawberry") || document.querySelector("#lysimeter");
    if (!target) return false;

    const section = document.createElement("section");
    section.className = "crop-engineering section";
    section.id = "crop-engineering";
    section.innerHTML = `
      <div class="wrap">
        <div class="crop-engineering-head">
          <span class="tech-eyebrow">CROP-SPECIFIC ENGINEERING</span>
          <h2>Технології вирощування за культурами</h2>
        </div>
        <div class="crop-engineering-grid">
          <article>
            <span>01 / ЛОХИНА</span>
            <h3>Лохина в контейнерах: 20–40 л, круглі, квадратні, U-пази та Zephyr V2</h3>
            <p>Пріоритет — стабільний водно-повітряний режим у великому об’ємі субстрату, керований дренаж і зручне розміщення поливних магістралей.</p>
            <ul>
              <li>пірамідальне дно;</li>
              <li>центральна аерація;</li>
              <li>30–70 мм ніжки;</li>
              <li>U-пази та кліпси для труби.</li>
            </ul>
          </article>
          <article>
            <span>02 / МАЛИНА + ОЖИНА</span>
            <h3>Малина та ожина в контейнерах: виробничий цикл і Long Cane</h3>
            <p>Для Long Cane важливі коренева зона, холодне зберігання, стабілізація високих пагонів, полив і швидке перевалювання.</p>
            <ul>
              <li>4.7 л → 7 л для послідовного перевалювання;</li>
              <li>гачки для фіксації до шпалери;</li>
              <li>опційні 20-мм U-пази;</li>
              <li>висока щільність у cold storage.</li>
            </ul>
          </article>
          <article>
            <span>03 / ПОЛУНИЦЯ</span>
            <h3>Безґрунтове вирощування полуниці: Hi-Grow, жолоби та дренаж</h3>
            <p>Hi-Grow розділяє несучу конструкцію та дренажний контур. Система працює з жолобами або субстратними плитами в настільній чи підвісній конфігурації, зі збором дренажу або без нього.</p>
            <ul>
              <li>менша металоємність несучої системи;</li>
              <li>окремий контроль відведення дренажу;</li>
              <li>підтримка inline drippers або drip stakes;</li>
              <li>модульність конфігурації.</li>
            </ul>
          </article>
          <article>
            <span>04 / ОВОЧІ</span>
            <h3>Безґрунтове вирощування овочів: горщики, мішки, плити та збір дренажу</h3>
            <p>Для овочевих культур використовуються жорсткі контейнери, мішки та субстратні плити, основи й системи збору дренажу — залежно від технології вирощування.</p>
            <ul>
              <li>17 л drainage collection для овочів/полуниці;</li>
              <li>перекривні ручки для щільності вздовж ряду;</li>
              <li>відрив коренів від стоку;</li>
              <li>контрольований вихід дренажу.</li>
            </ul>
          </article>
        </div>
      </div>
    `;
    target.after(section);
    return true;
  };

  const makeSourceNote = () => {
    if (document.querySelector("#technical-source-note")) return true;
    const target = document.querySelector("#crop-engineering");
    if (!target) return false;
    const note = document.createElement("div");
    note.className = "technical-source-note wrap";
    note.id = "technical-source-note";
    note.innerHTML = `
      <strong>Технічні матеріали</strong>
      <p>Характеристики, креслення та схеми зібрані в одному місці для порівняння конструкцій і застосування. Вибір конкретної моделі залежить від культури, субстрату, схеми поливу, поверхні встановлення та потрібного рівня контролю дренажу.</p>
    `;
    target.after(note);
    return true;
  };

  const run = () => {
    removeMarketBridge();
    rewriteHero();
    rewriteNavigation();
    rewriteOffer();
    makeTechnicalCore();
    makeRootZone();
    makeGeometry();
    makeFamilyEngineering();
    rewriteFormatExamples();
    makeZephyrDeep();
    makeDrainageDeep();
    makeSystemInterfaces();
    makeMonitoringDeep();
    makeCropEngineering();
  };

  const boot = () => {
    run();
    [240, 720, 1600, 3200].forEach((delay) => setTimeout(run, delay));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
