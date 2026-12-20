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
  USERNAME_INVALID_CHARACTERS:
    "Username can only contain letters, numbers, dots (.), underscores (_) and hyphens (-)",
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
  TAGS_REQUIRED: "At least one tag is required",
} as const;

export const CategoryValidationMessages = {
  NAME_REQUIRED: "Name is required",
  COLOR_REQUIRED: "Color is required",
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
      reported: "/admin/users/reported",
    },
    profile: {
      root: "/admin/profile",
      edit: "/admin/profile/edit",
    },
  },
};

export const Validations = {
  // URL-safe characters only, since the username is used in profile URLs (/u/<username>).
  username: z
    .string()
    .trim()
    .nonempty({ error: ValidationMessages.USERNAME_REQUIRED })
    .min(3, { error: ValidationMessages.USERNAME_TOO_SHORT })
    .max(32, { error: ValidationMessages.USERNAME_TOO_LONG })
    .regex(/^[a-zA-Z0-9._-]+$/, {
      error: ValidationMessages.USERNAME_INVALID_CHARACTERS,
    }),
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

export const CATEGORY_COLOR_MAP: Record<
  string,
  { background: string; text: string; inputBackground?: string }
> = {
  red: {
    background: "bg-red-100",
    inputBackground: "bg-red-500",
    text: "text-red-700",
  },
  orange: {
    background: "bg-orange-100",
    inputBackground: "bg-orange-500",
    text: "text-orange-700",
  },
  yellow: {
    background: "bg-yellow-100",
    inputBackground: "bg-yellow-500",
    text: "text-yellow-700",
  },
  green: {
    background: "bg-green-100",
    inputBackground: "bg-green-500",
    text: "text-green-700",
  },
  teal: {
    background: "bg-teal-100",
    inputBackground: "bg-teal-500",
    text: "text-teal-700",
  },
  blue: {
    background: "bg-blue-100",
    inputBackground: "bg-blue-500",
    text: "text-blue-700",
  },
  indigo: {
    background: "bg-indigo-100",
    inputBackground: "bg-indigo-500",
    text: "text-indigo-700",
  },
  purple: {
    background: "bg-purple-100",
    inputBackground: "bg-purple-500",
    text: "text-purple-700",
  },
  pink: {
    background: "bg-pink-100",
    inputBackground: "bg-pink-500",
    text: "text-pink-700",
  },
};

export const CATEGORY_COLORS = Object.keys(CATEGORY_COLOR_MAP);
