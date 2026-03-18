import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ServiceCamara } from '../../service/service-camara';
import { Cameras } from '../../interface/cameras';

@Component({
  selector: 'app-agregar-camaras',
  imports: [ReactiveFormsModule],
  templateUrl: './agregar-camaras.html',
  styleUrl: './agregar-camaras.css',
})
export class AgregarCamaras implements OnInit{
  
  sc=inject(ServiceCamara)
  formulario=inject(FormBuilder)
  @Input() camaraID:string|null=null
  @Output() sig1=new EventEmitter<void>
  fp=this.formulario.nonNullable.group({
    model:['',[Validators.required]],
    type:['',[Validators.required]],
    resolutionMpx:[12,[Validators.required,Validators.min(12),Validators.max(99)]],
    stock:[0,[Validators.required,Validators.min(0)]],
    onSale:[false,[]],
    description:['',[Validators.maxLength(200)]],
  })
  ngOnInit(): void {
    console.log('aaaa');
    
    console.log(this.camaraID);
    
    if(this.camaraID){
      this.sc.getCamaraId(this.camaraID).subscribe({
        next:(data)=>{
          this.fp.patchValue(data)
        }
      })
      
    }
  }
  guardar(){
    if(this.fp.invalid)return
    const camara=this.fp.getRawValue()
    if(this.camaraID){
      this.sc.putCamera(camara,this.camaraID).subscribe({
        next:()=>{
          alert("se edito la camara")
          this.sig1.emit()
        },error:()=>{
          alert("error al editar")
        }
      })
    }else{
      this.sc.postCamera(camara).subscribe({
        next:()=>{
          alert("camara cargada")
        },error:()=>{
          alert("error al cargar")
        }
      })
    }
    
  }
}
