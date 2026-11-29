# Web Security

## XSS, безопасный вывод, CSP и Angular

**Определение.** XSS приводит к исполнению нежелательного кода в контексте приложения. Content Security Policy (CSP) ограничивает источники и способы загрузки ресурсов.

**Принцип работы.** Выводи пользовательские данные через текстовые bindings. При работе с HTML, URL и другими контекстами применяй подходящие механизмы Angular. `DomSanitizer.bypassSecurityTrust*` помечает значение доверенным и отключает встроенную проверку в соответствующем контексте. CSP добавляет независимый уровень защиты.

**Пример кода.** Angular интерполирует имя как текст.

```html
<p>{{ displayName }}</p>
```

**Типичные ошибки.** Вставлять внешние данные через прямой DOM API. Доверять строке по признаку того, что она пришла с внутреннего API. Полагаться только на CSP.

**Вопросы на собеседовании.** Что гарантирует интерполяция Angular? Какие проверки нужно выполнить перед добавлением CSP?

**Практическое применение.** Комментарии, пользовательские профили, ссылки и отображение rich text по проверенной политике.

**Статус изучения.** Требует повторения. [Angular Security](https://angular.dev/best-practices/security)

## CSRF, CORS и сессия

**Определение.** CSRF касается запросов с автоматически приложенными учётными данными. CORS определяет условия доступа браузерного JavaScript к cross-origin ответам. Preflight — предварительная проверка разрешений браузером через `OPTIONS`, когда она требуется.

**Принцип работы.** Backend проверяет права пользователя и применяет CSRF-защиту для запросов, меняющих состояние. `HttpOnly` скрывает cookie от JavaScript. `Secure` ограничивает отправку защищённым транспортом, `SameSite` регулирует отправку в cross-site сценариях. Для cross-origin запросов с credentials явно указывай разрешённые origins.

**Пример кода.** Заголовок cookie для host-only сессии. Значение в примере — placeholder.

```http
Set-Cookie: __Host-session=<opaque-id>; Path=/; Secure; HttpOnly; SameSite=Lax
```

**Типичные ошибки.** Полагаться на CORS для авторизации или CSRF-защиты. Путать origin и site. Хранить долгоживущие токены в доступном JavaScript хранилище без оценки последствий.

**Вопросы на собеседовании.** Когда происходит Preflight? Чем CSRF-защита отличается от политики CORS? Какие свойства сессии обеспечивает каждый атрибут cookie?

**Практическое применение.** Авторизация в личном кабинете и работа UI с API на отдельном origin.

**Статус изучения.** Требует повторения. [Fetch Standard](https://fetch.spec.whatwg.org/#http-cors-protocol) · [OWASP CSRF Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)

## OAuth 2.0, OpenID Connect и PKCE

**Определение.** OAuth 2.0 описывает делегированный доступ. OpenID Connect (OIDC) добавляет идентификацию пользователя. PKCE связывает выдачу authorization code с его последующим обменом.

**Принцип работы.** В Authorization Code Flow клиент передаёт challenge, полученный из случайного verifier. При обмене код сопровождается verifier. OIDC использует ID token для клиента, API принимает предусмотренный для него access token. Библиотека клиента и backend применяют протокольные проверки согласно своим ролям.

**Пример кода.** Подготовка challenge из заранее сгенерированного verifier, формат которого соответствует PKCE.

```js
const bytes = new TextEncoder().encode(verifier);
const hash = await crypto.subtle.digest('SHA-256', bytes);
const challenge = btoa(String.fromCharCode(...new Uint8Array(hash)))
  .replaceAll('+', '-')
  .replaceAll('/', '_')
  .replace(/=+$/, '');
```

**Типичные ошибки.** Путать ID token и access token. Рассчитывать на сохранение client secret в публичном SPA. Смешивать обновление токенов и авторизацию API.

**Вопросы на собеседовании.** Что даёт PKCE? Какие проверки нужны клиенту и API? Когда уместна сессия через BFF?

**Практическое применение.** Интеграция Identity Provider, проектирование сессий и безопасное обновление токенов.

**Статус изучения.** Требует повторения. [OAuth 2.0 Security BCP](https://www.rfc-editor.org/rfc/rfc9700.html) · [PKCE](https://www.rfc-editor.org/rfc/rfc7636.html) · [OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html)
