import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc} from '@angular/fire/firestore';
import { RouterOutlet, RouterModule } from '@angular/router';

@Component({
  selector: 'app-incident-report',
  standalone: true,
  imports: [CommonModule, RouterOutlet, FormsModule, RouterModule],
  templateUrl: './incident-report.component.html',
  styleUrl: './incident-report.component.css'
})
export class IncidentReportComponent {
title = signal('Incident Report');

  date = signal(new Date());
  location = signal('');
  incidentType = signal('');
  damageLevel = signal('');
  remarks = signal('')

  disaster_incidents: any[] = [];

  constructor(private firestore: Firestore){
    const reportCollection = collection(this.firestore, 'disaster_incidents')
    collectionData(reportCollection, { idField: 'id' })
      .subscribe({
        next: data => {
          console.log('incident-report: reports fetched', data);
          this.disaster_incidents = data;
        },
        error: err => {
          console.error('incident-report: error fetching reports', err);
        }
      });
  }

  addRecord(){
    const date = this.date();
    const loc = this.location();
    const type = this.incidentType();
    const level = this.damageLevel();
    const rem = this.remarks();
    if (loc && type){
    const reportCollection = collection(this.firestore,'disaster_incidents');
    addDoc(reportCollection, {date, loc, type, level, rem});
    this.date.set(new Date());
    this.location.set('');
    this.incidentType.set('');
    this.damageLevel.set('');
    this.remarks.set('');
    }
  }

  deleteRecord(id:string){
    const recordDoc = doc(this.firestore, `disaster_incidents/${id}`);
    deleteDoc(recordDoc);
  }

  updateRecord(id: string, newDate: Date, newLoc: string, newType: string, newLevel: string, newRem: string){
    const patientDoc = doc(this.firestore, `disaster_incidents/${id}`);
    updateDoc(patientDoc, {date: newDate, loc: newLoc, type: newType, level: newLevel, treat: newRem});
  }
}
