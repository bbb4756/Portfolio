// Keep the approved presentation opt-in in Production; never change the CMS namespace.
export function isOndajiReleaseEnabled() {
  return process.env.CMS_ENVIRONMENT === "preview" || (
    process.env.CMS_ENVIRONMENT === "production" && process.env.ONDAJI_APPROVED_RELEASE === "true"
  );
}
