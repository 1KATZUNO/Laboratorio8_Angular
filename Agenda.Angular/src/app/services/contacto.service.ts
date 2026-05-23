import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Contacto } from '../models/contacto.model';

/**
 * Servicio que consume la API REST de Agenda.
 * Agrega el encabezado X-Api-Key requerido por el middleware de la API.
 */
@Injectable({ providedIn: 'root' })
export class ContactoService {
  private readonly endpoint = `${environment.apiUrl}/api/Contactos`;

  constructor(private readonly http: HttpClient) {}

  /** Obtiene la lista completa de contactos. */
  listar(): Observable<Contacto[]> {
    return this.http.get<Contacto[]>(this.endpoint, {
      headers: this.crearHeaders()
    });
  }

  private crearHeaders(): HttpHeaders {
    return new HttpHeaders({
      'X-Api-Key': environment.apiKey
    });
  }
}
