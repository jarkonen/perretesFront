import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { PerroService } from './perro.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {
  perros: WritableSignal<any[]> = signal([]);
  nuevoPerro = { nombre: '', raza: '', edad: 0 };
  editando = false;
  idEditando: number | null = null;

  constructor(private perroService: PerroService) {}

  ngOnInit(): void {
    this.cargarPerros();
  }

  cargarPerros(): void {
    console.log('Intentando cargar lista de perros...');
    this.perroService.getPerros().subscribe({
      next: (data) => {
        console.log('Perros recibidos:', data);
        this.perros.set(data);
      },
      error: (err) => {
        console.error('Error al cargar los perros:', err);
      }
    });
  }

  guardarPerro(): void {
    if (this.editando && this.idEditando !== null) {
      this.perroService.updatePerro(this.idEditando, this.nuevoPerro).subscribe({
        next: () => {
          this.resetForm();
          this.cargarPerros();
        }
      });
    } else {
      this.perroService.savePerro(this.nuevoPerro).subscribe({
        next: () => {
          this.resetForm();
          this.cargarPerros();
        }
      });
    }
  }

  eliminarPerro(id: number | undefined): void {
    if (id && confirm('¿Estás seguro de que quieres eliminar este perro?')) {
      this.perroService.deletePerro(id).subscribe({
        next: () => {
          this.cargarPerros();
        }
      });
    }
  }

  prepararEdicion(perro: any): void {
    this.editando = true;
    this.idEditando = perro.id;
    this.nuevoPerro = { ...perro };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  resetForm(): void {
    this.editando = false;
    this.idEditando = null;
    this.nuevoPerro = { nombre: '', raza: '', edad: 0 };
  }
}
