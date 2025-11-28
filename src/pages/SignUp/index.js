import React, { useContext, useState, useRef } from "react";
import { View, Text, StyleSheet, Image, KeyboardAvoidingView, Platform, ScrollView, TouchableWithoutFeedback, Keyboard } from "react-native";
import { Background, Container, Logo, AreaInput, Input, SubmitButton, SubmitText, Link, LinkText, Paragrafo, Texto } from "./../Signin/styles";
import LogoImg from "../../assets/Logo.png";
import IconFont from "@react-native-vector-icons/fontawesome6";
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from "expo-status-bar";

import { AuthContext } from '../../contexts/auth';
import { ActivityIndicator } from "react-native";

export default function SignUp() {
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const {SignUp} = useContext(AuthContext);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [focusedField, setFocusedField] = useState(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  async function handleSignUp() {
    if (nome === '' || email === '' || password === '') {
      alert('Por favor, preencha todos os campos para se cadastrar.');
      return;
    }
    if (email.indexOf('@') === -1) {
      alert('Por favor, insira um endereço de email válido.');
      return;
    }
    if (password.length < 6) {
      alert('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    if (nome.length < 3) {
      alert('O nome deve ter pelo menos 3 caracteres.');
      return;
    }
    setLoading(true);
    const result = await SignUp(email, password, nome);

    if (result.success) {
      
      // aguarda 2000ms antes de fazer goBack (mantém o spinner visível)
      setTimeout(() => {
        setLoading(false);
        if (navigation.canGoBack?.()) {
          navigation.goBack();
        } else {
          navigation.navigate('Signin');
        }
        alert('Cadastro realizado com sucesso! Você já pode fazer login.');
      }, 2000);
    } else {
      setLoading(false);
      
      // validação específica para email já cadastrado
      if (result.error && (result.error.toLowerCase().includes('email') || result.error.toLowerCase().includes('já cadastrado') || result.error.toLowerCase().includes('already') || result.error.toLowerCase().includes('existe'))) {
        alert('Email já cadastrado. Por favor, utilize outro email ou faça login.');
      } else {
        alert('Erro ao cadastrar: ' + result.error);
      }
    }
  }

  return (
    <Background>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps={'handled'}
            showsVerticalScrollIndicator={false}
          >
            <Container>
              <StatusBar style="light" />
              <Logo source={LogoImg} />

              <Texto>Faça Seu Cadastro</Texto>
              <Paragrafo>Crie sua conta para começar a gerenciar suas finanças.</Paragrafo>

              <AreaInput style={focusedField === 'name' && Styles.focusedInput}>
                <IconFont name="person" size={20} color={focusedField === 'name' ? '#0b8702' : '#16980d7e'} iconStyle="solid" style={Styles.icon} />
                <Input
                  ref={nameRef}
                  placeholder="Nome Completo"
                  autoCorrect={true}
                  autoCapitalize="words"
                  keyboardType="default"
                  value={nome}
                  onChangeText={(text) => setNome(text)}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                />
              </AreaInput>

              <AreaInput style={focusedField === 'email' && Styles.focusedInput}>
                <IconFont name="envelope" size={20} color={focusedField === 'email' ? '#0b8702' : '#16980d7e'} iconStyle="solid" style={Styles.icon} />
                <Input
                  ref={emailRef}
                  placeholder="Email"
                  autoCorrect={false}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={(text) => setEmail(text)}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                />
              </AreaInput>

              <AreaInput style={focusedField === 'password' && Styles.focusedInput}>
                <IconFont name="lock" size={20} color={focusedField === 'password' ? '#0b8702' : '#16980d7e'} iconStyle="solid" style={Styles.icon} />
                <Input
                  ref={passwordRef}
                  placeholder="Senha"
                  autoCorrect={false}
                  autoCapitalize="none"
                  secureTextEntry={true}
                  value={password}
                  onChangeText={(text) => setPassword(text)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                />
              </AreaInput>

              <SubmitButton onPress={handleSignUp} disabled={loading} activeOpacity={0.8}>
                {loading ? <ActivityIndicator size="large" color="#fff" /> : <SubmitText>Cadastrar</SubmitText>}
              </SubmitButton>

              <Link onPress={() => navigation.goBack()}>
                <LinkText>Já tem uma conta?</LinkText>
              </Link>

            </Container>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Background>
  );
}

const Styles = StyleSheet.create({
  icon: {
    position: 'absolute',
    left: 13,
    zIndex: 1,
  },
  iconGoogle: {
    width: 30,
    height: 30,
  },
  focusedInput: {
    backgroundColor: '#e8f5e9',
    borderWidth: 2,
    borderColor: '#0b8702',
    shadowColor: '#0b8702',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 10,
  }
});