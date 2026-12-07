import { Component, ChangeDetectionStrategy } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardTitle, IonCardContent } from '@ionic/angular';
import { Food } from '../services/food';
import { header } from '../explore-container/header';
import { DailyLog } from '../data/daily-log';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [IonCard, IonCardTitle, IonCardContent, IonHeader, IonToolbar, IonTitle, IonContent, header],
})
export class Tab3Page {
  public history: DailyLog[] = []
  constructor(private foodservice: Food) {}
  
  async ionViewWillEnter() {
    this.history = this.foodservice.getRecords;
  }
}
