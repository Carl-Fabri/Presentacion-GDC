import { Routes } from '@angular/router';
import { LayoutComponent as ObservablesLayoutComponent } from './views/observables/layout/layout.component';
import { LayoutComponent as OperatorsLayoutComponent } from './views/operators/layout/layout.component';


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'observables',
        pathMatch: 'full'
    },
    {
        path: 'observables',
        component: ObservablesLayoutComponent
    },
    {
        path: 'operators',
        component: OperatorsLayoutComponent
    },
];
