"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUnitSchema = exports.createUnitSchema = exports.updatePropertySchema = exports.createPropertySchema = void 0;
const zod_1 = require("zod");
exports.createPropertySchema = zod_1.z.object({
    name: zod_1.z.string().min(2, 'Property name must be at least 2 characters'),
    type: zod_1.z.string().optional().default('Multi-Family Residential'),
    address: zod_1.z.string().optional().default('123 Main St'),
    city: zod_1.z.string().optional().default('Brooklyn'),
    state: zod_1.z.string().optional().default('NY'),
    zipCode: zod_1.z.string().optional().default('11215'),
    yearBuilt: zod_1.z.number().int().min(1800).max(2030).optional(),
    imageUrl: zod_1.z.string().optional(),
    amenities: zod_1.z.array(zod_1.z.string()).optional(),
    managerId: zod_1.z.number().int().optional(),
    ownerId: zod_1.z.number().int().optional(),
    accessNotes: zod_1.z.string().optional(),
    units: zod_1.z.array(zod_1.z.any()).optional(),
    parkingStalls: zod_1.z.array(zod_1.z.any()).optional(),
}).passthrough();
exports.updatePropertySchema = exports.createPropertySchema.partial();
exports.createUnitSchema = zod_1.z.object({
    propertyId: zod_1.z.number().int().optional(),
    unitNumber: zod_1.z.string().min(1, "Unit number required e.g. 'A-101'").optional().default('A-101'),
    floor: zod_1.z.number().int().optional().default(1),
    bedrooms: zod_1.z.number().int().min(0).max(100).optional().default(1),
    bathrooms: zod_1.z.number().min(0.5).max(100).optional().default(1),
    sqft: zod_1.z.number().int().positive().optional().default(750),
    rentAmount: zod_1.z.number().positive('Rent must be positive decimal').optional().default(2000),
    depositAmount: zod_1.z.number().nonnegative().optional().default(0),
    status: zod_1.z.enum(['Occupied', 'Vacant', 'Maintenance', 'Reserved']).optional().default('Vacant'),
}).passthrough();
exports.updateUnitSchema = exports.createUnitSchema.partial().omit({ propertyId: true });
//# sourceMappingURL=property.validator.js.map