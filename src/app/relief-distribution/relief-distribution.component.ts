import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc} from '@angular/fire/firestore';
import { RouterOutlet, RouterModule } from '@angular/router';
@Component({
  selector: 'app-relief-distribution',
  imports: [CommonModule, RouterOutlet, FormsModule, RouterModule],
  templateUrl: './relief-distribution.component.html',
  styleUrl: './relief-distribution.component.css'
})
export class ReliefDistributionComponent {
  title = signal('Relief Distribution');

  date = signal(new Date());
  barangay = signal('');
  numberOfFamilies = signal<number | null>(null);
  reliefItems = signal('');
  distributedBy = signal('')

  relief_distribution: any[] = [];

  constructor(private firestore: Firestore){
    const reliefCollection = collection(this.firestore, 'relief_distribution')
    collectionData(reliefCollection, { idField: 'id' })
      .subscribe({
        next: data => {
          console.log('relief-distribution: relief fetched', data);
          this.relief_distribution = data;
        },
        error: err => {
          console.error('relief-distribution: error fetching relief', err);
        }
      });
  }

  addRelief(){
    const date = this.date();
    const barangay = this.barangay();
    const numFam = this.numberOfFamilies();
    const items = this.reliefItems();
    const dist = this.distributedBy();
    if (barangay && dist){
    const reliefCollection = collection(this.firestore,'relief_distribution');
    addDoc(reliefCollection, {date, barangay, numFam, items, dist});
    this.date.set(new Date());
    this.barangay.set('');
    this.numberOfFamilies.set(null);
    this.reliefItems.set('');
    this.distributedBy.set('');
    }
  }

  deleteRelief(id:string){
    const recordDoc = doc(this.firestore, `relief_distribution/${id}`);
    deleteDoc(recordDoc);
  }

  updateRecord(id: string, newDate: Date, newBar: string, newNumFam: number, newItems: string, newdist: string){
    const patientDoc = doc(this.firestore, `relief_distribution/${id}`);
    updateDoc(patientDoc, {date: newDate, barangay: newBar, numFam: newNumFam, reliefItems: newItems, dist: newdist});
  }
}
