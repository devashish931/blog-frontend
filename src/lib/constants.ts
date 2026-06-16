import z from "zod";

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

export const BlogValidationMessages = {
  TITLE_REQUIRED: "Title is required",
  TITLE_TOO_SHORT: "Title must be at least 8 characters",
  CATEGORY_REQUIRED: "Category is required",
  CONTENT_REQUIRED: "Content is required",
  DESCRIPTION_REQUIRED: "Description is required",
  DESCRIPTION_TOO_SHORT: "Description must be at least 20 characters",
  CONTENT_TOO_SHORT: "Content must be at least 20 characters",
} as const;

export const CategoryValidationMessages = {
  NAME_REQUIRED: "Name is required",
  NAME_TOO_SHORT: "Name must be at least 3 characters",
  DESCRIPTION_REQUIRED: "Description is required",
  DESCRIPTION_TOO_SHORT: "Description must be at least 20 characters",
} as const;

export const ROUTES = {
  home: "/",
  blogs: {
    list: "/blogs",
    detail: (slug: string) => `/blogs/${slug}`,
  },
  authors: {
    profile: (username: string) => `/u/${username}`,
  },
  auth: {
    login: "/auth/login",
    registration: "/auth/register",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    changePassword: "/auth/change-password",
  },
  my: {
    dashboard: "/my",
    blogs: {
      list: "/my/blogs",
      create: "/my/blogs/create",
      detail: (slug: string) => `/my/blogs/${slug}`,
      edit: (slug: string) => `/my/blogs/${slug}/edit`,
      preview: (slug: string) => `/my/blogs/${slug}/preview`,
    },
    profile: {
      root: "/my/profile",
      edit: "/my/profile/edit",
    },
  },

  admin: {
    dashboard: "/admin",
    blogs: {
      list: "/admin/blogs",
      detail: (slug: string) => `/admin/blogs/${slug}`,
      preview: (slug: string) => `/admin/blogs/${slug}/preview`,
      reported: "/admin/blogs/reported",
    },
    categories: {
      list: "/admin/categories",
      create: "/admin/categories/create",
      edit: (slug: string) => `/admin/categories/${slug}/edit`,
    },
    users: {
      list: "/admin/users",
    },
    profile: {
      root: "/admin/profile",
      edit: "/admin/profile/edit",
    },
  },
};

export const Validations = {
  password: z
    .string()
    .nonempty({ error: ValidationMessages.PASSWORD_REQUIRED })
    .min(8, { error: ValidationMessages.PASSWORD_TOO_SHORT })
    .regex(/[A-Z]/, {
      error: ValidationMessages.PASSWORD_NO_UPPERCASE_LETTER,
    })
    .regex(/[a-z]/, {
      error: ValidationMessages.PASSWORD_NO_LOWERCASE_LETTER,
    })
    .regex(/[0-9]/, { error: ValidationMessages.PASSWORD_NO_NUMBER })
    .regex(/[^a-zA-Z0-9]/, {
      error: ValidationMessages.PASSWORD_NO_SPECIAL_LETTER,
    })
    .max(32, { error: ValidationMessages.PASSWORD_TOO_LONG }),
};

export const FALLBACK_BLOG_COVER = "/images/blog-fallback.png";
export const FALLBACK_BLOG_THUMBNAIL = "/images/blog-fallback-thumbnail.png";
