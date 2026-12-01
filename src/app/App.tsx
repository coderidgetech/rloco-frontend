import { Toaster } from 'sonner';
import { BrowserRouter, HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import { ScrollProgress } from './components/ScrollProgress';
import { ScrollToTop } from './components/ScrollToTop';
import { Navigation } from './components/Navigation';
import { ConfigApplier } from './components/ConfigApplier';
import { ConfigIndicator } from './components/ConfigIndicator';
import { useIsMobile } from './hooks/useIsMobile';
import { ErrorBoundary } from './components/ErrorBoundary';
import { BottomNavigation } from './components/mobile/BottomNavigation';
import { SearchOverlayProvider } from './context/SearchOverlayContext';
import { HelpGuideButton } from './components/HelpGuideButton';
import { UserProvider } from './context/UserContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AdminProvider } from './context/AdminContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { SiteConfigProvider, useSiteConfig } from './context/SiteConfigContext';
import { OrderProvider } from './context/OrderContext';
import { MobileOnboardingRedirect } from './components/MobileOnboardingRedirect';
import { ResponsiveHomePage } from './components/ResponsiveHomePage';
import { ResponsiveProductDetailPage } from './components/ResponsiveProductDetailPage';
import { ResponsiveCartPage } from './components/ResponsiveCartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ResponsiveWishlistPage } from './components/ResponsiveWishlistPage';
import { ResponsiveCategoryPage } from './components/ResponsiveCategoryPage';
import { ResponsiveAllProductsPage } from './components/ResponsiveAllProductsPage';
import { ResponsiveOrderConfirmationPage } from './components/ResponsiveOrderConfirmationPage';
import { ResponsiveNotFoundPage } from './components/ResponsiveNotFoundPage';
import { ResponsiveAboutPage } from './components/ResponsiveAboutPage';
import { ResponsiveContactPage } from './components/ResponsiveContactPage';
import { ResponsiveTermsPage } from './components/ResponsiveTermsPage';
import { ResponsivePrivacyPage } from './components/ResponsivePrivacyPage';
import { ResponsiveSizeGuidePage } from './components/ResponsiveSizeGuidePage';
import { ResponsiveShippingPage } from './components/ResponsiveShippingPage';
import { ResponsiveReturnsPage } from './components/ResponsiveReturnsPage';
import { FAQPage } from './pages/FAQPage';
import { CareersPage } from './pages/CareersPage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { PressPage } from './pages/PressPage';
import { CookiesPage } from './pages/CookiesPage';
import { ResponsiveLoginPage } from './components/ResponsiveLoginPage';
import { ResponsiveSignupPage } from './components/ResponsiveSignupPage';
import { ResponsiveForgotPasswordPage } from './components/ResponsiveForgotPasswordPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { ResponsiveAccountPage } from './components/ResponsiveAccountPage';
import { ResponsiveOTPVerificationPage } from './components/ResponsiveOTPVerificationPage';
import { AddAddressPage } from './pages/AddAddressPage';
import { CategoriesHubPage } from './pages/CategoriesHubPage';
import { OrderDetailPage } from './pages/OrderDetailPage';
import { AddressesPage } from './pages/AddressesPage';
import { DesktopHeaderWrapper } from './components/DesktopHeaderWrapper';
import { FeaturedCollectionPage } from './pages/FeaturedCollectionPage';
import { ProtectedRoute } from './components/admin/ProtectedRoute';
import VendorApplyPage from './pages/VendorApplyPage';
import { RewardsPage } from './pages/RewardsPage';
import { CouponsPage } from './pages/CouponsPage';
import { SupportPage } from './pages/SupportPage';
import { pushNotificationService } from './services/pushNotificationService';
import { useUser } from './context/UserContext';

const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage').then((module) => ({ default: module.AdminLoginPage })));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage').then((module) => ({ default: module.AdminDashboardPage })));
const AdminProductsPage = lazy(() => import('./pages/admin/AdminProductsPage').then((module) => ({ default: module.AdminProductsPage })));
const AdminAddEditProductPage = lazy(() => import('./pages/admin/AdminAddEditProductPage').then((module) => ({ default: module.AdminAddEditProductPage })));
const AdminOrdersPage = lazy(() => import('./pages/admin/AdminOrdersPage').then((module) => ({ default: module.AdminOrdersPage })));
const AdminCustomersPage = lazy(() => import('./pages/admin/AdminCustomersPage').then((module) => ({ default: module.AdminCustomersPage })));
const AdminAddUserPage = lazy(() => import('./pages/admin/AddUserPage').then((module) => ({ default: module.AddUserPage })));
const AdminVendorsPage = lazy(() => import('./pages/admin/AdminVendorsPage').then((module) => ({ default: module.AdminVendorsPage })));
const AdminStaffPage = lazy(() => import('./pages/admin/AdminStaffPage').then((module) => ({ default: module.AdminStaffPage })));
const AddVendorPage = lazy(() => import('./pages/admin/AddVendorPage').then((module) => ({ default: module.AddVendorPage })));
const AdminVendorApplicationsPage = lazy(() => import('./pages/admin/AdminVendorApplicationsPage'));
const AdminCategoriesPage = lazy(() => import('./pages/admin/AdminCategoriesPage').then((module) => ({ default: module.AdminCategoriesPage })));
const AdminContentPage = lazy(() => import('./pages/admin/AdminContentPage').then((module) => ({ default: module.AdminContentPage })));
const AdminAnalyticsPage = lazy(() => import('./pages/admin/AdminAnalyticsPage').then((module) => ({ default: module.AdminAnalyticsPage })));
const AdminPromotionsPage = lazy(() => import('./pages/admin/AdminPromotionsPage').then((module) => ({ default: module.AdminPromotionsPage })));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage').then((module) => ({ default: module.AdminSettingsPage })));
const AdminConfigurationPage = lazy(() => import('./pages/admin/AdminConfigurationPage').then((module) => ({ default: module.AdminConfigurationPage })));
const AdminVideosPage = lazy(() => import('./pages/admin/AdminVideosPage').then((module) => ({ default: module.AdminVideosPage })));
const SubscriptionPlanBuilder = lazy(() => import('./pages/admin/SubscriptionPlanBuilder'));
const AdminReviewsPage = lazy(() => import('./pages/admin/AdminReviewsPage').then((module) => ({ default: module.AdminReviewsPage })));
const AdminWishlistPage = lazy(() => import('./pages/admin/AdminWishlistPage').then((module) => ({ default: module.AdminWishlistPage })));
const AdminBadgesPage = lazy(() => import('./pages/admin/AdminBadgesPage').then((module) => ({ default: module.AdminBadgesPage })));
const AdminInventoryPage = lazy(() => import('./pages/admin/AdminInventoryPage').then((module) => ({ default: module.AdminInventoryPage })));
const AdminTaxShippingPage = lazy(() => import('./pages/admin/AdminTaxShippingPage').then((module) => ({ default: module.AdminTaxShippingPage })));
const AdminSupportPage = lazy(() => import('./pages/admin/AdminSupportPage').then((module) => ({ default: module.AdminSupportPage })));
const AdminReturnsPage = lazy(() => import('./pages/admin/AdminReturnsPage').then((module) => ({ default: module.AdminReturnsPage })));
const VendorSettingsPage = lazy(() => import('./pages/admin/VendorSettingsPage').then((module) => ({ default: module.VendorSettingsPage })));
const VendorAnalyticsPage = lazy(() => import('./pages/admin/VendorAnalyticsPage').then((module) => ({ default: module.VendorAnalyticsPage })));

