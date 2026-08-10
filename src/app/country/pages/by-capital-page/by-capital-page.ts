import { Component, inject, signal } from '@angular/core';
import { SearchInput } from "../../components/search-input/search-input";
import { CountryList } from "../../components/country-list/country-list";
import { CountryService } from '../../services/country.service';
// import { CountryObject, RESTCountry } from '../../interfaces/rest-countries.interfaces';
import { Country } from '../../interfaces/country.interface';
// import { CountryMapper } from '../../mapper/country.mapper';

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPage {

  countryService = inject(CountryService);

  isLoading = signal(false);
  isError = signal<string|null>(null);
  countries = signal<Country[]>([]);

  onSearch(query: string) {
    if (this.isLoading()) return;

    this.isLoading.set(true);
    this.isError.set(null);

    this.countryService.searchCountryByCapital(query).subscribe({
      next: (countries) => {
        this.isLoading.set(false);
        this.countries.set(countries); // <- aquí extraes el array
        //const c = CountryMapper.mapToCountryObjectArrayToCountryArray(countries.data.objects);
        //console.log(c);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.isError.set('No se pudo obtener la información. Intenta de nuevo.');
        console.error(err);
      },
    });
  }

  /* onSearch(query: string) {
    if (this.isLoading()) return;

    this.isLoading.set(true);
    this.isError.set(null);

    this.countryService.searchCountryByCapital(query).subscribe((countries: CountryObject[]) => {
      this.isLoading.set(false);
      this.countries.set(countries);
      console.log(countries);
    });
  } */
}
