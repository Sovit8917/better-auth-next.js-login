import AuthGuard from "@/hocs/AuthGuard";
import { ReactNode } from "react";

const Layout = async ({ children }: { children: ReactNode }) => {
  return (
    <AuthGuard>
      {children}
    </AuthGuard>
  );
};

export default Layout;
