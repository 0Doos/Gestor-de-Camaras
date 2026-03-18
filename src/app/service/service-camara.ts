import { HttpClient } from '@angular/common/http';
import { inject, Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cameras } from '../interface/cameras';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root',
})
export class ServiceCamara {
  urlBase='http://localhost:3000/cameras'
  sl=inject(HttpClient)

  getCamaras():Observable<Cameras[]>{
    return this.sl.get<Cameras[]>(this.urlBase)
  }
  getCamaraId(id:string):Observable<Cameras>{
    return this.sl.get<Cameras>(`${this.urlBase}/${id}`)
  }
  postCamera(camera:Cameras):Observable<Cameras>{
    return this.sl.post<Cameras>(`${this.urlBase}`,camera)
  }
  putCamera(camera:Cameras,id:string):Observable<Cameras>{
    return this.sl.put<Cameras>(`${this.urlBase}/${id}`,camera)
  }
  deleteCamera(id:string):Observable<void>{
    return this.sl.delete<void>(`${this.urlBase}/${id}`)
  }
}
