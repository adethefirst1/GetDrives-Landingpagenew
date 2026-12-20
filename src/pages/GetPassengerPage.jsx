import AppRedirect from "../components/AppRedirect";
import { STORE_URLS } from "../ctaCopy";

export default function GetPassengerPage() {
  return (
    <AppRedirect
      role="passenger"
      title="Get the GetDrives Passenger app"
      iosUrl={STORE_URLS.passenger.ios}
      androidUrl={STORE_URLS.passenger.android}
    />
  );
}
