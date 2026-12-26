export interface RenameDialogData {
  name: string;
}

export interface ShipmentDialogData {
  fullScreen: boolean;
}

export interface Shipment {
  destination: string;
  carrier: string;
  notify: boolean;
}
