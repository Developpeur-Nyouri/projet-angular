import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { IpLookupError, IpLookupResponse } from '../models/ip-lookup-response';
import { NewHacker } from '../models/hacker';

@Injectable({
  providedIn: 'root',
})
export class IpLookup {
  private readonly http = inject(HttpClient);

  lookup(ip: string): Observable<NewHacker> {
    const url = `${environment.ipStack.url}/${encodeURIComponent(ip)}`;
    const params = new HttpParams()
      .set('access_key', environment.ipStack.accessKey);

    return this.http.get<IpLookupResponse | IpLookupError>(url, { params }).pipe(
      map((response) => {
        if ('error' in response) {
          throw new Error(response.error.info);
        }

        return {
          ip: response.ip,
          countryName: response.country_name ?? '',
          regionName: response.region_name ?? '',
          city: response.city ?? ''
        };
      })
    );
  }
}
