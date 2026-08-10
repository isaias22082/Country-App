import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environments';
import { CountryObject, RESTCountry } from '../interfaces/rest-countries.interfaces';
import type { Country } from '../interfaces/country.interface';
import { map, Observable, pipe, shareReplay } from 'rxjs';
import { CountryMapper } from '../mapper/country.mapper';

const API_URL = 'https://api.restcountries.com/countries/v5';

/* function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // elimina tildes/acentos
    .toLowerCase()
    .trim();
} */

@Injectable({
  providedIn: 'root',
})
export class CountryService {

  private http = inject(HttpClient);


  /* private getAllCountries(): Observable<Country[]> {
    if (!this.allCountries$) {
      const params = new HttpParams()
        .set('limit', '250')
        .set('response_fields', 'names.common,capitals,flag,population,region,codes,uuid');

      this.allCountries$ = this.http
        .get<RESTCountry>(`${API_URL}`, {
          headers: { Authorization: `Bearer ${environment.restCountriesApiKey}` },
          params,
        })
        .pipe(
          map((resp) => resp.data.objects),
          shareReplay(1) // cachea el resultado, no vuelve a pegarle a la API
        );
    }
    return this.allCountries$;
  } */


    // codigo bueno
  searchCountryByCapital(query: string): Observable<Country[]> {
    query = query.toLocaleLowerCase();
    const params = new HttpParams().set('q', query);

    return this.http.get<RESTCountry>(`${API_URL}/capitals`, {
      headers: {
        Authorization: `Bearer ${environment.restCountriesApiKey}`,
      },
      params,
    }).pipe(
      map((resp) => CountryMapper.mapToCountryObjectArrayToCountryArray(resp.data.objects))
    );
  }


  /* searchCountryByCapital(query: string) {
    query = query.toLowerCase();
    return this.http.get(`${API_URL}/capitals?q=á${query}`, {
      headers: {
        Authorization: `Bearer ${environment.restCountriesApiKey}`,
      },
    });
  } */

    /* searchCountryByCapital(query: string) {
    query = query.toLowerCase();
    const params = new HttpParams().set('q', query);

    return this.http.get(`${API_URL}/capitals`, {
      headers: {
        Authorization: `Bearer ${environment.restCountriesApiKey}`,
      },
      params,
    });
  } */

  /* searchCountryByCapital(query: string) {
    query = query.toLowerCase();

    return this.http.get<RESTCountry>(`${API_URL}/capitals/${query}`)
  } */



}
