import { Injectable } from '@angular/core';
import { collectionData, docData, Firestore } from '@angular/fire/firestore';
import { collection, doc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Table {
  id?: string;
  price: number;
  currency: string;
  title: string;
  description: string;
  author: string;
}

@Injectable({ providedIn: 'root' })
export class FirestoreService {
  constructor(private firestore: Firestore) {}

  getTabels(): Observable<Table[]> {
    const boardsRef = collection(this.firestore, 'products');
    return collectionData(boardsRef, { idField: 'id' }) as Observable<Table[]>;
  }

  getTable(id: string): Observable<Table> {
    const boardDocRef = doc(this.firestore, `products/${id}`);
    return docData(boardDocRef, { idField: 'id' }) as Observable<Table>;
  }
}
