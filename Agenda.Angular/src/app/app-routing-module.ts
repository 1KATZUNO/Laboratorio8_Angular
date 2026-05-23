import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ContactosListComponent } from './components/contactos-list/contactos-list.component';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'contactos' },
  { path: 'contactos', component: ContactosListComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
