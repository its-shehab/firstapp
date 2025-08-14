import { Component } from '@angular/core';
import { Star } from "../star/star";

@Component({
  selector: 'app-portfolio',
  imports: [Star],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class Portfolio {
  items: string[] = ["/port1.png", "/port2.png", "/port3.png"];

  selectedImage: string | null = null;

  openImage(image: string) {
    this.selectedImage = image;
    console.log("this image: ", this.selectedImage)
  }

  closeImage() {
    this.selectedImage = null;
  }
}
