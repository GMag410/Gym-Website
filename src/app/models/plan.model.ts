export interface Plan  {
  id: number;
  name: string;
  price: number;
  features: string[];
}
// used in PlansService to type-check the data fetched from the API.