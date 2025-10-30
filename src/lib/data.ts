import type { FoodItem } from "@/lib/types";

// In-memory data store to simulate a database
let inventory: FoodItem[] = [
  {
    id: '1',
    name: 'Fresh Milk',
    quantity: 1,
    expirationDate: new Date(new Date().getTime() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    storageLocation: 'Refrigerator',
    addedDate: new Date(new Date().setDate(new Date().getDate() - 5)),
  },
  {
    id: '2',
    name: 'Whole Wheat Bread',
    quantity: 2,
    expirationDate: new Date(new Date().getTime() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    storageLocation: 'Pantry',
    addedDate: new Date(new Date().setDate(new Date().getDate() - 2)),
  },
  {
    id: '3',
    name: 'Chicken Breast',
    quantity: 3,
    expirationDate: new Date(new Date().getTime() + 6 * 30 * 24 * 60 * 60 * 1000), // 6 months from now
    storageLocation: 'Freezer',
    addedDate: new Date(new Date().setDate(new Date().getDate() - 10)),
  },
  {
    id: '4',
    name: 'Apples',
    quantity: 10,
    expirationDate: new Date(new Date().getTime() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    storageLocation: 'Refrigerator',
    addedDate: new Date(new Date().setDate(new Date().getDate() - 1)),
  },
  {
    id: '5',
    name: 'Canned Beans',
    quantity: 5,
    expirationDate: new Date(new Date().getTime() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
    storageLocation: 'Pantry',
    addedDate: new Date(new Date().setDate(new Date().getDate() - 30)),
  },
    {
    id: '6',
    name: 'Yogurt',
    quantity: 0,
    expirationDate: new Date(new Date().getTime() - 1 * 24 * 60 * 60 * 1000), // Expired yesterday
    storageLocation: 'Refrigerator',
    addedDate: new Date(new Date().setDate(new Date().getDate() - 15)),
  },
];


// Simulate async data fetching
export async function getInventory(): Promise<FoodItem[]> {
  // sort by expiration date, soonest first
  return Promise.resolve([...inventory].sort((a, b) => a.expirationDate.getTime() - b.expirationDate.getTime()));
}

export async function addItem(item: Omit<FoodItem, 'id' | 'addedDate'>): Promise<FoodItem> {
  const newItem: FoodItem = {
    ...item,
    id: Date.now().toString(),
    addedDate: new Date(),
  };
  inventory.unshift(newItem);
  return Promise.resolve(newItem);
}

export async function deleteItem(id: string): Promise<void> {
  inventory = inventory.filter(item => item.id !== id);
  return Promise.resolve();
}
