# JavaScript

## Event Loop, Promise и async/await

**Определение.** Call Stack содержит текущие вызовы. Event Loop координирует задачи и точки обработки microtasks. Promise представляет будущее выполнение или отказ.

**Принцип работы.** В браузере код текущей задачи выполняется синхронно. На microtask checkpoint выполняются ожидающие microtasks, включая добавленные при обработке. Продолжения `then` и `await` запускаются через Promise jobs. Таймер планирует задачу после истечения задержки. Правила очередей Node.js зависят от host, в том числе от работы `process.nextTick`.

**Пример кода.**

```js
console.log('script');
setTimeout(() => console.log('timer'), 0);
queueMicrotask(() => console.log('microtask'));
console.log('end');
// script → end → microtask → timer
```

**Типичные ошибки.** Считать задержку таймера сроком фактического вызова, забывать обработать rejection или ждать отмены остальных операций после отказа `Promise.all`.

**Вопросы на собеседовании.** Что будет с microtask, добавленной из другой microtask? Чем различаются результаты `Promise.all` и `Promise.allSettled`?

**Практическое применение.** Планирование работы в UI, координация запросов и обработка частичных отказов.

**Статус изучения.** Требует повторения. [HTML Event Loop](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops) · [ECMAScript Promise](https://tc39.es/ecma262/2025/multipage/control-abstraction-objects.html#sec-promise-objects)

## Lexical Environment, Closures и Garbage Collection

**Определение.** Lexical Environment связывает имена с доступными значениями. Closure сохраняет доступ к окружению функции. Garbage Collection освобождает недостижимые объекты.

**Принцип работы.** Область видимости задаётся местом объявления. В цикле с `let` отдельные итерации получают свои bindings. Пока доступная функция ссылается на значение из окружения, оно может оставаться достижимым. WeakMap с объектом в качестве ключа позволяет связать данные с идентичностью ключа без удержания ключа самой коллекцией.

**Пример кода.**

```js
function createIdGenerator() {
  let lastId = 0;
  return () => ++lastId;
}

const nextId = createIdGenerator();
console.log(nextId(), nextId()); // 1, 2
```

**Типичные ошибки.** Сохранять ссылки из ненужных слушателей и таймеров. Путать Lexical Environment и значение `this`. Предполагать точное время освобождения объекта.

**Вопросы на собеседовании.** Почему колбэки цикла с `var` могут увидеть одно значение? Когда уместен WeakMap?

**Практическое применение.** Очистка подписок, локальное состояние функции и метаданные объектов.

**Статус изучения.** Требует повторения.

## Сравнение объектов и копирование

**Определение.** Обычное сравнение объектов через `===` проверяет identity. Shallow Copy копирует верхний уровень. Deep Copy копирует поддерживаемый объектный граф.

**Принцип работы.** Spread сохраняет ссылки на вложенные значения. `structuredClone` поддерживает циклы и многие встроенные типы, например `Map`. Функции и DOM nodes не клонируются этим механизмом.

**Пример кода.**

```js
const original = { preferences: { theme: 'light' } };
const shallow = { ...original };
const deep = structuredClone(original);

console.log(shallow.preferences === original.preferences); // true
console.log(deep.preferences === original.preferences); // false
```

**Типичные ошибки.** Случайно мутировать общую ветвь. Применять JSON-сериализацию как универсальное копирование, теряя типы и неподдерживаемые значения.

**Вопросы на собеседовании.** Когда нужно сохранить ссылки неизменённых ветвей? Чем `Object.is` отличается от `===` для `NaN` и нулей?

**Практическое применение.** Иммутабельные обновления состояния и безопасные снимки данных для редактирования.

**Статус изучения.** Требует повторения. [Structured cloning](https://html.spec.whatwg.org/multipage/structured-data.html#structured-cloning)
