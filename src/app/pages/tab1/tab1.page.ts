import { Component, OnInit } from '@angular/core';
import { NewsServices } from '../../services/news.services';
import { Article  } from 'src/app/interfaces';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page  implements OnInit{

  public articles: Article[] = [];

  constructor( private newServices: NewsServices) {}


  ngOnInit() {
    this.newServices.getTopHeadLines()
    .subscribe( articles => this.articles.push(...articles) );

  }


}
