import { Component, output } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface ContactPayload {
  name: string;
  needReply: boolean;
  email: string;
  topics: string[];
}

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>Имя <input formControlName="name" /></label>
      <label><input type="checkbox" formControlName="needReply" /> Нужен ответ</label>
      <label>Email <input type="email" formControlName="email" /></label>
      @if (form.hasError('replyEmail')) {
        <p role="alert">Укажи корректный email</p>
      }
      <fieldset formArrayName="topics">
        <legend>Темы</legend>
        @for (topic of form.controls.topics.controls; track topic; let index = $index) {
          <label>Тема {{ index + 1 }} <input [formControlName]="index" /></label>
          <button type="button" (click)="removeTopic(index)">Удалить тему {{ index + 1 }}</button>
        }
        <button type="button" (click)="addTopic()">Добавить тему</button>
      </fieldset>
      <button type="submit" [disabled]="form.invalid">Отправить</button>
    </form>
  `,
})
export class ContactFormComponent {
  readonly submitted = output<ContactPayload>();

  readonly form = new FormGroup(
    {
      name: new FormControl('', { nonNullable: true, validators: Validators.required }),
      needReply: new FormControl(false, { nonNullable: true }),
      email: new FormControl('', { nonNullable: true }),
      topics: new FormArray([this.newTopic()]),
    },
    {
      validators: group => {
        const email = group.get('email');
        if (!group.get('needReply')?.value || !email) return null;
        return Validators.required(email) || Validators.email(email) ? { replyEmail: true } : null;
      },
    },
  );

  addTopic(): void {
    this.form.controls.topics.push(this.newTopic());
  }

  removeTopic(index: number): void {
    if (this.form.controls.topics.length > 1) this.form.controls.topics.removeAt(index);
  }

  submit(): void {
    if (this.form.valid) this.submitted.emit(this.form.getRawValue());
  }

  private newTopic(): FormControl<string> {
    return new FormControl('', { nonNullable: true, validators: Validators.required });
  }
}
