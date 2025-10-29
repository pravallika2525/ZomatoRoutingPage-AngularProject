import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import{HttpClientModule} from '@angular/common/http'

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BiryaniComponent } from './cards/biryani/biryani.component';
import { ProductdetailComponent } from './cards/productdetail/productdetail.component';
import { WelcomeComponent } from './cards/welcome/welcome.component';
import { PagenotComponent } from './cards/pagenot/pagenot.component';

@NgModule({
  declarations: [
    AppComponent,
    BiryaniComponent,
    ProductdetailComponent,
    WelcomeComponent,
    PagenotComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
