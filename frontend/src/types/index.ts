export interface Category {
  category_id: string;
  name: string;
  created_date: string;
  last_modified_date: string;
}

export interface Expense {
  expense_id: string;
  amount: number;
  date: string; // ISO date string
  description?: string;
  category_id: string;
  created_date: string;
  last_modified_date: string;
}

export interface AppData {
  categories: Category[];
  expenses: Expense[];
}