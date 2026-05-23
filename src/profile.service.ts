import { Injectable, signal } from '@angular/core';

export interface Profile {
  name: string;
  avatar: string;
  memberSince: number;
}

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private _profile = signal<Profile | null>(null);
  profile = this._profile.asReadonly();

  loadProfile() {
    setTimeout(() => {
      this._profile.set({
        name: 'Robinson Rodriguez',
        avatar: 'https://avatars.githubusercontent.com/u/26150060',
        memberSince: 2020,
      });
    }, 3000);
  }
}
