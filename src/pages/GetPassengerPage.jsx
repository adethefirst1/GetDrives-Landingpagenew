import AppRedirect from "../components/AppRedirect";

// <-- CHANGE THESE to your real Passenger app store links
const PASSENGER_IOS_URL = "https://apps.apple.com/us/app/getdrives/id6811580490";
const PASSENGER_ANDROID_URL =
  "https://play.google.com/store/apps/details?id=com.GetDrivesLimited.GetDrives.rider";

export default function GetPassengerPage() {
  return (
    <AppRedirect
      role="passenger"
      title="Get the GetDrives Passenger app"
      iosUrl={PASSENGER_IOS_URL}
      androidUrl={PASSENGER_ANDROID_URL}
    />
  );
}
