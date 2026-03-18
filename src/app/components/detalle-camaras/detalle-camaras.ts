import { Component, inject, OnInit, signal, Signal } from '@angular/core';
import { ServiceCamara } from '../../service/service-camara';
import { Cameras } from '../../interface/cameras';
import { ActivatedRoute, Router } from '@angular/router';
import { AgregarCamaras } from '../agregar-camaras/agregar-camaras';

@Component({
  selector: 'app-detalle-camaras',
  imports: [AgregarCamaras],
  templateUrl: './detalle-camaras.html',
  styleUrl: './detalle-camaras.css',
})
export class DetalleCamaras implements OnInit{
  
  sc=inject(ServiceCamara)
  ruta=inject(ActivatedRoute)
  camara=signal<Cameras|null>(null)
  rute=inject(Router)
  ids:string|null=null
  isEdit=false;
  ngOnInit(): void {
    this.ruta.paramMap.subscribe(param=>{
      this.ids=param.get('id')
      this.caragrCamara()
    })
  }
  caragrCamara(){
    if(this.ids){
      this.sc.getCamaraId(this.ids).subscribe({
        next:(data)=>{
          this.camara.set(data)
        },error:()=>{
          alert("camara no encontrada")
          this.rute.navigate([''])
        }
      })
    }
  }
  eliminar(){
    if(confirm("quiere eliminar la camara")){
      this.sc.deleteCamera(this.ids!).subscribe({
        next:()=>{
          alert("camara eliminarda")
          this.rute.navigate([''])
        },error:()=>{
          alert("no se pudo eliminar la camara")
        }
      })
    }
    
  }
  edicionFinalizada(){
    this.isEdit=!this.isEdit
    this.ngOnInit()
  }
}
