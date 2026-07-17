import { AccountDashboard } from "@/components/account/AccountDashboard";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "My Account",
  path: "/account",
  description:
    "Manage your orders, rewards, beauty profile, and saved routines.",
});

export default function AccountPage() {
  return <AccountDashboard />;
}
