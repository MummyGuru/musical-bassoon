// Задание 2. Карточка предмета
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  subject = 'Веб-разработка HTML и CSS';
  teacher = 'Скороходов Иван Витальевич';

  showTopics = signal(false);

  toggleTopics() {
    // переключаем сигнал
    this.showTopics.update(value => !value);
  }
}
