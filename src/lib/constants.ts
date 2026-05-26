export const ValidationMessages = {
  EMAIL_REQUIRED: "Email is required",
  EMAIL_INVALID: "Please enter a valid email address",
  PASSWORD_REQUIRED: "password is required",
  CONFIRM_PASSWORD_REQUIRED: "Confirm password is required",
  PASSWORD_MISMATCH: "Passwords doesn't match",
  PASSWORD_TOO_SHORT: "Password must be at least 8 characters",
  PASSWORD_TOO_LONG: "Password must be at less than or equal to 32 character",
  PASSWORD_NO_UPPERCASE_LETTER:
    "Password must contain at least one uppercase letter",
  PASSWORD_NO_LOWERCASE_LETTER:
    "Password must contain at least one lowercase letter",
  PASSWORD_NO_NUMBER: "Password must contain at least one number",
  PASSWORD_NO_SPECIAL_LETTER:
    "Password must contain at least one special character",
  USERNAME_REQUIRED: "Username is required",
  USERNAME_TOO_SHORT: "Username must be at least 3 characters",
  USERNAME_TOO_LONG: "Username must be at less than or equal to 32 character",
  NAME_REQUIRED: "Name is required",
  NAME_TOO_SHORT: "Name must be at least 3 characters",
  NAME_TOO_LONG: "Name must be at less than or equal to 32 character",
  OTP_REQUIRED: "OTP is required",
  OTP_INCORRECT_LENGTH: "OTP must be of 4 digits",
  CURRENT_PASSWORD_REQUIRED: "Current Password is required",
  NEW_PASSWORD_REQUIRED: "New Password is required",
  NEW_PASSWORD_TOO_SHORT: "New Password must be at least 8 characters",
  NEW_PASSWORD_TOO_LONG:
    "New Password must be at less than or equal to 32 character",
  NEW_PASSWORD_NO_UPPERCASE_LETTER:
    "New Password must contain at least one uppercase letter",
  NEW_PASSWORD_NO_LOWERCASE_LETTER:
    "New Password must contain at least one lowercase letter",
  NEW_PASSWORD_NO_NUMBER: "New Password must contain at least one number",
  NEW_PASSWORD_NO_SPECIAL_LETTER:
    "New Password must contain at least one special character",
  CONFIRM_NEW_PASSWORD_REQUIRED: "Confirm password is required",
  CONFIRM_NEW_PASSWORD_MISMATCH:
    "Confirm password doesn't match with New password",
} as const;

export const ROUTES = {
  HOME: "/",
  BLOGS: "/blogs",
  BLOGS_DETAIL: "/blogs/:slug",
  LOGIN: "/auth/login",
  REGISTRATION: "/auth/register",
  FORGOT_PASSWORD: "/auth/forgot-password",
  MY_DASHBOARD: "/my",
  MY_PROFILE: "/my/profile",
  MY_PROFILE_EDIT: "/my/profile/edit",
  MY_BLOGS: "/my/blogs",
  MY_BLOG_CREATE: "/my/blogs/create",
  MY_BLOGS_DETAIL: "/my/blogs/:slug",
  MY_BLOGS_EDIT: "/my/blogs/:slug/edit",
  MY_CHANGE_PASSWORD: "/my/change-password",
};
