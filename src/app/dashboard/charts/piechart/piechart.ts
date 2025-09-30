import { Component, ViewChild } from "@angular/core";
import { ChartComponent, NgApexchartsModule } from "ng-apexcharts";
import {
  ApexNonAxisChartSeries,
  ApexResponsive,
  ApexChart
} from "ng-apexcharts";

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  responsive: ApexResponsive[];
  labels: any;
  colors: any;
  plotOptions: any;
};

@Component({
  selector: 'app-piechart',
  standalone: true,
  imports: [NgApexchartsModule],
  templateUrl: './piechart.html',
  styleUrls: ['./piechart.css']
})
export class Piechart {
  @ViewChild("chart") chart!: ChartComponent;
  public chartOptions!: ChartOptions;

  constructor() {
    console.log(this.chartOptions)
    this.chartOptions = {
      series: [25, 50, 25],
      chart: {
        type: "donut"
      },
      labels: ["Team A", "Team B", "Team C"],
      colors: ["#465FFF", "#fff", "#F59E0B"],
      plotOptions: { bar: { distributed: false,},},
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200
            },
            legend: {
              position: "bottom"
            }
          }
        }
      ]
    };
  }
}
