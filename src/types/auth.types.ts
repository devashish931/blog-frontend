export interface IUser {
  email: string;
  password: string;
  name: string;
  username: string;
  createdAt: Date;
}

export type LoginInputs = {
  email: string;
  password: string;
};

export type RegisterInputs = {
  name: string;
  username: string;
  email: string;
  otp: string;
  password: string;
  confirmPassword: string;
};

export type PasswordChangeInputs = {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
};

export type ProfileUpdateInputs = {
  name: string;
  username: string;
};
