import { createProperty } from '@lib/properties/createProperty';
import { Property, PropertyInput } from '@lib/properties/types';

export class PropertyService {
  create(input: PropertyInput): Property { return createProperty(input); }
}

export const propertyService = new PropertyService();
