import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DigitalClockComponent } from './components/digital-clock/digital-clock.component';
import { CalculatorComponent } from './components/calculator/calculator.component';
import { MultistepFormComponent } from './components/multi-step-form/multistep-form/multistep-form.component';
import { Form1Component } from './components/multi-step-form/form1/form1.component';
import { Form2Component } from './components/multi-step-form/form2/form2.component';
import { Form3Component } from './components/multi-step-form/form3/form3.component';
import { SummaryComponent } from './components/multi-step-form/summary/summary.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    DigitalClockComponent,
    CalculatorComponent,
    MultistepFormComponent,
    Form1Component,
    Form2Component,
    Form3Component,
    SummaryComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
