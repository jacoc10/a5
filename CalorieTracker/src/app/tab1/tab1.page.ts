import { Component } from '@angular/core';
import { IonInput, IonButton, IonModal, IonCardTitle, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Food } from '../services/food';
import { header } from '../explore-container/header';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonInput, IonButton, IonModal, FormsModule, IonCardTitle, IonHeader, IonToolbar, IonTitle, IonContent, header],
})
export class Tab1Page {
  newGoal: null | number = null;
  constructor(public foodservice: Food) {}

  async confirm(modal: IonModal) {
    if (this.newGoal == null) {return;}
    await this.foodservice.setGoal(this.newGoal);
    await modal.dismiss();
  }

  resetInput(){
    this.newGoal = this.foodservice.getGoal;
  }
}
