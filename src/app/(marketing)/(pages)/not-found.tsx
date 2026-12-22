import StatusPage from "@/app/(marketing)/components/shared/status-page";

export const metadata = { title: "Page not found" };

const NotFound = () => {
  return <StatusPage title="404" lines={["Page not found"]} />;
};

export default NotFound;
