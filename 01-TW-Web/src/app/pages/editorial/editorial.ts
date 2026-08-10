import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({ selector:'app-editorial', templateUrl:'./editorial.html', styleUrl:'./editorial.css' })
export class Editorial {
  readonly page: 'story'|'ingredients'|'journal';
  constructor(route: ActivatedRoute) { this.page = route.snapshot.data['page']; }
}
