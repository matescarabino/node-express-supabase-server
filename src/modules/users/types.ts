export interface User {
  id: number;
  name: string;
  lastName: string;
  email: string;
  status: Status;
}

export enum Status {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  DELETED = 'DELETED',
}

export interface CreateUserData {
  name: string;
  lastName: string;
  email: string;
  status: Status;
}

export interface CreateUserBody {
  name: string;
  lastName: string;
  email: string;
}
