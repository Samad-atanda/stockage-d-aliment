export type StorageLocation = "Pantry" | "Refrigerator" | "Freezer";

export type FoodItem = {
  id: string;
  name: string;
  quantity: number;
  expirationDate: Date;
  storageLocation: StorageLocation;
  addedDate: Date;
};
