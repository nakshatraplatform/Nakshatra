import { z } from "zod/v4";
import { GENDER_OPTIONS, HEIGHT_OPTIONS, QUALIFICATION_OPTIONS, NAKSHATRA_OPTIONS } from "@/features/portfolio/blueprint-options";
import { RASHI_OPTIONS } from "@/types/portfolio";
import { SUPPORTED_SUBDIVISIONS } from "@/features/location/subdivisions";
import { brokerCustomerRelationshipRefSchema, workspaceRefSchema } from "@/features/security/public-reference";

export const discoveryPath = z.object({ workspaceRef: workspaceRefSchema, relationshipRef: brokerCustomerRelationshipRefSchema });
export const discoveryChoices = {
  gender: GENDER_OPTIONS.filter(option => option.value),
  qualification: QUALIFICATION_OPTIONS.filter(option => option.value),
  rashi: RASHI_OPTIONS.map(option => ({ value: option.key, label: option.label })),
  nakshatra: NAKSHATRA_OPTIONS.filter(option => option.value),
  regionCode: SUPPORTED_SUBDIVISIONS.map(option => ({
    value: option.subdivisionCode, label: option.name + (option.countryCode === "IN" ? ", India" : ", USA"),
  })),
  height: HEIGHT_OPTIONS.filter(option => option.value).map((option, index) => ({
    label: option.label, value: String(index + 48),
  })),
};
const choice = (options: { value: string }[]) => z.string().refine(value => options.some(option => option.value === value));
const heightBound = z.string().regex(/^(4[89]|[5-7][0-9]|8[0-4])$/).transform(Number);
export const discoveryQuery = z.strictObject({
  gender: choice(discoveryChoices.gender).optional(),
  minInches: heightBound.optional(), maxInches: heightBound.optional(),
  regionCode: choice(discoveryChoices.regionCode).optional(),
  city: z.string().trim().min(1).max(120).optional(),
  qualification: choice(discoveryChoices.qualification).optional(),
  rashi: choice(discoveryChoices.rashi).optional(),
  nakshatra: choice(discoveryChoices.nakshatra).optional(),
  after: brokerCustomerRelationshipRefSchema.optional(),
}).refine(value => (value.minInches ?? 48) <= (value.maxInches ?? 84)
  && Boolean(value.regionCode) === Boolean(value.city));
export const discoveryResult = z.discriminatedUnion("available", [
  z.strictObject({ available: z.literal(false) }),
  z.strictObject({
    available: z.literal(true), hasMore: z.boolean(),
    profiles: z.array(z.strictObject({
      relationshipRef: brokerCustomerRelationshipRefSchema, displayName: z.string().min(1).max(180),
      heightInches: z.number().int().min(48).max(84).nullable(),
      age: z.number().int().nullable().transform(value => value !== null && value >= 18 && value <= 120 ? value : null),
      location: z.string().max(240).nullable(), profession: z.string().max(200).nullable(),
      qualification: z.string().max(100).nullable(), hasPhoto: z.boolean(),
    })).max(12),
  }),
]);
export type DiscoveryPage = z.infer<typeof discoveryResult>;
