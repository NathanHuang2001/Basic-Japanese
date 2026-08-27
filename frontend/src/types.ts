export interface Items {
  id: number;
  name: string;
  createdAt: string;
}

export interface Result {
  correct_char: number;
  total: number;
  incorrect_list: string[];
}