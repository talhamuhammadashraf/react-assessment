export type ViewComponent = {
  items: Array<Item>;
  options?: Array<Option>;
};

export type Item = {
  id: number;
  name: string;
  type: string;
  createdAt: string;
  updatedAt: string;
};

export type Option = {
  label: string;
  onClick: Function;
};