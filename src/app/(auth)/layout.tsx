import Link from "next/link";
import { ClubConnectLogo } from "@/components/icons";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-muted/40 p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <Link href="/" className="flex items-center gap-2 text-primary">
            <ClubConnectLogo className="w-8 h-8" />
            <span className="text-2xl font-bold font-headline">ClubConnect</span>
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
