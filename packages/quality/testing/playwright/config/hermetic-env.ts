/** Keeps the editor of an E2E test from loading data from api.n8n.io. */
export const HERMETIC_ENV = {
	// The catalog of verified nodes is 38 MB of JSON, and each page load gets all of it.
	N8N_VERIFIED_PACKAGES_ENABLED: 'false',
	N8N_VERSION_NOTIFICATIONS_ENABLED: 'false',
	N8N_VERSION_NOTIFICATIONS_WHATS_NEW_ENABLED: 'false',
};
