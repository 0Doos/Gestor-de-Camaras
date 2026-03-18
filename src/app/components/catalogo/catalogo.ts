import { Component, inject } from '@angular/core';
import { ServiceCamara } from '../../service/service-camara';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-catalogo',
  imports: [RouterLink],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {
  sc=inject(ServiceCamara)
  camaras=toSignal(this.sc.getCamaras(),{initialValue:[]})  
  tipoOrden=''
  cargarCamaras(){
    let arr
    if(this.tipoOrden=='m'){
      arr=[...this.camaras()].filter((a)=>a.type=='Mirrorless')
    }else if(this.tipoOrden=='d'){
      arr=[...this.camaras()].filter((a)=>a.type=='DSLR')
    }else if(this.tipoOrden=='c'){
      arr=[...this.camaras()].filter((a)=>a.type==  'Compacta')
    }else if(this.tipoOrden==''){
      arr=[...this.camaras()].sort((a,b)=>a.model.localeCompare(b.model))
    }
    
    return arr;
  }
}
