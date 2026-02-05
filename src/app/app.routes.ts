import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { ElementosSitio } from './pages/elementos-sitio/elementos-sitio';
import { Menu } from './pages/menu/menu';
import { Breadcrumb } from './component/shared/breadcrumb/breadcrumb';
import { MapaSitio } from './pages/mapa-sitio/mapa-sitio';
import { Error404 } from './pages/error-404/error-404';
import { Busqueda } from './pages/busqueda/busqueda';
import { Breadcrumbs } from './pages/breadcrumbs/breadcrumbs';


//definimos el arreglo de rutas
//Analogía: Es como el indice de un libro o el GPS del coche
//Dice: "Si vas a tal dirección, te muestro esta página"
export const routes: Routes = [
    {
        //path: '' significa la ruta raiz(el home )
        path: '',
        component: Inicio,
        pathMatch: 'full'
    },
    {
        path: 'elementos',
        component: ElementosSitio,
    },
    {
        path: 'menu',
        component: Menu,
    },
    {
        path: 'breadcrumbs',
        component: Breadcrumbs,
    },
    {
        path: 'mapa-sitio',
        component: MapaSitio
    },
    {
        path: 'busqueda',
        component: Busqueda,
    },
    {
        path: '**',
        component: Error404,
    }
];
