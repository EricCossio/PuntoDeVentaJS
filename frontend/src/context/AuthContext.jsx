//Un contexto crea variables globales en el APP
import { createContext, useState, useContext } from 'react';
import { registerRequest } from '../api/auth';

export const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context)
        throw new Error("useAuth debe estar definido en un contexto ")
    return (context)

}//Fin de useAuth

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); //Cuando se carga la App --- user = null
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const singUp = async (user) => {
        try {
            const res = await registerRequest(user);
            console.log(res.data);
            setUser(res.data);
            setIsAuthenticated(true);

        } catch (error) {
            console.log(error);

        }
    };//Fin de singUp

    return (
        <AuthContext.Provider value={{
            singUp,
            user,
            isAuthenticated
        }}>
            { //Todos los componentes qe esten aqui dentro como componentes hijos(children) podran hacer uso de las variables globales

                children
            }
        </AuthContext.Provider>
    );
}//Fin de AuthProvider  