import { Component } from '@angular/core';

@Component({
  selector: 'app-time-control',
  standalone: true,
  template: `
    <fieldset>
      <legend>Время доставки</legend>
      <label>
        Часы
        <select>
          <option value="">Выбрать часы</option>
        </select>
      </label>
      <label>
        Минуты
        <select>
          <option value="">Выбрать минуты</option>
        </select>
      </label>
    </fieldset>
  `,
})
export class TimeControlComponent {}
