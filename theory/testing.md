# Testing и Angular Testing

## Границы теста, doubles и проверяемое поведение

**Определение.** Unit test проверяет ограниченную часть поведения. Integration test проверяет взаимодействие частей. E2E test проходит пользовательский сценарий через приложение.

**Принцип работы.** Stub даёт контролируемый ответ, Spy записывает наблюдения, Mock подменяет зависимость и может задавать ожидания. Для каждой проверки готовь вход, выполняй действие и проверяй результат. Coverage показывает выполненные строки и ветви. Качество проверок оценивается отдельно.

**Пример кода.**

```js
test('keeps the original price when discounts are disabled', () => {
  const pricing = createPricing({ discountsEnabled: () => false });
  assert.equal(pricing.total(1000), 1000);
});
```

**Типичные ошибки.** Проверять внутренние вызовы без требования к ним, полагаться на случайные данные или глобальное состояние. Выносить каждый частный сценарий в медленный E2E.

**Вопросы на собеседовании.** Где достаточно Unit test? Как найти ветвь, исполненную без полезного assertion?

**Практическое применение.** Регрессии работы скидок, правил корзины и форматирования.

**Статус изучения.** Общие принципы пройдены в диагностике. Применение закрепляется практикой.

## TestBed, ComponentFixture и HTTP-тесты

**Определение.** TestBed настраивает Angular-окружение и Dependency Injection. ComponentFixture даёт доступ к компоненту, DOM и синхронизации. HttpTestingController перехватывает запросы через тестовый backend.

**Принцип работы.** Добавь standalone-компонент в `imports`, передай тестовые зависимости через `providers`, установи input через `fixture.componentRef.setInput()` и синхронизируй DOM подходящим способом. Для HTTP сначала подключи `provideHttpClient()`, затем `provideHttpClientTesting()`. Запусти код, ожидай запрос, передай ответ через `flush()`, проверь результат и вызови `verify()`.

**Пример кода.** В тесте Angular-сервиса ожидаются импорты из `@angular/core/testing`, `@angular/common/http`, `@angular/common/http/testing` и RxJS.

```ts
TestBed.configureTestingModule({
  providers: [provideHttpClient(), provideHttpClientTesting()],
});

const client = TestBed.inject(HttpClient);
const http = TestBed.inject(HttpTestingController);
const response = firstValueFrom(client.get<{ ready: boolean }>('/api/status'));

const request = http.expectOne({ method: 'GET', url: '/api/status' });
request.flush({ ready: true });
expect(await response).toEqual({ ready: true });
http.verify();
```

**Типичные ошибки.** Ожидать холодный HTTP-запрос до подписки. Подменять провайдер в другом инжекторе. Сравнивать DOM до завершения необходимого change detection.

**Вопросы на собеседовании.** Когда проверять HTTP на уровне backend? Как подменить провайдер уровня компонента? Как проверить ошибку API?

**Практическое применение.** Реакции на ввод, зависимости standalone-компонентов и обработчики ошибок при вызове API.

**Статус изучения.** Требует повторения. [Angular component testing](https://angular.dev/guide/testing/components-scenarios) · [Angular HTTP testing](https://angular.dev/guide/http/testing)

## Асинхронность и Marble Testing

**Определение.** Fake timers и TestScheduler дают управление временем в тесте. Marble Testing описывает время, значения и подписки компактными строками.

**Принцип работы.** В окружении Angular с подходящим Zone.js runner `fakeAsync` даёт синхронный контроль над таймерами через `tick` и очередью microtasks через `flushMicrotasks`. `waitForAsync` отслеживает асинхронность теста через зону. Для runner с другими механизмами используй его fake timers и обычный `await`. RxJS `TestScheduler.run` виртуализирует время операторов, использующих RxJS schedulers.

**Пример кода.**

```ts
import { map } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

const scheduler = new TestScheduler((actual, expected) => {
  expect(actual).toEqual(expected);
});

scheduler.run(({ cold, expectObservable }) => {
  const score$ = cold('a-b-|', { a: 1, b: 2 });
  expectObservable(score$.pipe(map((score) => score * 2)))
    .toBe('a-b-|', { a: 2, b: 4 });
});
```

**Типичные ошибки.** Ждать реальный таймер, оставлять активную подписку между тестами, ожидать виртуализации Promise через TestScheduler, смешивать несовместимые fake timers.

**Вопросы на собеседовании.** Чем отличается `tick()` от `flushMicrotasks()`? Как проверить, что подписка снята при отмене запроса?

**Практическое применение.** Тестирование debounce, повторов, отмены и асинхронных переходов UI.

**Статус изучения.** Требует повторения. [Angular async testing](https://angular.dev/guide/testing/components-scenarios) · [RxJS Marble Testing](https://rxjs.dev/guide/testing/marble-testing)
