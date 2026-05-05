import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import type { FeatureInfo } from '../../core/models/feature-info.model';
import { SelectionStateService } from '../../state/selection.state';

@Component({
  selector: 'app-info-panel',
  templateUrl: './info-panel.component.html',
  styleUrl: './info-panel.component.scss',
})
export class InfoPanelComponent {
  readonly selection$: Observable<FeatureInfo | null>;

  constructor(private readonly selection: SelectionStateService) {
    this.selection$ = this.selection.selection$;
  }

  close(): void {
    this.selection.clear();
  }

  rows(info: FeatureInfo): { label: string; value: string }[] {
    const tpl = info.infoTemplate ?? [];
    const keys = tpl.length ? tpl.map((t) => t.key) : Object.keys(info.properties);
    return keys.map((key) => {
      const field = tpl.find((t) => t.key === key);
      const raw = info.properties[key];
      const value = raw === undefined || raw === null ? '—' : String(raw);
      return { label: field?.label ?? key, value };
    });
  }
}
