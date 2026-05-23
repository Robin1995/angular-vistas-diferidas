import { Component, effect, inject } from '@angular/core';
import { ProfileService } from '../profile.service';
import {
  trigger,
  transition,
  style,
  animate,
} from '@angular/animations';

@Component({
  selector: 'app-profile-card',
  templateUrl: './profile-card.component.html',
  styleUrls: ['./profile-card.component.scss'],
  animations: [
    // 3.
    trigger('fadeOut', [
      transition(':leave', [
        animate('500ms ease-out', style({ opacity: 0 })),
      ]),
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('600ms ease-in', style({ opacity: 1 })),
      ])
    ])
  ]
})
export class ProfileCardComponent {
  private profileService = inject(ProfileService);
  protected profile = this.profileService.profile;

  constructor() {
    effect(() => {
      if (!this.profile()) {
        this.profileService.loadProfile();
      }
    });
  }
}