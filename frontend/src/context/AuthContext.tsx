import { createContext, useState } from "react";
import type { User } from "../Types";


type AuthContextType = {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
};

export const AuthContext = createContext<AuthContextType | null>(null);

function AuthProvider({ children }: { children: React.ReactNode }) {

    const [user, setUser] = useState<User | null>(null);
    
    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;






// Login
// ↓
// setUser(currentUser)
// ↓
// React state stores logged-in user
// ↓
// All components access current user using AuthContext

// No localStorage confusion anymore.

// One important improvement:

// Instead of creating User type again here, import it from Types