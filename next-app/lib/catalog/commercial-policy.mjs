/** Profile presentation approved by GET on 2026-10-30.
 * Editorial placement is deliberately not evidence of a paid subscription.
 * Missing/unknown plans remain pending; no catalog data is changed here.
 */
function planName(institution) {
 return typeof institution?.plan==='string'
  ? institution.plan.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase()
  : '';
}
export function institutionProfileTier(institution) {
 const plan=planName(institution);
 if(plan==='premium'||plan==='profesional')return 'paid';
 if(plan==='basico')return 'free';
 return 'pending';
}

export function institutionProfileCapabilities(institution) {
 const tier=institutionProfileTier(institution),paid=tier==='paid';
 return Object.freeze({tier,classificationPending:tier==='pending',
  animatedCover:paid,gallery:paid,institutionWhatsApp:paid,
  maxFeaturedCareers:paid?5:0});
}

// Placement is editorial; entitlement comes only from this territorial venue's plan.
export function isPremiumInstitution(institution) {
 return planName(institution)==='premium';
}
