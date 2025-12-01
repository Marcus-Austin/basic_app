import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  imports: [CommonModule]
})
export class Home {
 timesClicked:number = 0;
 clickedNumber:number[] = [];
 increaseNumber(){
  this.timesClicked++;
  var clickTime = this.timesClicked;
  this.clickedNumber.push(clickTime);
  this.clickedNumber.push(this.clickedNumber.length + 1);
 }
}
