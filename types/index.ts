export type {
  ApiErrorResponse,
  ApiResponse,
  ApiSuccessResponse,
} from "./api";

export type {
  Booking,
  BookingLifecycleState,
  Customer,
  Fare,
  Notification,
  NotificationChannel,
  NotificationStatus,
  Payment,
  QuotedVehicle,
  Trip,
  Vehicle,
} from "./booking-domain";

export {
  BOOKING_LIFECYCLE_LABELS,
  toBookingAggregate,
  toTrip,
} from "./booking-domain";

export type { BookingLoadingState } from "./loading";
export { BOOKING_LOADING_LABELS, resolveBookingLoadingState } from "./loading";

export type { AppError, AppErrorCode } from "./errors";
export {
  appErrorFromMessage,
  createAppError,
  isAppError,
} from "./errors";

export type {
  EmailApiContract,
  FutureIntegrationsRegistry,
  GooglePlacesApiContract,
  GoogleRoutesApiContract,
  LaravelBookingApiContract,
  PaymentGatewayContract,
  PushNotificationApiContract,
  SmsApiContract,
  WhatsAppApiContract,
} from "./integrations";
export { futureIntegrations } from "./integrations";
