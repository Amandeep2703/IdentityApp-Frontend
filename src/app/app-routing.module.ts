import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { NotFoundComponent } from './shared/components/errors/not-found/not-found.component';
import { PlayComponent } from './components/play/play.component';

const routes: Routes = [
  {path:"", redirectTo: "home", pathMatch: 'full'},
  //implementing the lazy loading
  {path:'account', loadChildren: () => import('./account/account.module').then(module => module.AccountModule)},
  {path : "home", component: HomeComponent},
  {path : "play", component: PlayComponent},
  {path:"not-found", component:NotFoundComponent},
  {path:"**", component:NotFoundComponent, pathMatch : 'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
