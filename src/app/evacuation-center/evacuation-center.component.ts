import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc} from '@angular/fire/firestore';
import { RouterOutlet, RouterModule } from '@angular/router';
@Component({
  selector: 'app-evacuation-center',
  imports: [CommonModule, RouterOutlet, FormsModule, RouterModule],
  templateUrl: './evacuation-center.component.html',
  styleUrl: './evacuation-center.component.css'
})
export class EvacuationCenterComponent {
title = signal('Evacuation Center');

  centerName = signal('');
  barangay = signal('');
  capacity = signal<number | null>(null);
  currentPopulation = signal<number | null>(null);
  status = signal('')

  evacuation_centers: any[] = [];

  constructor(private firestore: Firestore){
    const reportCollection = collection(this.firestore, 'evacuation_centers')
    collectionData(reportCollection, { idField: 'id' })
      .subscribe({
        next: data => {
          console.log('evacuation-center: data fetched', data);
          this.evacuation_centers = data;
        },
        error: err => {
          console.error('evacuation-center: error fetching data', err);
        }
      });
  }

  addCenter(){
    const name = this.centerName();
    const barangay = this.barangay();
    const cap = this.capacity();
    const population = this.currentPopulation();
    const stat = this.status();
    if (barangay && name){
    const reportCollection = collection(this.firestore,'evacuation_centers');
    addDoc(reportCollection, {name, barangay, cap, population, stat});
    this.centerName.set('');
    this.barangay.set('');
    this.capacity.set(null);
    this.currentPopulation.set(null);
    this.status.set('');
    }
  }

  deleteRecord(id:string){
    const recordDoc = doc(this.firestore, `evacuation_centers/${id}`);
    deleteDoc(recordDoc);
  }

  updateRecord(id: string, newName: string, newBar: string, newCap: number, newPop: number, newStat: string){
    const patientDoc = doc(this.firestore, `evacuation_centers/${id}`);
    updateDoc(patientDoc, {centerName: newName, barangay: newBar, capacity: newCap, currentPopulation: newPop, status: newStat});
  }
}
