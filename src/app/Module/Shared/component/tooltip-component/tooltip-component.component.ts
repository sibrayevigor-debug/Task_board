import { Component, OnInit } from '@angular/core';

// Динамически создаваемый компонент подсказки (используется директивой)
@Component({
  selector: 'app-tooltip-component',
  templateUrl: './tooltip-component.component.html',
  styleUrls: ['./tooltip-component.component.css']
})
export class TooltipComponent implements OnInit {
   tooltip:string='';
    left:number=0;
    top:number=0;

    ngOnInit(): void {}
}
