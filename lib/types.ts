

export type UserRole =
  | "TENANT"
  | "LANDLORD"
  | "ADMIN";

export type UserStatus =
  | "ACTIVE"
  | "BANNED";

export type IUserProfile = {
  id: string;
  profilePhoto: string | null;
  bio: string | null;
  userId: string;
  createdAt: string;
  updatedAt: string;
};

export type IUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  userStatus: UserStatus;
  createdAt: string;
  updatedAt: string;
  profile: IUserProfile | null;
};

export type IGetMeResponse = {
  success: boolean;
  message: string;
  data: {
    profile: IUser;
  };
};

export type NavbarProps = {
  user: IUser;
};

export type PropertyType =
  | "APARTMENT"
  | "HOUSE"
  | "VILLA"
  | "OFFICE"
  | "STUDIO";

export type PropertyStatus =
  | "AVAILABLE"
  | "UNAVAILABLE"
  | "RENTED";

export type RentalRequestStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "ACTIVE"
  | "COMPLETED"
  | "CANCELLED";

export type PaymentProvider =
  | "STRIPE"
  | "SSLCOMMERZ";

export type PaymentStatus =
  | "PENDING"
  | "COMPLETED"
  | "FAILED";

export type ICategory = {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ILandlord = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  userStatus: UserStatus;
};

export type IReview = {
  id: string;
  rating: number;
  comment: string | null;
  tenantId: string;
  propertyId: string;
  rentalRequestId: string;
  createdAt: string;
  updatedAt: string;
};

export type IPayment = {
  id: string;
  rentalRequestId: string;
  tenantId: string;
  amount: number | string;
  currency: string;
  provider: PaymentProvider;
  status: PaymentStatus;
  transactionId: string;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  sslTransactionId: string | null;
  sslValidationId: string | null;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type IRentalRequestProperty = {
  id: string;
  title: string;
  city: string;
  location: string | null;
  price: number | string;
  images: string[];
};

export type IRentalRequest = {
  id: string;
  status: RentalRequestStatus;
  moveInDate: string | null;
  message: string | null;
  tenantId: string;
  propertyId: string;
  createdAt: string;
  updatedAt: string;
  payments?: IPayment[];
  review?: IReview | null;
  property: IRentalRequestProperty;
};

export type IProperty = {
  id: string;
  title: string;
  description: string;
  address: string;
  city: string;
  location: string | null;
  propertyType: PropertyType;
  amenities: string[];
  images: string[];
  price: number | string;
  bedrooms: number | null;
  bathrooms: number | null;
  areaSqft: number | null;
  status: PropertyStatus;
  landlordId: string;
  categoryId: string;
  createdAt: string;
  updatedAt: string;
  landlord?: ILandlord;
  category?: ICategory;
  rentalRequests?: IRentalRequest[];
  reviews?: IReview[];
};

export type IPropertyMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type IPropertyListResponse = {
  data: IProperty[];
  meta: IPropertyMeta;
};

export type IPropertyQuery = {
  searchTerm?: string;
  city?: string;
  location?: string;
  categoryId?: string;
  propertyType?: PropertyType;
  status?: PropertyStatus;
  amenities?: string[];
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
};

export type ApiResponse<T = any> = {
  success: boolean;
  message: string;
  data?: T;
  meta?: IPropertyMeta;
};