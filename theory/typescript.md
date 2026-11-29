# Advanced TypeScript

## Generics, ограничения и базовые операции над типами

**Определение.** Generics связывают типы входа, выхода и аргументов. Generic Constraints задают свойства, которые реализация вправе использовать.

**Принцип работы.** Компилятор выводит параметры из вызова. TypeScript использует Structural Typing и сравнивает форму значений. `keyof T` формирует тип допустимых ключей, `typeof value` в позиции типа переносит статический тип значения, `T[K]` читает тип свойства.

**Пример кода.**

```ts
function findById<T extends { id: string }>(items: readonly T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

const sortOptions = { newest: 'date', cheapest: 'price' } as const;
type SortOption = keyof typeof sortOptions;
type SortField = (typeof sortOptions)[SortOption];
```

**Типичные ошибки.** Вводить generic, который ничего не связывает, терять точный тип возвращаемого элемента или полагаться на статический тип для проверки данных из сети.

**Вопросы на собеседовании.** Чем отличаются `<T extends Item>` и аргумент типа `Item`? Как влияет `as const` на вывод литеральных типов?

**Практическое применение.** Типизированные таблицы, коллекции и переиспользуемые библиотеки компонентов.

**Статус изучения.** Требует повторения. [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)

## Utility Types, Mapped Types, Conditional Types и infer

**Определение.** Mapped Types преобразуют набор свойств. Conditional Types выбирают тип в зависимости от отношения совместимости. `infer` позволяет извлечь часть совпавшей структуры.

**Принцип работы.** `Partial`, `Pick`, `Omit` и `Readonly` задают преобразования формы объекта. Для `T extends U ? X : Y` условие распределяется по union, когда `T` используется как отдельный параметр типа слева от `extends`. Обёртка `[T] extends [U]` проверяет union целиком.

**Пример кода.**

```ts
type NullableFields<T> = { [K in keyof T]: T[K] | null };
type ElementOf<T> = T extends readonly (infer Item)[] ? Item : never;

type Values = ElementOf<readonly string[] | readonly number[]>;
type Draft = NullableFields<{ title: string; quantity: number }>;
```

**Типичные ошибки.** Путать необязательное поле с полем, значение которого может быть `null`. Ожидать, что `Readonly` заморозит объект в runtime.

**Вопросы на собеседовании.** Как получить элемент массива через `infer`? Когда распределение по union полезно?

**Практическое применение.** Преобразование DTO, конфигураций и публичных интерфейсов.

**Статус изучения.** Требует повторения. [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) · [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)

## Narrowing, Discriminated Unions и Function Overloads

**Определение.** Narrowing уточняет тип после проверки значения. Discriminated Union задаёт варианты с общим полем-дискриминатором. Overloads описывают несколько форм вызова одной функции.

**Принцип работы.** Начинай с `unknown` для внешних значений и проверяй данные в runtime. Type Guard может сузить тип по результату проверки. `never` в ветке `switch` помогает проверить полноту обработки вариантов. Внешним вызовам доступны сигнатуры перегрузок.

**Пример кода.**

```ts
type Selection = { kind: 'one'; id: string } | { kind: 'many'; ids: string[] };

function count(selection: Selection): number {
  switch (selection.kind) {
    case 'one': return 1;
    case 'many': return selection.ids.length;
    default: {
      const unhandled: never = selection;
      return unhandled;
    }
  }
}

function isString(value: unknown): value is string {
  return typeof value === 'string';
}
```

**Типичные ошибки.** Указывать Type Guard сильнее фактической проверки. Забывать, что `any` отключает значительную часть проверок. Добавлять перегрузки, когда union входов и общий выход описывают контракт достаточно точно.

**Вопросы на собеседовании.** Чем отличаются `unknown`, `any` и `never`? Где перегрузка сохраняет зависимость результата от аргумента?

**Практическое применение.** Состояния UI, декодирование внешних данных, API библиотек.

**Статус изучения.** Требует повторения. [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html#function-overloads)
