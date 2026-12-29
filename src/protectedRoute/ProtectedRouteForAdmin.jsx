import { AuthGuard } from "./AuthGuard";
export const ProtectedRouteForAdmin = ({ children }) => <AuthGuard role="admin">{children}</AuthGuard>;
