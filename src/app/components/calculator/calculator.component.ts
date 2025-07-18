import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-calculator',
  templateUrl: './calculator.component.html',
  styleUrls: ['./calculator.component.scss']
})
export class CalculatorComponent implements OnInit {
  ngOnInit(): void {
    
  }
  currentNumber: string = '';
  firstOperand: number | null = null;
  secondOperand: number | null = null;
  operator: string | null = null;
  isEnteringSecondOperand: boolean = false;

  appendNumber(num: string) {
    if (num === '.' && this.currentNumber.includes('.')) return;
    this.currentNumber += num;

    if (!this.isEnteringSecondOperand) {
      this.firstOperand = parseFloat(this.currentNumber);
    } else {
      this.secondOperand = parseFloat(this.currentNumber);
    }
  }

  chooseOperator(op: string) {
    if (this.currentNumber === '') return;
    this.operator = op;
    this.isEnteringSecondOperand = true;
    this.currentNumber = '';
  }

  calculate() {
    if (
      this.firstOperand === null ||
      this.secondOperand === null ||
      this.operator === null
    ) return;

    let result: number;

    switch (this.operator) {
      case '+':
        result = this.firstOperand + this.secondOperand;
        break;
      case '-':
        result = this.firstOperand - this.secondOperand;
        break;
      case '*':
        result = this.firstOperand * this.secondOperand;
        break;
      case '/':
        if (this.secondOperand === 0) {
          alert('Cannot divide by zero!');
          this.clear();
          return;
        }
        result = this.firstOperand / this.secondOperand;
        break;
      default:
        return;
    }

    this.currentNumber = result.toString();
    this.firstOperand = result;
    this.secondOperand = null;
    this.operator = null;
    this.isEnteringSecondOperand = false;
  }

  clear() {
    this.currentNumber = '';
    this.firstOperand = null;
    this.secondOperand = null;
    this.operator = null;
    this.isEnteringSecondOperand = false;
  }
}

