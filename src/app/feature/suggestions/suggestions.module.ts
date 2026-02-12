import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SuggestionsRoutingModule } from './suggestions-routing.module';
import { SuggestionsComponent } from './suggestions.component';
import { ListSugessionComponent } from './list-sugession/list-sugession.component';
import { FormsModule } from '@angular/forms';
import { DetailsComponent } from './details/details.component';


@NgModule({
  declarations: [
    SuggestionsComponent,
    ListSugessionComponent,
    DetailsComponent
  ],
  imports: [
    CommonModule,
    SuggestionsRoutingModule,
    FormsModule

  ]
})
export class SuggestionsModule { }
