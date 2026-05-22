import { Component, signal } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-profile-setting',
  imports: [RouterLink],
  templateUrl: './profile-setting.component.html',
  styleUrl: './profile-setting.component.css',
})
export class ProfileSettingComponent {
  showCurrentPassword = signal(false);
  showNewPassword = signal(false);
  showRePassword = signal(false);

}
