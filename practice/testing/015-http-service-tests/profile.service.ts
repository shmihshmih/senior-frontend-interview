import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';

interface ProfileDto {
  user_id: string;
  full_name: string;
}

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly http = inject(HttpClient);

  getProfile(id: string) {
    const url = '/api/profiles/' + encodeURIComponent(id);
    return this.http.get<ProfileDto>(url).pipe(
      map(dto => ({ id: dto.user_id, displayName: dto.full_name })),
    );
  }
}
