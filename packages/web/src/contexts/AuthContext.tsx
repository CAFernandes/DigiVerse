import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface User {
  id: string;
  token: string;
}

interface AuthContextData {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (credentials: { token: string; refreshToken: string }) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored token on mount
    const storedToken = localStorage.getItem('@digimon:token');
    const storedRefreshToken = localStorage.getItem('@digimon:refreshToken');

    if (storedToken) {
      setUser({
        id: 'user',
        token: storedToken
      });
    }

    setIsLoading(false);
  }, []);

  const signIn = (credentials: { token: string; refreshToken: string }) => {
    console.log('[AuthContext] signIn chamado com:', {
      hasToken: !!credentials.token,
      hasRefreshToken: !!credentials.refreshToken,
      tokenLength: credentials.token?.length,
      refreshTokenLength: credentials.refreshToken?.length
    });

    localStorage.setItem('@digimon:token', credentials.token);
    localStorage.setItem('@digimon:refreshToken', credentials.refreshToken);

    console.log('[AuthContext] Tokens salvos no localStorage');
    console.log('[AuthContext] Verificando localStorage:', {
      token: localStorage.getItem('@digimon:token')?.substring(0, 20) + '...',
      refreshToken: localStorage.getItem('@digimon:refreshToken')?.substring(0, 20) + '...'
    });

    setUser({
      id: 'user',
      token: credentials.token
    });
  };

  const signOut = () => {
    localStorage.removeItem('@digimon:token');
    localStorage.removeItem('@digimon:refreshToken');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        signIn,
        signOut
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
