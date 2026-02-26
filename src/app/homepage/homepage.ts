import { Component, OnInit } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  CarouselComponent,
  CarouselControlComponent,
  CarouselInnerComponent,
  CarouselItemComponent,
} from '@coreui/angular';

@Component({
  selector: 'app-homepage',
  imports: [
    NgOptimizedImage,
    CarouselComponent,
    CarouselInnerComponent,
    CarouselItemComponent,
    CarouselControlComponent,
    RouterLink
  ],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage implements OnInit {
  slides: any[] = new Array(12).fill({
    id: -1,
    src: '',
    src1: '',
    title: '',
    subtitle: '',
  });

  ngOnInit(): void {
    this.slides[0] = {
      src: './assets/slide-01/1-0.jpg',
      src1: './assets/slide-02/2-0.jpg',
    };
    this.slides[1] = {
      src: './assets/slide-01/1-1.jpg',
      src1: './assets/slide-02/2-1.png',
    };
    this.slides[2] = {
      src: './assets/slide-01/1-2.jpg',
      src1: './assets/slide-02/2-2.jpg',
    };
    this.slides[3] = {
      src: './assets/slide-01/1-3.jpg',
      src1: './assets/slide-02/2-3.jpg',
    };
    this.slides[4] = {
      src: './assets/slide-01/1-4.jpg',
      src1: './assets/slide-02/2-4.jpg',
    };
    this.slides[5] = {
      src: './assets/slide-01/1-5.jpg',
      src1: './assets/slide-02/2-0.jpg',
    };
    this.slides[6] = {
      src: './assets/slide-01/1-6.jpg',
      src1: './assets/slide-02/2-1.png',
    };
    this.slides[7] = {
      src: './assets/slide-01/1-7.jpg',
      src1: './assets/slide-02/2-2.jpg',
    };
    this.slides[8] = {
      src: './assets/slide-01/1-8.jpg',
      src1: './assets/slide-02/2-3.jpg',
    };
    this.slides[9] = {
      src: './assets/slide-01/1-9.jpg',
      src1: './assets/slide-02/2-4.jpg',
    };
    this.slides[10] = {
      src: './assets/slide-01/1-10.jpg',
      src1: './assets/slide-02/2-0.jpg',
    };
    this.slides[11] = {
      src: './assets/slide-01/1-11.jpg',
      src1: './assets/slide-02/2-1.png',
    };
  }
}
