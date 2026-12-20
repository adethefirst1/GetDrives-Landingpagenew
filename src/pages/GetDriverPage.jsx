import AppRedirect from "../components/AppRedirect";
import { STORE_URLS } from "../ctaCopy";

export default function GetDriverPage() {
  return (
    <AppRedirect
      role="driver"
      title="Get the GetDrives Driver app"
      iosUrl={STORE_URLS.driver.ios}
      androidUrl={STORE_URLS.driver.android}
    />
  );
}
