import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie.service';

@Component({
  selector: 'app-serie-list',
  standalone: false,
  templateUrl: './serie-list.component.html',
  styleUrl: './serie-list.component.css',
})
export class SerieListComponent implements OnInit {
  series: Serie[] = [];
  selectedSerie: Serie | null = null;

  constructor(private serieService: SerieService, private cdr: ChangeDetectorRef) {}

  getSeriesList(): void {
    this.serieService.getSeries().subscribe((data) => {
      this.series = [...data];
      this.cdr.detectChanges();
    });
  }

  selectSerie(serie: Serie): void {
    this.selectedSerie = serie;
  }

  getSeasonsAverage(): number {
    if (this.series.length === 0) return 0;
    const total = this.series.reduce((sum, s) => sum + s.seasons, 0);
    return Math.round(total / this.series.length);
  }

  ngOnInit() {
    this.getSeriesList();
  }
}
