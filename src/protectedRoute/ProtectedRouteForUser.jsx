import { AuthGuard } from "./AuthGuard";
export const ProtectedRouteForUser = ({ children }) => <AuthGuard role="user">{children}</AuthGuard>;
