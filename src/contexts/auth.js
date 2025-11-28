import React, { createContext, useState, useEffect } from "react";
import api from "../services/api";
import { useNavigation } from '@react-navigation/native';

export const AuthContext = createContext({});

function AuthProvider({ children }) {
  const [user, setUser] = useState({
    nome: "Usuário Teste",
    email: "teste@teste.com",
  });

    const navigation = useNavigation();
  

  async function SignUp(email, password, nome) {
    try {
      const response = await api.post("/users", {
        name: nome,
        email: email,
        password: password,
      });
      console.log("Usuário cadastrado com sucesso:", response.data);
      setUser(response.data);
      return { success: true, data: response.data };
    } catch (error) {
      // tenta extrair a mensagem de erro em diversos formatos possíveis
      let message = 'Erro desconhecido';
      
      if (error.response?.data?.message) {
        message = error.response.data.message;
      } else if (error.response?.data?.error) {
        message = error.response.data.error;
      } else if (error.response?.data?.errors && Array.isArray(error.response.data.errors)) {
        message = error.response.data.errors.map(e => e.message || e).join(', ');
      } else if (error.response?.data) {
        // se a resposta for um objeto, tenta usar como string
        message = typeof error.response.data === 'string' ? error.response.data : JSON.stringify(error.response.data);
      } else if (error.message) {
        message = error.message;
      }
      
      console.log('Erro capturado:', {
        status: error.response?.status,
        message: message,
        fullResponse: error.response?.data
      });
      
      return { success: false, error: message };
    }
  }

  return (
    <AuthContext.Provider value={{ user, SignUp }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
