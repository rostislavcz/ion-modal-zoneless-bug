import { Component, OnInit } from '@angular/core';
import {IonContent, IonModal} from '@ionic/angular/standalone';

@Component({
    selector: 'app-modal',
    templateUrl: './modal.component.html',
    styleUrls: ['./modal.component.scss'],
    imports: [
        IonContent,
        IonModal
    ]
})
export class ModalComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
