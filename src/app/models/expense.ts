export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
}

export type ExpenseCategory = 
    | 'work'
    | 'personal'
    | 'grocery'
    | 'Utility'
    | 'shopping'
    | 'travel'
    | 'food';