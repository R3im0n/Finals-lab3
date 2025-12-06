import { Routes } from '@angular/router';
import { IncidentReportComponent } from './incident-report/incident-report.component';
import { EvacuationCenterComponent } from './evacuation-center/evacuation-center.component';
import { ReliefDistributionComponent } from './relief-distribution/relief-distribution.component';
import { RouterModule } from '@angular/router';
export const routes: Routes = [
    {path: 'incident-report', component: IncidentReportComponent},
    {path: 'relief-distribution', component: ReliefDistributionComponent},
    {path: 'evacuation-center', component: EvacuationCenterComponent},
];
