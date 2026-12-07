import { Component, input, } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { fastFoodOutline } from 'ionicons/icons';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrls: ['./header.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonIcon],
})
export class header {
  constructor() { addIcons({fastFoodOutline})}
}
