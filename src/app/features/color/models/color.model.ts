export interface ColorRole {
  id: string;
  name: string;
  tileClass: string;
  where: string;
  when: string;
}

export interface ColorGroup {
  id: string;
  name: string;
  summary: string;
  roles: ColorRole[];
}
