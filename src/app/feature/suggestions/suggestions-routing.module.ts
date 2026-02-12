import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SuggestionsComponent } from './suggestions.component';
import { ListSugessionComponent } from './list-sugession/list-sugession.component';
import { DetailsComponent } from './details/details.component';

const routes: Routes = [
  { path: '', component: ListSugessionComponent },
  { path: ':slug', component: DetailsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SuggestionsRoutingModule { }
