export interface CardField {
  label: string;
  value: any;
}

export interface CardViewModel {
  title: string;
  fields: CardField[];
}
