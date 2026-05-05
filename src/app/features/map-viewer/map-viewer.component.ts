import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { DrawService } from '../../core/services/draw.service';
import { MapService } from '../../core/services/map.service';

@Component({
  selector: 'app-map-viewer',
  templateUrl: './map-viewer.component.html',
  styleUrl: './map-viewer.component.scss',
})
export class MapViewerComponent implements AfterViewInit {
  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef<HTMLElement>;

  constructor(
    private readonly mapService: MapService,
    private readonly drawService: DrawService,
  ) {}

  ngAfterViewInit(): void {
    const map = this.mapService.initMap(this.mapContainer.nativeElement);
    this.drawService.init(map);
  }
}