function PushNotificationInitializer() {
  const { isAuthenticated } = useUser();
  useEffect(() => {
    if (isAuthenticated) {
      pushNotificationService.registerToken().catch(() => {});
    }
  }, [isAuthenticated]);
  return null;
}

/** In Capacitor native app, use hash routing so the WebView never does a full reload on navigation. */
function isCapacitorNative(): boolean {
  if (typeof window === 'undefined') return false;
  const cap = (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
  return !!(cap?.isNativePlatform?.());
}

const AppRouter = isCapacitorNative() ? HashRouter : BrowserRouter;

const MOBILE_HIDE_NAV_PATHS = ['/splash', '/onboarding', '/login', '/signup', '/forgot-password', '/otp-verification', '/cart'];

function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isMobile = useIsMobile();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const { config, loading: siteConfigLoading } = useSiteConfig();
  const showMobileBottomNav = isMobile && !isAdminRoute && !MOBILE_HIDE_NAV_PATHS.some((p) => location.pathname === p || location.pathname.startsWith(p + '/'));

  if (!isAdminRoute && !siteConfigLoading && config.general.maintenanceMode) {
    return (
      <SearchOverlayProvider>
        <div className="min-h-screen min-h-svh flex flex-col items-center justify-center p-8 bg-background text-foreground text-center">
          <h1 className="text-2xl font-semibold mb-3">We&apos;ll be back soon</h1>
          <p className="text-muted-foreground max-w-md whitespace-pre-wrap">{config.general.maintenanceMessage}</p>
        </div>
      </SearchOverlayProvider>
    );
  }

  return (
    <SearchOverlayProvider>
      <ConfigApplier />
      <ConfigIndicator />
      <ScrollProgress />
      {/* Global site nav. Hidden only on the mobile home, which renders its own
          transparent MobileHomeHeader over the hero (else the two would stack).
          Every other mobile page relies on this nav for its top bar. */}
      {!isAdminRoute && !(isMobile && location.pathname === '/') && <Navigation />}
      {!isAdminRoute && <HelpGuideButton />}
      <div className="min-h-screen min-h-svh w-full min-w-0 overflow-x-clip break-words bg-background text-foreground antialiased">
        {children}
        {showMobileBottomNav && <BottomNavigation />}
      </div>
    </SearchOverlayProvider>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <AppRouter>
        <ScrollToTop />
        <UserProvider>
          <CurrencyProvider>
            <CartProvider>
              <WishlistProvider>
                <AdminProvider>
                  <SiteConfigProvider>
                    <OrderProvider>
                      <PushNotificationInitializer />
                      <Toaster position="top-right" richColors closeButton duration={1500} />
                      <AppLayout>
                        <MobileOnboardingRedirect>
                          <Suspense fallback={<div role="status">Loading page…</div>}><Routes>
                            <Route path="/" element={<ResponsiveHomePage />} />
                            <Route path="/splash" element={<Navigate to="/" replace />} />
                            <Route path="/onboarding" element={<Navigate to="/" replace />} />
                            <Route path="/login" element={<ResponsiveLoginPage />} />
                            <Route path="/signup" element={<ResponsiveSignupPage />} />
                            <Route path="/forgot-password" element={<ResponsiveForgotPasswordPage />} />
                            <Route path="/reset-password" element={<ResetPasswordPage />} />
                            <Route path="/otp-verification" element={<ResponsiveOTPVerificationPage />} />
                            <Route path="/delivery-location" element={<Navigate to="/addresses" replace />} />
                            {/* Orders live inside the Account tabs now — redirect legacy standalone links there. */}
                            <Route path="/orders" element={<Navigate to="/account/orders" replace />} />
                            <Route path="/orders/:id" element={<OrderDetailPage />} />
                            <Route path="/order/:id" element={<OrderDetailPage />} />
                            <Route path="/account/orders/:id" element={<OrderDetailPage />} />
                            <Route path="/addresses" element={<AddressesPage />} />
                            <Route path="/addresses/add" element={<DesktopHeaderWrapper title="Add address" backPath="/addresses"><AddAddressPage /></DesktopHeaderWrapper>} />
                            <Route path="/profile/edit" element={<Navigate to="/account/profile" replace />} />
                            <Route path="/payment-methods" element={<Navigate to="/account/payment" replace />} />
                            <Route path="/add-payment-method" element={<Navigate to="/account/payment" replace />} />
                            <Route path="/help" element={<SupportPage />} />
                            <Route path="/support" element={<SupportPage />} />
                            <Route path="/reviews" element={<Navigate to="/account/profile" replace />} />
                            <Route path="/rewards" element={<RewardsPage />} />
                            <Route path="/coupons" element={<CouponsPage />} />
                            <Route path="/settings" element={<Navigate to="/account/settings" replace />} />
                            <Route path="/change-password" element={<Navigate to="/account/settings" replace />} />
                            <Route path="/two-factor" element={<Navigate to="/account/settings" replace />} />
                            <Route path="/language" element={<Navigate to="/account/settings" replace />} />
                            <Route path="/product/:id" element={<ResponsiveProductDetailPage />} />
                            <Route path="/cart" element={<ResponsiveCartPage />} />
                            <Route path="/checkout" element={<CheckoutPage />} />
                            <Route path="/wishlist" element={<ResponsiveWishlistPage />} />
                            <Route path="/account" element={<Navigate to="/account/profile" replace />} />
                            <Route path="/account/:section" element={<ResponsiveAccountPage />} />
                            <Route path="/categories" element={<DesktopHeaderWrapper title="Categories" backPath="/"><CategoriesHubPage /></DesktopHeaderWrapper>} />
                            <Route path="/gift-for-her" element={<ResponsiveCategoryPage />} />
                            <Route path="/gift-for-him" element={<ResponsiveCategoryPage />} />
                            <Route path="/gift-cards" element={<Navigate to="/all-products" replace />} />
                            <Route path="/search" element={<Navigate to="/all-products?from=search&focus=1" replace />} />
                            <Route path="/notifications" element={<Navigate to="/account/profile" replace />} />
                            <Route path="/category/:gender" element={<ResponsiveCategoryPage />} />
                            <Route path="/category/:gender/:category" element={<ResponsiveCategoryPage />} />
                            {/* Legacy thin checkout flow retired — consolidated into /checkout. */}
                            <Route path="/address" element={<Navigate to="/checkout" replace />} />
                            <Route path="/address-selection" element={<Navigate to="/checkout" replace />} />
                            <Route path="/add-address" element={<DesktopHeaderWrapper title="Add address" backPath="/addresses"><AddAddressPage /></DesktopHeaderWrapper>} />
                            <Route path="/payment" element={<Navigate to="/checkout" replace />} />
                            <Route path="/order-confirmation" element={<ResponsiveOrderConfirmationPage />} />
                            <Route path="/order-confirmation/:id" element={<ResponsiveOrderConfirmationPage />} />
                            <Route path="/all-products" element={<ResponsiveAllProductsPage />} />
                            <Route path="/shop" element={<Navigate to="/all-products" replace />} />
                            <Route path="/not-found" element={<ResponsiveNotFoundPage />} />
                            <Route path="/sale" element={<Navigate to="/all-products?sale=1" replace />} />
                            <Route path="/new-arrivals" element={<Navigate to="/all-products?new=1" replace />} />
                            <Route path="/featured-collection" element={<FeaturedCollectionPage />} />
                            <Route path="/about" element={<ResponsiveAboutPage />} />
                            <Route path="/contact" element={<ResponsiveContactPage />} />
                            <Route path="/vendor/apply" element={<VendorApplyPage />} />
                            <Route path="/terms" element={<ResponsiveTermsPage />} />
                            <Route path="/privacy" element={<ResponsivePrivacyPage />} />
                            <Route path="/size-guide" element={<ResponsiveSizeGuidePage />} />
                            <Route path="/mobile/size-guide" element={<ResponsiveSizeGuidePage />} />
                            <Route path="/shipping" element={<ResponsiveShippingPage />} />
                            <Route path="/returns" element={<ResponsiveReturnsPage />} />
                            <Route path="/faq" element={<FAQPage />} />
                            <Route path="/careers" element={<CareersPage />} />
                            <Route path="/sustainability" element={<SustainabilityPage />} />
                            <Route path="/press" element={<PressPage />} />
                            <Route path="/cookies" element={<CookiesPage />} />
                            <Route path="/admin/login" element={<AdminLoginPage />} />
                            <Route path="/admin/dashboard" element={<ProtectedRoute requiredRole="admin"><AdminDashboardPage /></ProtectedRoute>} />
                            <Route path="/admin/products" element={<ProtectedRoute><AdminProductsPage /></ProtectedRoute>} />
                            <Route path="/admin/products/add" element={<ProtectedRoute><AdminAddEditProductPage /></ProtectedRoute>} />
                            <Route path="/admin/products/edit" element={<ProtectedRoute><AdminAddEditProductPage /></ProtectedRoute>} />
                            <Route path="/admin/orders" element={<ProtectedRoute><AdminOrdersPage /></ProtectedRoute>} />
                            <Route path="/admin/customers" element={<ProtectedRoute requiredRole="admin"><AdminCustomersPage /></ProtectedRoute>} />
                            <Route path="/admin/users/add" element={<ProtectedRoute requiredRole="admin"><AdminAddUserPage /></ProtectedRoute>} />
                            <Route path="/admin/customers/add" element={<ProtectedRoute requiredRole="admin"><AdminAddUserPage /></ProtectedRoute>} />
                            <Route path="/admin/vendors" element={<ProtectedRoute requiredRole="admin"><AdminVendorsPage /></ProtectedRoute>} />
                            <Route path="/admin/vendors/add" element={<ProtectedRoute requiredRole="admin"><AddVendorPage /></ProtectedRoute>} />
                            <Route path="/admin/staff" element={<ProtectedRoute requiredRole="admin"><AdminStaffPage /></ProtectedRoute>} />
                            <Route path="/admin/vendor-applications" element={<ProtectedRoute requiredRole="admin"><AdminVendorApplicationsPage /></ProtectedRoute>} />
                            <Route path="/admin/categories" element={<ProtectedRoute requiredRole="admin"><AdminCategoriesPage /></ProtectedRoute>} />
                            <Route path="/admin/content" element={<ProtectedRoute requiredRole="admin"><AdminContentPage /></ProtectedRoute>} />
                            <Route path="/admin/analytics" element={<ProtectedRoute requiredRole="admin"><AdminAnalyticsPage /></ProtectedRoute>} />
                            <Route path="/admin/promotions" element={<ProtectedRoute requiredRole="admin"><AdminPromotionsPage /></ProtectedRoute>} />
                            <Route path="/admin/settings" element={<ProtectedRoute requiredRole="admin"><AdminSettingsPage /></ProtectedRoute>} />
                            <Route path="/admin/configuration" element={<ProtectedRoute requiredRole="admin"><AdminConfigurationPage /></ProtectedRoute>} />
                            <Route path="/admin/videos" element={<ProtectedRoute requiredRole="admin"><AdminVideosPage /></ProtectedRoute>} />
                            <Route path="/admin/subscription-plans/builder" element={<ProtectedRoute requiredRole="admin"><SubscriptionPlanBuilder /></ProtectedRoute>} />
                            <Route path="/admin/reviews" element={<ProtectedRoute requiredRole="admin"><AdminReviewsPage /></ProtectedRoute>} />
                            <Route path="/admin/wishlist" element={<ProtectedRoute requiredRole="admin"><AdminWishlistPage /></ProtectedRoute>} />
                            <Route path="/admin/badges" element={<ProtectedRoute requiredRole="admin"><AdminBadgesPage /></ProtectedRoute>} />
                            <Route path="/admin/returns" element={<ProtectedRoute requiredRole="admin"><AdminReturnsPage /></ProtectedRoute>} />
                            <Route path="/admin/inventory" element={<ProtectedRoute requiredRole="admin"><AdminInventoryPage /></ProtectedRoute>} />
                            <Route path="/admin/tax-shipping" element={<ProtectedRoute requiredRole="admin"><AdminTaxShippingPage /></ProtectedRoute>} />
                            <Route path="/admin/support" element={<ProtectedRoute requiredRole="admin"><AdminSupportPage /></ProtectedRoute>} />
                            <Route path="/admin/vendor-settings" element={<ProtectedRoute requiredRole="vendor"><VendorSettingsPage /></ProtectedRoute>} />
                            <Route path="/admin/vendor-analytics" element={<ProtectedRoute requiredRole="vendor"><VendorAnalyticsPage /></ProtectedRoute>} />
                            <Route path="/configuration" element={<Navigate to="/admin/configuration" replace />} />
                            <Route path="*" element={<ResponsiveNotFoundPage />} />
                          </Routes></Suspense>
                        </MobileOnboardingRedirect>
                      </AppLayout>
                    </OrderProvider>
                  </SiteConfigProvider>
                </AdminProvider>
              </WishlistProvider>
            </CartProvider>
          </CurrencyProvider>
        </UserProvider>
      </AppRouter>
    </ErrorBoundary>
  );
}

export default App;
