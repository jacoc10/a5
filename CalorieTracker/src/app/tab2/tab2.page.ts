import { Component } from '@angular/core';
import { IonModal, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonInput } from '@ionic/angular';
import { Food } from '../services/food';
import { header } from '../explore-container/header';
import { CalorieLog } from '../data/calorie-log';
import { FormsModule } from '@angular/forms';
import { DailyLog } from '../data/daily-log';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [IonModal, IonHeader, IonToolbar, IonTitle, IonContent, header, IonButton, IonInput, FormsModule],
})
export class Tab2Page {
  public todayLog: DailyLog = this.foodservice.getToday();
  public foodName = '';
  public calories: number | null = null;
  constructor(private foodservice: Food) {}

  get progress() {
    if (this.todayLog == null) {return;}
    return (this.todayLog.CalorieCount/this.foodservice.getGoal) * 100;
  }

  async confirm(modal: IonModal) {
    if (this.calories == null) {return;}
    await this.foodservice.ready;
    const log = new CalorieLog(this.calories, this.foodName);
    await this.foodservice.recordcalories(log);
    this.todayLog = this.foodservice.getToday();
    await modal.dismiss();
  }

  resetInput() {
    this.calories = null;
    this.foodName = ''
  }
}
