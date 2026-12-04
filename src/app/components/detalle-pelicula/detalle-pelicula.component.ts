import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  ModalController, IonHeader, IonToolbar, IonTitle, 
  IonButtons, IonButton, IonContent, IonBadge 
} from '@ionic/angular';
import { Pelicula } from '../../interfaces/pelicula';

@Component({
  selector: 'app-detalle-pelicula',
  templateUrl: './detalle-pelicula.component.html',
  styleUrls: ['./detalle-pelicula.component.scss'],
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonBadge]
})
export class DetallePeliculaComponent {
  @Input() pelicula!: Pelicula;

  constructor(private modalController: ModalController) {}

  cerrar() {
    this.modalController.dismiss(null, 'cancel');
  }

  alternarAlquiler() {
    this.pelicula.alquilada = !this.pelicula.alquilada;
    this.modalController.dismiss({ actualizada: true }, 'confirm');
  }
}