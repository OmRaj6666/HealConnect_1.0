// pages/_app.js
import '../styles/app.scss';
import { useState } from 'react';
import { UserContext } from '@/lib/context';
import Navbar from '@/components/navbar';

export default function App({ Component, pageProps }) {
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <UserContext.Provider value={{ user, setUser, userRole, setUserRole, currentUser, setCurrentUser }}>
      <Navbar />     
      <Component {...pageProps} />
    </UserContext.Provider>
  );
}