
export const Constants = {
    SUCCESS: 'success',
    FAILED: 'failed',
    ENABLED: 'ENABLED',
    DISABLED: 'DISABLED',
    NA: 'NA',
    SESSION_SKIPPED: 'SESSION_SKIPPED',
    CHALLENGED: 'challenged',
    TEXT: 'Text',
    COUNTRY: 'country',
    OK: 'OK',
    ALERTS: 'Alerts'
};
export const FILTER_TYPE = {
    TODAY: 'Today',
    YESTERDAY: 'Yesterday',
    LAST_7_DAY: 'Last 7 Days',
    LAST_30_DAY: 'Last 30 Days'
};
export const screenWidth = {
    LARGE: 1025,
    MEDIUM: 700
};

export const COLUMN_COUNT = 'columnCount';

export const OS_PLATFORM = {
    iOS: 'iOS',
    ANDROID: 'ANDROID'
};

export const TIMEOUT = {
    SHORT_TIME: 150,
    MEDIUM_TIME: 300,
    MUCH_TIME: 450
};

export const HapticFrom = {
    ITEM_ADDED: 'item_added',
    ADDON_ADDED: 'addon_added',
    ORDER_PLACED: 'order_placed'
};

export const HapticType = {
    NOTIFICATION_SUCCESS: 'notificationSuccess',
    IMPACT_MEDIUM: 'impactMedium',
    IMPACT_LIGHT: 'impactLight'
};

export const NETWORK_CONSTANTS = {
    API_ERROR: 'API_ERROR',
    NETWORK_ERROR: 'NETWORK_ERROR',
    AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
    EVENT_NAME: {
        API_ERROR_RESPONSE: 'APIErrorResponse'
    },
    ERROR: 'Error',
    ERROR_STATUS: 'ErrorStatus'
};

export const FONT_FAMILY = {
    BOLD: 'Lato-Bold',
    SEMI_BOLD: 'Lato-Semibold',
    REGULAR: 'Lato-Regular',
    MEDIUM: 'Lato-Medium',
    THIN: 'Lato-Light'
};
export const RANDOM_STRING_ALPHA_NUMERIC = {
    ALPHANUMERIC: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890'
};

export const VIEW_ID = {
    MESSAGE_ID: 'message_id',
    ADDON_BUTTON: 'addon_button',
    TIMER_TEXT: 'timer_text',
    LABEL_TEXT: 'label_text',
    UN_CHECKED: 'un_checked',
    CHECKED: 'checked',
    APP_BAR: 'app_bar',
    HOME_SEARCH: 'header_search',
    LEFT_BUTTON: 'left_button',
    RESEND_SMS_BUTTON: 'resend_sms_button',
    RESEND_EMAIL_BUTTON: 'resend_email_button',
    AUTO_BUTTON_CLICK: 'auto_button_clicked',
    DARK_BUTTON_CLICK: 'dark_button_clicked',
    LIGHT_BUTTON_CLICK: 'light_button_clicked'
};

export const OTP_TYPE = {
    SMS: 'sms',
    CALL: 'call'
};

export const MESSAGE_ICON = {
    DANGER: 'danger',
    SUCCESS: 'success',
    WARNING: 'warning'
};

export const MerchantStatus = {
    NOT_SUBMITTED: 0,
    MERCHANT_PENDING: 1,
    PENDING_STRIPE: 6,
    VERIFIED: 2,
    ACTIVE: 3,
    CLOSED: 4,
    REJECTED: 5,
    WATCHLIST: 12
};
export const ACCOUNT_STATUS = {
    SUSPENDED: 'SUSPENDED',
    CLOSED: 'CLOSED'
};
export const COUNTRY = {
    UNITED_KINGDOM: 'United Kingdom',
    AUSTRALIA: 'Australia',
    IRELAND: 'Ireland',
    UNITED_STATES: 'United States',
    NEW_ZEALAND: 'New Zealand',
    MEXICO: 'Mexico',
    CANADA: 'Canada'
};

export const COUNTRY_CODES = {
    UNITED_KINGDOM: 'GB',
    AUSTRALIA: 'AU',
    IRELAND: 'IE',
    UNITED_STATES: 'US',
    NEW_ZEALAND: 'NZ',
    MEXICO: 'MX',
    CANADA: 'CA',
    NIGERIA: 'NG'
};

export const COUNTRY_TIME_ZONES = {
    UNITED_KINGDOM: 'Europe/London',
    AUSTRALIA: 'Australia/Sydney',
    IRELAND: 'Europe/Dublin',
    UNITED_STATES: 'America/New_York',
    NEW_ZEALAND: 'Pacific/Auckland',
    MEXICO: 'America/Mexico_City',
    CANADA: 'America/Toronto',
    NIGERIA: 'Africa/Lagos'
};

export const TRANSACTIONS_STATUS = {
    PENDING: 'pending',
    SUCCESSFUL: 'successful',
    ACTIVE: 'active',
    PAID: 'paid',
    NOTRESOLVED: 'notresolved',
    RESOLVED: 'resolved',
    REFUNDED: 'refunded',
    REFUND_PROCESSING: 'refundprocessing',
    FAILED: 'failed',
    CANCELLED: 'cancelled',
    UNSUCCESSFUL: 'unsuccessful',
    COMPLETE: 'complete',
    SENT: 'sent',
    DECLINE: 'decline',
    NA: '-',
    NOT_RECEIVED: 'notreceived',
    FINALISED: 'finalised',
    NEED_APPROVAL: 'need_approval',
    REJECTED: 'rejected'
};

export const LIST_ITEM_TYPE = {
    HEADER: 'header',
    ITEM: 'item'
};



export const STORAGE_THEME_KEY = 'app.theme.value';
export const STORAGE_THEME_RESTART_KEY = 'app.theme.restart.key';

export const Source = {
    PICKER: 'Picker',
    CAMERA: 'Camera'
};

export const REQ_DOC_MESSAGE = [
    {
        docCategory: 'BANK_PROOF',
        label: 'Bank Documents Required',
        subLabel: 'Provide bank documents to verify your bank account.'
    },
    {
        docCategory: 'ADDRESS_PROOF',
        label: 'Address proof Required',
        subLabel: 'Provide address proof to verify your address.'
    },
    {
        docCategory: 'IDENTITY_PROOF',
        label: 'Identity proof Required',
        subLabel: 'Provide identity documents to verify your Identity.'
    }
];

export const hiddenRoutes = [
    'online-payments',
    'enable-biometric',
    'issue-refund',
    'payment-details',
    'payouts',
    'payout-details',
    'merchant-charges',
    'chargebacks',
    'account-details',
    'app-settings',
    'change-password',
    'kyc-timeline',
    'settings-notifications',
    'upload-documents',
    'user-management',
    'active-devices',
    'add-new-user',
    'user-profile',
    'update-business-details',
    'update-account-details',
    'update-bank-details',
    'bank-details',
    'faq',
    'terms-and-conditions',
    'search-transactions'
];

export const exportActiveTab = {
    EXPORT_NOW: 'export_now',
    EXPORT_VIA_EMAIL: 'export_via_email'
};

