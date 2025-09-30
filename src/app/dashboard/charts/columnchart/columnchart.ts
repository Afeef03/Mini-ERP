import { Component, ViewChild } from "@angular/core";
import {
  ApexChart,
  ApexAxisChartSeries,
  ChartComponent,
  ApexDataLabels,
  ApexPlotOptions,
  ApexYAxis,
  ApexLegend,
  ApexGrid,
  NgApexchartsModule
} from "ng-apexcharts";

type ApexXAxis = {
  type?: "category" | "datetime" | "numeric";
  categories?: any;
  labels?: {
    style?: {
      colors?: string | string[];
      fontSize?: string;
    };
  };
};

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  yaxis: ApexYAxis;
  xaxis: ApexXAxis;
  grid: ApexGrid;
  colors: string[];
  legend: ApexLegend;
};

@Component({
  selector: 'app-columnchart',
  templateUrl: './columnchart.html',
  styleUrl: './columnchart.css',
   imports: [NgApexchartsModule],
})
export class Columnchart {
  @ViewChild("chart") chart!: ChartComponent;
  public chartOptions: Partial<ChartOptions>;

  constructor() {
    this.chartOptions = {
      series: [
        {
          name: "distibuted",
          data: [21, 22, 10, 28, 16, 21, 13, 30,20,21,22,10]
        }
      ],
      chart: {
        height: 250,
        width: 700,
        type: "bar",
        events: {
          click: function (chart, w, e) {
            // console.log(chart, w, e)
          }
        }
      },
      colors: [
        "#465FFF",
        "#465FFF",
        "#465FFF",
        "#465FFF",
        "#465FFF",
        "#465FFF",
        "#465FFF",
        "#465FFF",
        "#465FFF",
        "#465FFF",
        "#465FFF",
        "#465FFF",
      ],
      plotOptions: {
        bar: {
          columnWidth: "45%",
          distributed: true
        }
      },
      dataLabels: {
        enabled: false
      },
      legend: {
        show: false
      },
      grid: {
        show: false
      },
      xaxis: {
        categories: [
          ["jan"],
          ["feb"],
          ["mar"],
          ["apr"],
          ["may"],
          ["jun"],
          ["jul"],
          ["aug"],
          ["sep"],
          ["oct"],
          ["nov"],
          ["dec"]
        ],
        labels: {
          style: {
            colors: [
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
            ],
            fontSize: "12px"
          }
        }
      },
      yaxis: {
       
        labels: {
          style: {
            colors: [
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
              "#8CA293",
            ],
            fontSize: "12px"
          }
        }
      },
    };
  }
}
