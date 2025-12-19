import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataSharingService {
  // BehaviorSubject mantiene el último valor emitido y lo comparte con nuevos suscriptores
  //Solo un subject puede emitir valores
  private dataSubject = new BehaviorSubject<string>('Ningún valor compartido aún');
  
  // Observable público para que los componentes se suscriban
  public data$: Observable<string> = new BehaviorSubject<string>('Ningún valor compartido aún');

  // Método para emitir un nuevo valor
  shareData(value: string): void {
    this.dataSubject.next(value);
  }
}

