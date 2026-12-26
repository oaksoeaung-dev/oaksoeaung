import { IconSvgObject } from '@hugeicons/angular';

export interface Plan {
  code: string;
  name: string;
  unavailable?: boolean;
}

export interface Carrier {
  code: string;
  name: string;
  detail: string;
  icon: IconSvgObject;
}

export interface Warehouse {
  code: string;
  name: string;
}

export interface WarehouseRegion {
  region: string;
  warehouses: Warehouse[];
}

export interface Supplier {
  id: number;
  name: string;
}
