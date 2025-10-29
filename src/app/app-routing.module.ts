import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './cards/welcome/welcome.component';
import { BiryaniComponent } from './cards/biryani/biryani.component';
import { ProductdetailComponent } from './cards/productdetail/productdetail.component';
import { PagenotComponent } from './cards/pagenot/pagenot.component';

const routes: Routes = [

{path:'',component:WelcomeComponent},
{path:'biryani',component:BiryaniComponent},
{ path: 'productdetail/:name', component: ProductdetailComponent },
{path:'**',component:PagenotComponent}


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
