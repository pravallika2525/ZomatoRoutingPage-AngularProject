import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ZomatosService } from 'src/app/service/zomatos.service';

@Component({
  selector: 'app-productdetail',
  templateUrl: './productdetail.component.html',
  styleUrls: ['./productdetail.component.css']
})
export class ProductdetailComponent {

zomato:any

constructor(private service:ZomatosService,private rout :ActivatedRoute){}

ngOnInit(){
   const name = this.rout.snapshot.paramMap.get('name');
  this.service.getsingleproduct(name!).subscribe(data => this.zomato=data)

}
}
