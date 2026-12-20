/** App routes and store URLs. Button copy lives in components to match the shipped UI. */

export const PATH_DOWNLOAD = "/download";
export const PATH_DRIVE_WITH_US = "/drive-with-us";
export const PATH_GET_PASSENGER = "/get-passenger";
export const PATH_GET_DRIVER = "/get-driver";

export const STORE_URLS = {
  passenger: {
    ios: "https://apps.apple.com/ng/app/getdrives-set-your-fare/id6811580490",
    android:
      "https://play.google.com/store/apps/details?id=com.GetDrivesLimited.GetDrives.rider&hl=en",
  },
  driver: {
    ios: "https://apps.apple.com/ng/app/getdrives-driver-drive-earn/id6811580505",
    android:
      "https://play.google.com/store/apps/details?id=com.GetDrivesLimited.GetDrives.driver&hl=en",
  },
};

export function storeUrlFor(role, platform) {
  const urls = STORE_URLS[role];
  if (!urls) return PATH_DOWNLOAD;
  if (platform === "ios") return urls.ios;
  if (platform === "android") return urls.android;
  return role === "driver" ? PATH_GET_DRIVER : PATH_GET_PASSENGER;
}
