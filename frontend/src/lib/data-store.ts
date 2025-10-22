import { AppData, Category, Expense } from "@/types";

const APP_DATA_KEY = "wise-otter-bob-app-data";

// Initialize data with a default 'Uncategorized' category if none exists
const getInitialData = (): AppData => {
  const storedData = localStorage.getItem(APP_DATA_KEY);
  if (storedData) {
    return JSON.parse(storedData);
  }
  return {
    categories: [],
    expenses: [],
  };
};

let appData: AppData = getInitialData();

const saveAppData = () => {
  localStorage.setItem(APP_DATA_KEY, JSON.stringify(appData));
};

// Ensure a default 'Uncategorized' category exists on load
const ensureUncategorized = () => {
  if (!appData.categories.some(cat => cat.name === "Uncategorized")) {
    const uncategorized: Category = {
      category_id: `cat-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      name: "Uncategorized",
      created_date: new Date().toISOString(),
      last_modified_date: new Date().toISOString(),
    };
    appData.categories.push(uncategorized);
    saveAppData();
  }
};

ensureUncategorized(); // Call on module load

export const getAllCategories = (): Category[] => {
  ensureUncategorized(); // Ensure it's there every time categories are requested
  return appData.categories;
};

export const getCategoryById = (categoryId: string): Category | undefined => {
  return appData.categories.find((cat) => cat.category_id === categoryId);
};

export const createCategory = (category: Omit<Category, "category_id" | "created_date" | "last_modified_date">): Category => {
  const newCategory: Category = {
    category_id: `cat-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    ...category,
    created_date: new Date().toISOString(),
    last_modified_date: new Date().toISOString(),
  };
  appData.categories.push(newCategory);
  saveAppData();
  return newCategory;
};

export const updateCategory = (updatedCategory: Category): void => {
  appData.categories = appData.categories.map((category) =>
    category.category_id === updatedCategory.category_id
      ? { ...updatedCategory, last_modified_date: new Date().toISOString() }
      : category,
  );
  saveAppData();
};

export const deleteCategory = (categoryId: string): void => {
  const uncategorized = appData.categories.find(cat => cat.name === "Uncategorized");
  if (uncategorized) {
    // Re-assign expenses to 'Uncategorized'
    appData.expenses = appData.expenses.map(expense =>
      expense.category_id === categoryId ? { ...expense, category_id: uncategorized.category_id } : expense
    );
  }
  appData.categories = appData.categories.filter(
    (category) => category.category_id !== categoryId,
  );
  saveAppData();
};

export const getAllExpenses = (): Expense[] => appData.expenses;

export const getExpenseById = (expenseId: string): Expense | undefined =>
  appData.expenses.find((expense) => expense.expense_id === expenseId);

export const createExpense = (expense: Omit<Expense, "expense_id" | "created_date" | "last_modified_date">): Expense => {
  const newExpense: Expense = {
    expense_id: `exp-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    ...expense,
    created_date: new Date().toISOString(),
    last_modified_date: new Date().toISOString(),
  };
  appData.expenses.push(newExpense);
  saveAppData();
  return newExpense;
};

export const updateExpense = (updatedExpense: Expense): void => {
  appData.expenses = appData.expenses.map((expense) =>
    expense.expense_id === updatedExpense.expense_id
      ? { ...updatedExpense, last_modified_date: new Date().toISOString() }
      : expense,
  );
  saveAppData();
};

export const deleteExpense = (expenseId: string): void => {
  appData.expenses = appData.expenses.filter(
    (expense) => expense.expense_id !== expenseId,
  );
  saveAppData();
};