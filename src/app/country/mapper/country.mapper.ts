import type { Country } from "../interfaces/country.interface";
import type { CountryObject } from "../interfaces/rest-countries.interfaces";

export class CountryMapper {
  //static CountryObject => Country
  static mapToCountryObjectToCountry(countryobject: CountryObject): Country {
    return {
      uuid: countryobject.uuid,
      capitals: countryobject.capitals[0]?.name || '',
      name: countryobject.names.common,
      flagSvg: countryobject.flag.url_svg,
      iconPng: countryobject.flag.url_png,
      population: countryobject.population,
    }

  }

  //static CountryObject => Country
  static mapToCountryObjectArrayToCountryArray(countryObjects: CountryObject[]): Country[] {
    return countryObjects.map((countryObject) => this.mapToCountryObjectToCountry(countryObject));
  }


}
