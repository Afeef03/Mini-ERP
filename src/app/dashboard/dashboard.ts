import { Component } from '@angular/core';
import { Icons } from '../../common/icons';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Piechart } from "./charts/piechart/piechart";
import { Columnchart } from "./charts/columnchart/columnchart";

@Component({
  selector: 'app-dashboard',
  imports: [Piechart, Columnchart],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  Icons: { [key: string]: SafeHtml } = {};

  constructor(private sanitizer: DomSanitizer) {
    // sanitize all icons
    Object.keys(Icons).forEach(key => {
      this.Icons[key] = this.sanitizer.bypassSecurityTrustHtml(Icons[key as keyof typeof Icons]);
    });
  }
}
