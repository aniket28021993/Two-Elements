import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({ selector:'app-editorial', imports:[RouterLink], templateUrl:'./editorial.html', styleUrl:'./editorial.css' })
export class Editorial {
  readonly page: 'story'|'ingredients'|'journal';
  constructor(route: ActivatedRoute) { this.page = route.snapshot.data['page']; }
}
