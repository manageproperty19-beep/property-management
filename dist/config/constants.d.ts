export declare const ROLES: {
    readonly ADMIN: "admin";
    readonly MANAGER: "manager";
    readonly OWNER: "owner";
    readonly TENANT: "tenant";
};
export type UserRoleType = (typeof ROLES)[keyof typeof ROLES];
export declare const DEFAULT_ROLE_PERMISSIONS: {
    readonly admin: {
        readonly canViewTenants: true;
        readonly canAddTenants: true;
        readonly canEditTenants: true;
        readonly canDeleteTenants: true;
        readonly canViewProperties: true;
        readonly canAddProperties: true;
        readonly canEditProperties: true;
        readonly canDeleteProperties: true;
    };
    readonly manager: {
        readonly canViewTenants: true;
        readonly canAddTenants: true;
        readonly canEditTenants: true;
        readonly canDeleteTenants: false;
        readonly canViewProperties: true;
        readonly canAddProperties: false;
        readonly canEditProperties: true;
        readonly canDeleteProperties: false;
    };
    readonly owner: {
        readonly canViewTenants: true;
        readonly canAddTenants: false;
        readonly canEditTenants: false;
        readonly canDeleteTenants: false;
        readonly canViewProperties: true;
        readonly canAddProperties: false;
        readonly canEditProperties: false;
        readonly canDeleteProperties: false;
    };
    readonly tenant: {
        readonly canViewTenants: false;
        readonly canAddTenants: false;
        readonly canEditTenants: false;
        readonly canDeleteTenants: false;
        readonly canViewProperties: false;
        readonly canAddProperties: false;
        readonly canEditProperties: false;
        readonly canDeleteProperties: false;
    };
};
export declare const DEFAULT_PAGE_SIZE = 20;
export declare const MAX_PAGE_SIZE = 100;
export declare const DEFAULT_MANAGER_CAP_USD = 1000;
