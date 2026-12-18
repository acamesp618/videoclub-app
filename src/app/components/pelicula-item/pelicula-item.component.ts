import { Component, OnInit, Input, AfterViewInit, OnDestroy, EventEmitter, Output, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { Pelicula } from '../../interfaces/pelicula';
// 1. Importamos los componentes de Ionic que usaremos en el HTML
import { IonCard, IonItem, IonCheckbox, IonLabel, GestureController, Gesture } from '@ionic/angular';
// 2. Importamos CommonModule para poder usar directivas como [class.tachado]
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pelicula-item',
  templateUrl: './pelicula-item.component.html',
  styleUrls: ['./pelicula-item.component.scss'],
  standalone: true, // ¡La línea clave! Le decimos a Angular que este componente es independiente.
  imports: [CommonModule, IonCard, IonItem, IonCheckbox, IonLabel],
})
export class PeliculaItemComponent  implements OnInit, AfterViewInit, OnDestroy {

  @Input() pelicula!: Pelicula;

  //Eventos de salida hacia HomePage
  @Output() onBorrar = new EventEmitter<Pelicula>();
  @Output() onCambiarAlquiler = new EventEmitter<Pelicula>();
  @Output() onVerDetalle = new EventEmitter<Pelicula>();

  @ViewChild('tarjetaPelicula', { read: ElementRef }) tarjeta!: ElementRef;
  private gesture?: Gesture;
  private fueArrastre = false;

  constructor(
    private gestureCtrl: GestureController,
    private cdr: ChangeDetectorRef
  ) { }

  alHacerClic() {
    if (!this.fueArrastre) {
      this.onVerDetalle.emit(this.pelicula);
    }
  }

  mostrarDetalles(){
    console.log('Datos de la tarea:', this.pelicula);
  }

  ngOnInit() {}

  ngAfterViewInit() {
    const el = this.tarjeta.nativeElement;

    this.gesture = this.gestureCtrl.create({
      el: el,
      gestureName: 'deslizar-pelicula',
      direction: 'x', // Solo detecta deslizamiento horizontal
      threshold: 15, // Pixeles minimos para no interferir con el clic ni el scroll
      onMove: (ev) => {
        el.style.transform = `translateX(${ev.deltaX}px) rotate(${ev.deltaX * 0.03}deg)`;
        el.style.opacity = `${Math.max(0.5, 1 - Math.abs(ev.deltaX) / 300)}`;
      },
      onEnd: (ev) => {
        el.style.transition = 'transform 0.25s ease-out, opacity 0.25s ease-out';
        el.style.transform = 'translateX(0px) rotate(0deg)';
        el.style.opacity = '1';

        setTimeout(() => {
          el.style.transition = '';
        }, 250);

        //Deslizar a la derecha: cambiar estado de alquiler
        if (ev.deltaX > 100) {
          this.onCambiarAlquiler.emit(this.pelicula);
          this.cdr.detectChanges();
        }

        //Deslizar a la izquierda: lanzar confirmacion de borrado
        else if (ev.deltaX < -100) {
          this.onBorrar.emit(this.pelicula);
          this.cdr.detectChanges();
        }
      }
    });
    
    this.gesture.enable(true);
  }

  ngOnDestroy() {
    if (this.gesture) {
      this.gesture.destroy();
    }
  }

}
