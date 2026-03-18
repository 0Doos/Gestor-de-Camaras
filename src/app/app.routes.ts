import { Routes } from '@angular/router';
import { Catalogo } from './components/catalogo/catalogo';
import { AgregarCamaras } from './components/agregar-camaras/agregar-camaras';
import { DetalleCamaras } from './components/detalle-camaras/detalle-camaras';

export const routes: Routes = [
    {
        path:'',component:Catalogo
    },
    {
        path:'agregar',component:AgregarCamaras
    },
    {
        path:'detalle/:id',component:DetalleCamaras
    },
    {
        path:'**',redirectTo:('')
    }
];
