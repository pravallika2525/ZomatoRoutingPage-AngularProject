import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Zomato } from 'src/app/models/zomato';
import { ZomatosService } from 'src/app/service/zomatos.service';

@Component({
  selector: 'app-biryani',
  templateUrl: './biryani.component.html',
  styleUrls: ['./biryani.component.css']
})
export class BiryaniComponent {
   zomato:Zomato[]=[];
constructor(private service:ZomatosService,private rout:Router){}
ngOnInit():void{
this.service.getall().subscribe(data=>this.zomato=data);
}
getdata(name:String){
this.rout.navigate(['productdetail',name]);
}
}
