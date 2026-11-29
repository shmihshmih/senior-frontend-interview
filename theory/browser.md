# Browser APIs

## Rendering и планирование работы

**Определение.** Rendering преобразует DOM и стили в изображение. `requestAnimationFrame` планирует callback перед очередной возможностью отрисовки.

**Принцип работы.** В браузере JavaScript, обработка взаимодействий и часть rendering работы делят главный поток. Длинная задача удерживает поток. При работе с Layout группируй чтения геометрии и записи стилей.

**Пример кода.**

```js
const availableWidth = panel.getBoundingClientRect().width;
requestAnimationFrame(() => {
  panel.style.setProperty('--observed-width', String(availableWidth) + 'px');
});
```

**Типичные ошибки.** Перемежать чтения геометрии и записи стилей внутри цикла. Выполнять большую синхронную работу прямо в обработчике ввода.

**Вопросы на собеседовании.** Как long task влияет на пользовательский ввод? В какой части UI помогает `requestAnimationFrame`?

**Практическое применение.** Анимации, прокрутка, измерения интерфейса и Chrome DevTools Performance. [Конспект Web Performance](performance.md)

**Статус изучения.** Требует повторения в связке с Web Performance.

## Web Workers, Service Workers и PWA

**Определение.** Web Worker выполняет JS вне главного потока страницы. Service Worker работает между контролируемыми страницами и сетью. PWA использует возможности веб-платформы для сценариев приложения, включая установку и работу с сетью по мере доступности.

**Принцип работы.** Dedicated Worker обменивается сообщениями через `postMessage` и не имеет прямого доступа к DOM страницы. Service Worker запускается для событий, проходит lifecycle регистрации, установки и активации. Управление кешем и стратегия обновления проектируются отдельно от UI.

**Пример кода.** Страница передаёт Worker данные для вычисления.

```js
const worker = new Worker(new URL('./statistics-worker.js', import.meta.url), { type: 'module' });
worker.addEventListener('message', ({ data }) => {
  renderReport(data);
  worker.terminate();
}, { once: true });
worker.postMessage({ samples: [10, 20, 30] });
```

**Типичные ошибки.** Рассчитывать на DOM из Worker. Игнорировать стоимость передачи больших данных. Кешировать персональные запросы без контроля пользовательской сессии и очистки.

**Вопросы на собеседовании.** Когда использовать переносимый буфер? Как новая версия Service Worker начинает контролировать страницу?

**Практическое применение.** Обработка файлов, тяжёлые вычисления, различимое состояние offline и кеширование публичной статики.

**Статус изучения.** Полноценная диагностика предстоит. [HTML Workers](https://html.spec.whatwg.org/multipage/workers.html) · [Service Workers](https://w3c.github.io/ServiceWorker/)
