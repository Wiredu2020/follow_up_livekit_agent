import { createContext, useContext } from 'react';

export const SessionContext = createContext({ sessionStarted: false, setSessionStarted: (_: boolean) => {} });

export const useSession = () => useContext(SessionContext);