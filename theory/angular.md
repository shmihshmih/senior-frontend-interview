# Angular

## Change Detection и Signals

**Определение.** Change Detection обновляет представление Angular. `OnPush` позволяет пропускать некоторые поддеревья. Signals хранят значения, чьи чтения Angular может отслеживать.

**Принцип работы.** `OnPush`-компонент проверяется при релевантных событиях, изменении входа, `markForCheck()` и обновлении Signal, прочитанного в шаблоне. `computed` лениво вычисляет производное значение, `effect` синхронизирует реактивные данные с внешней системой. `input()` даёт Signal входа, `output()` объявляет событие, `model()` поддерживает двустороннее связывание. В Zoneless Angular планирование проверок опирается на уведомления фреймворка.

**Пример кода.** Поля standalone-компонента с импортами `input` и `computed`.

```ts
readonly title = input.required<string>();
readonly displayTitle = computed(() => this.title().trim());
```

**Типичные ошибки.** Мутировать объект, сохраняя ссылку входа. Дублировать производное состояние в `effect`, игнорировать cleanup внешнего ресурса, заменять исправление источника обновления вызовами `detectChanges()`.

**Вопросы на собеседовании.** Как UI узнаёт об изменении входа или Signal? Когда использовать `markForCheck()` и `detectChanges()`?

**Практическое применение.** Декомпозиция экранов, производные данные, обновление списков с устойчивыми tracking keys.

**Статус изучения.** Требует повторения. [Signals](https://angular.dev/guide/signals) · [Zoneless](https://angular.dev/guide/zoneless)

## Dependency Injection и RxJS Interop

**Определение.** Dependency Injection разрешает зависимости через инжекторы. InjectionToken представляет токен для интерфейса или значения, доступного в runtime. RxJS Interop связывает Signals и Observable.

**Принцип работы.** Область регистрации определяет доступность и жизненный цикл зависимости. Провайдер компонента может переопределить зависимость в его дереве. `toSignal` подписывается на Observable и предоставляет последнее значение. При необходимости укажи начальное значение. Для императивных подписок применяй `takeUntilDestroyed` в подходящем контексте.

**Пример кода.** Токен конфигурации и провайдер.

```ts
import { InjectionToken } from '@angular/core';

export const PAGE_LIMIT = new InjectionToken<number>('Page limit');
export const catalogProviders = [{ provide: PAGE_LIMIT, useValue: 30 }];
```

**Типичные ошибки.** Создавать новый экземпляр токена в месте чтения. Вызывать `toSignal` повторно для одного потока. Размещать завершение цепочки до higher-order оператора без проверки жизненного цикла внутренней подписки.

**Вопросы на собеседовании.** Как локально переопределить зависимость? Когда предпочтительны Observable и Signal? Когда нужна начальная величина?

**Практическое применение.** Конфигурация feature, подмена зависимостей в тестах, отображение данных Observable в UI.

**Статус изучения.** Требует повторения. [Angular DI](https://angular.dev/guide/di/hierarchical-dependency-injection) · [RxJS Interop](https://angular.dev/ecosystem/rxjs-interop)

## Reactive Forms и ControlValueAccessor

**Определение.** Reactive Forms задаёт модель формы в коде. ControlValueAccessor (CVA) связывает внешний control с пользовательским UI.

**Принцип работы.** `writeValue` переносит значение из формы в UI. `registerOnChange` и `registerOnTouched` дают callbacks для действий пользователя. `setDisabledState` синхронизирует доступность. Для событий и валидации используй контракт control, включая состояние disabled.

**Пример кода.** Создание модели формы.

```ts
import { FormControl, FormGroup, Validators } from '@angular/forms';

const address = new FormGroup({
  city: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  note: new FormControl('', { nonNullable: true }),
});
```

**Типичные ошибки.** Вызывать callback изменения из `writeValue`. Терять отличие touched от dirty. Сравнивать `value` и `getRawValue()` без учёта выключенных полей.

**Вопросы на собеседовании.** Когда нужен CVA? Как синхронизировать disabled и проверять взаимодействие с Reactive Forms?

**Практическое применение.** Составные controls, формы checkout и формы с динамическими группами.

**Статус изучения.** Требует повторения. [Reactive Forms](https://angular.dev/guide/forms/reactive-forms) · [ControlValueAccessor](https://angular.dev/api/forms/ControlValueAccessor)

## Routing, SSR, Hydration и Deferred Loading

**Определение.** Router сопоставляет маршруты с экранами. CSR строит страницу в браузере, SSR формирует HTML на сервере при запросе, SSG генерирует HTML заранее. Hydration связывает клиентское приложение с существующим серверным DOM.

**Принцип работы.** `loadComponent` позволяет загрузить экран по маршруту. Guard управляет навигацией, resolver подготавливает данные до активации маршрута. `@defer` откладывает загрузку поддерживаемых зависимостей шаблона на условиях триггера. При Hydration структура HTML на сервере и клиенте должна быть согласована.

**Пример кода.** Отложенный UI в шаблоне Angular.

```html
@defer (on interaction) {
  <app-order-history />
} @placeholder {
  <button type="button">Показать историю заказов</button>
}
```

**Типичные ошибки.** Читать browser-only API при серверном рендере. Мутировать DOM в обход Angular до Hydration. Использовать клиентский guard как единственную проверку авторизации.

**Вопросы на собеседовании.** Как найти причину Hydration mismatch? Чем отличаются lazy routes и `@defer`? Когда resolver задерживает показ страницы?

**Практическое применение.** Ленивые feature routes, быстрый первый экран и тяжёлые виджеты по запросу.

**Статус изучения.** Требует повторения. [Angular Routing](https://angular.dev/guide/routing) · [Hydration](https://angular.dev/guide/hydration) · [Deferred Loading](https://angular.dev/guide/templates/defer)
