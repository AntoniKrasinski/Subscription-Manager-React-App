export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  user: User;
}

export type SortBy = "price" | "name" | "nextPayment" | "billingCycle";
export type SortOrder = "asc" | "desc";

type BillingCycle = "weekly" | "monthly" | "yearly" | "custom";
type Currency = "pln" | "usd";

export type SubscriptionCategory =
  | "Entertainment"
  | "Software"
  | "Gaming"
  | "Productivity"
  | "Education"
  | "Health & Fitness"
  | "Lifestyle"
  | "Finance"
  | "Other";

export interface Subscription {
  id: string;
  price: number;
  showImage: boolean;
  title: string;
  billingCycle: BillingCycle;
  customBillingInterval?: number;
  customBillingIntervalUnit?: "day" | "week" | "mounth" | "year";
  category: SubscriptionCategory;
  currency: Currency;
  isFreeTrial: boolean;
  nextBillingDate: string;
  autopayment: boolean;
}

export interface CreateSubscription {
  price: number;
  title: string;
  showImage: boolean;
  billingCycle: BillingCycle;
  customBillingInterval?: number;
  customBillingIntervalUnit?: "day" | "week" | "mounth" | "year";
  category: SubscriptionCategory;
  currency: Currency;
  isFreeTrial?: boolean;
  nextBillingDate: string | null;
  autopayment?: boolean;
}

export interface UpdateSubscription {
  price?: number;
  title?: string;
  showImage?: boolean;
  billingCycle?: BillingCycle;
  category?: string;
  currency?: Currency;
  isFreeTrial?: boolean;
  nextBillingDate?: string | null;
  autopayment?: boolean;
}

export interface UserPreferences {
  currency: Currency;
  language: string;
  monthlyBudget: number;
  emailNotifications: boolean;
  theme: string;
  timezone: string;
}

export interface SubscriptionsStats {
  activeSubscriptionsCount: string;
  thisMonthSpending: string;
  monthlySpending: string;
  yearlySpending: string;
}

export interface SubscriptionsCategoriesStats {
  subscriptionCategoriesStats: Record<
    string,
    {
      monthlySpending: number;
      yearlySpending: number;
    }
  >;
}
