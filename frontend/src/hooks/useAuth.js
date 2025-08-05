// hooks/useAuth.js
import { useEffect, useState } from 'react';
import { getUsuario } from '../utils/auth';

const useAuth = () => {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const user = getUsuario();
    if (user) {
      setUsuario(user);
    }
  }, []);

  return { usuario, isLogged: !!usuario };
};

export default useAuth;
