import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-digital-clock',
  templateUrl: './digital-clock.component.html',
  styleUrls: ['./digital-clock.component.scss']
})
export class DigitalClockComponent implements OnInit,OnDestroy {
currentTime: string = '';   
private intervalId:any;
  constructor() { }
  

  ngOnInit(): void {
    this.updateTime();
    this.intervalId.setInterval(() => {
      this.updateTime()
    }, 1000);
  }
updateTime(){
  const now  = new Date();
  const hours = this.formatTime(now.getHours());
  const minutes = this.formatTime(now.getMinutes());
  const seconds = this.formatTime(now.getSeconds())
  const ampm  = now.getHours()>= 12 ? 'PM':'AM'
    const formattedHours = this.formatTime(((now.getHours() + 11) % 12 + 1));
     this.currentTime = `${formattedHours}:${minutes}:${seconds} ${ampm}`;
}
 formatTime(unit: number): string {
    return unit < 10 ? '0' + unit : unit.toString(); // 🔢 Pad 0 for single digits
  }
  ngOnDestroy(): void {
    if(this.intervalId){
     clearInterval(this.intervalId)
    }
  }
}
