export interface FormLoginType {
  email: string;
  password: string;
}

export interface FormRegisterType {
  email: string;
  password: string;
  fullName: string;
}

export interface FormGenerate {
  calories: number | undefined;
  proteins: number | undefined;
  fat: number | undefined;
  carbohydrate: number | undefined;
}
