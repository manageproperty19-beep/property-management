"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_MANAGER_CAP_USD = exports.MAX_PAGE_SIZE = exports.DEFAULT_PAGE_SIZE = exports.DEFAULT_ROLE_PERMISSIONS = exports.ROLES = void 0;
exports.ROLES = {
    ADMIN: 'admin',
    MANAGER: 'manager',
    OWNER: 'owner',
    TENANT: 'tenant',
};
exports.DEFAULT_ROLE_PERMISSIONS = {
    admin: {
        canViewTenants: true,
        canAddTenants: true,
        canEditTenants: true,
        canDeleteTenants: true,
        canViewProperties: true,
        canAddProperties: true,
        canEditProperties: true,
        canDeleteProperties: true,
    },
    manager: {
        canViewTenants: true,
        canAddTenants: true,
        canEditTenants: true,
        canDeleteTenants: false,
        canViewProperties: true,
        canAddProperties: false,
        canEditProperties: true,
        canDeleteProperties: false,
    },
    owner: {
        canViewTenants: true,
        canAddTenants: false,
        canEditTenants: false,
        canDeleteTenants: false,
        canViewProperties: true,
        canAddProperties: false,
        canEditProperties: false,
        canDeleteProperties: false,
    },
    tenant: {
        canViewTenants: false,
        canAddTenants: false,
        canEditTenants: false,
        canDeleteTenants: false,
        canViewProperties: false,
        canAddProperties: false,
        canEditProperties: false,
        canDeleteProperties: false,
    },
};
exports.DEFAULT_PAGE_SIZE = 20;
exports.MAX_PAGE_SIZE = 100;
exports.DEFAULT_MANAGER_CAP_USD = 1000;
//# sourceMappingURL=constants.js.map