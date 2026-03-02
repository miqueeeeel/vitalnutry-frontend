import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RecetaService } from '../../services/receta.service';
import { Recetas } from '../../models/receta.model';

import {
  ApexNonAxisChartSeries,
  ApexChart,
  ApexLegend,
  ApexPlotOptions,
  ApexResponsive,
  ChartComponent,
  NgApexchartsModule
} from 'ng-apexcharts';

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  colors: string[];
  legend: ApexLegend;
  plotOptions: ApexPlotOptions;
  responsive: ApexResponsive[];
};

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, NgApexchartsModule],
  templateUrl: './recipe-detail.component.html',
  styleUrls: ['./recipe-detail.component.css']
})
export class RecipeDetailComponent implements OnInit {
  receta: Recetas | null = null;
  loading = true;

  @ViewChild('chart') chart!: ChartComponent;

  public chartOptions: ChartOptions = {
  series: [0,0,0,0],
  chart: {
    height: 350,
    type: 'radialBar'
  },
  labels: ['Calorías', 'Proteínas', 'Carbohidratos', 'Grasas'],
  colors: ['#c40000', '#e63946', '#f1a1a8', '#ffcccc'],
  plotOptions: {
    radialBar: {
      hollow: {
        size: '30%'
      },
      dataLabels: {
        name: {
          show: true
        },
        value: {
          show: true,
          fontSize: '14px',
          // Solo el primer valor (calorías) muestra 'kcal'
          formatter: function (val: number, opts?: any) {
            if (opts && opts.seriesIndex === 0) {
              return `${val}kcal`;
            }
            return `${val}g`;
          }
        }
      }
    }
  },
  legend: {
    show: true,
    position: 'bottom',
    // Solo el primer valor (calorías) muestra 'kcal'
    formatter: function (seriesName: string, opts: any) {
      const value = opts.w.globals.series[opts.seriesIndex];
      if (opts.seriesIndex === 0) {
        return `${seriesName}: ${value}kcal`;
      }
      return `${seriesName}: ${value}g`;
    }
  },
  responsive: [
    {
      breakpoint: 480,
      options: {
        legend: {
          show: false
        }
      }
    }
  ]
};

  constructor(
    private route: ActivatedRoute,
    private recetaService: RecetaService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.cargarReceta(id);
    });
  }

  cargarReceta(id: number): void {
    this.loading = true;

    this.recetaService.getReceta(id).subscribe({
      next: (receta) => {
        this.receta = receta;
        this.loading = false;

        const info = receta.infoNutricionalRecetas?.[0];
        if (info) {
          this.chartOptions.series = [
            info.calorias ?? 0,
            info.proteinas ?? 0,
            info.carbohidratos ?? 0,
            info.grasas ?? 0
          ];
        }
      },
      error: (error) => {
        console.error('Error al cargar la receta:', error);
        this.loading = false;
      }
    });
  }

  onLikeReceta(): void {
    if (this.receta) {
      console.log('Like en receta:', this.receta.id);
    }
  }
}
