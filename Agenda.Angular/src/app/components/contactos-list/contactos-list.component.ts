import { Component, OnInit, signal } from '@angular/core';
import { Contacto } from '../../models/contacto.model';
import { ContactoService } from '../../services/contacto.service';

/**
 * Componente de presentación que lista los contactos obtenidos del API.
 * Solo visualiza: no permite crear, editar ni eliminar
 * (los datos se cargan vía Postman contra el API).
 */
@Component({
  selector: 'app-contactos-list',
  standalone: false,
  templateUrl: './contactos-list.component.html',
  styleUrl: './contactos-list.component.css'
})
export class ContactosListComponent implements OnInit {
  readonly contactos = signal<Contacto[]>([]);
  readonly cargando = signal<boolean>(true);
  readonly error = signal<string | null>(null);

  constructor(private readonly contactoService: ContactoService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.contactoService.listar().subscribe({
      next: (datos) => {
        this.contactos.set(datos);
        this.cargando.set(false);
      },
      error: (err) => {
        const detalle = err?.error?.error ?? err?.message ?? 'Error desconocido';
        this.error.set(`No se pudo cargar la lista: ${detalle}`);
        this.cargando.set(false);
      }
    });
  }
}
