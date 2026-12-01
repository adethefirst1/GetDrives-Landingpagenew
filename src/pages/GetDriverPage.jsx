import AppRedirect from "../components/AppRedirect";

// <-- CHANGE THESE to your real Driver app store links
const DRIVER_IOS_URL = "https://apps.apple.com/us/app/getdrives-driver/id6811580505";
const DRIVER_ANDROID_URL =
  "https://play.google.com/store/apps/details?id=com.GetDrivesLimited.GetDrives.driver";

export default function GetDriverPage() {
  return (
    <AppRedirect
      role="driver"
      title="Get the GetDrives Driver app"
      iosUrl={DRIVER_IOS_URL}
      androidUrl={DRIVER_ANDROID_URL}
    />
  );
}
