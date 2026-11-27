import {institutionProfileCapabilities} from './commercial-policy.mjs';
import {cityPageFromCatalog} from '../admin/editorial-model.mjs';

// Mismo catálogo y misma proyección que la sincronización comercial.
export function isPublishedContactVenue(catalog, venue) {
  if (!venue?.id || !venue.citySlug || venue.visible === false) return false;
  return cityPageFromCatalog(catalog, venue.citySlug)?.featuredInstitutions
    .some(card => card.id === venue.id) === true;
}

export function withPublishedContact(catalog, page) {
  if (!page) return null;
  const venue=page.institution;
  const city=catalog.cities.find(c=>c.slug===venue.citySlug);
  // Preserve the existing direct channel for editorially selected paid profiles.
  // It is independent of the stricter Premium academic form and institution card.
  const selected=Array.isArray(city?.controlPlacements)
    ? city.controlPlacements.some(p=>p.active && p.id===venue.id)
    : venue.featured!==false && venue.premium!==false && (venue.featured===true || (city?.editorialPartnerIds ?? city?.featuredInstitutionIds)?.includes(venue.id)===true);
  return {...page, institution: {...venue,
    directWhatsApp: !!city && venue.visible!==false && selected && institutionProfileCapabilities(venue).institutionWhatsApp,
    contactFeatured: isPublishedContactVenue(catalog, page.institution)}};
}
