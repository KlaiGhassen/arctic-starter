import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit {
  constructor(private activatedRoute: ActivatedRoute
  ) { }
  ngOnInit(): void {
    console.log("params called : ", this.activatedRoute.snapshot.params['slug']);


  }

}
