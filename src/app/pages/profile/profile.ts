import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme.service';
@Component({ selector: 'app-profile', templateUrl: './profile.html' })
export class Profile {
  readonly themeService = inject(ThemeService);
}
