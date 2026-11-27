import { getCountries, getCountryCallingCode } from "react-phone-number-input";

export default function CountrySelect({ value, onChange, labels, ...rest }) {
  return (
    <select
      {...rest}
      value={value}
      onChange={(event) => onChange(event.target.value || undefined)}
    >
      <option value="">{labels["ZZ"]}</option>
      {getCountries().map((country) => (
        <option key={country} value={country}>
          {labels[country]} +{getCountryCallingCode(country)}
        </option>
      ))}
    </select>
  );
}
