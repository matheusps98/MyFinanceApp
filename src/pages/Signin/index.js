import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Background, Container, Logo, AreaInput, Input, SubmitButton, SubmitText, Link, LinkText, Paragrafo,Texto,TextoGoogle, Divisor, BotaoGoogle, BotaoGoogleTexto} from "./styles";
import styled from "styled-components/native";
import LogoImg from "../../assets/Logo.png";
import SignUp from "../SignUp";

import IconFont from "@react-native-vector-icons/fontawesome6";

import { useNavigation } from '@react-navigation/native';


export default function SignIn() {
  const navigation = useNavigation();

  const handleSignUp = () => {
    navigation.navigate('SignUp');
  }
  return (
    <Background>
      <Container>
        <Logo
        source={LogoImg}
        />
        <Texto>Faça Login!</Texto>
        <Paragrafo>Bem-vindo ao MyFinanceApp!</Paragrafo>
        <AreaInput>
        <IconFont name="envelope" size={20} color="#16980d7e"  iconStyle="solid" style={Styles.icon} />
          <Input 
            placeholder="Email"
            autoCorrect={false}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </AreaInput>
        <AreaInput>
        <IconFont name="lock" size={20} color="#16980d7e" iconStyle="solid" style={Styles.icon} />
          <Input 
            placeholder="Senha"
            autoCorrect={false}
            autoCapitalize="none"
            secureTextEntry={true}
          />
        </AreaInput>

        <SubmitButton activeOpacity={0.8}>
          <SubmitText>Acessar</SubmitText>
        </SubmitButton>
        
        <Link onPress={handleSignUp}>
          <LinkText>Criar uma conta?</LinkText>
        </Link>

        <TextoGoogle>Ou faça login com</TextoGoogle>

        <Divisor />

        <BotaoGoogle>
          <Image style={Styles.iconGoogle} source={require('../../assets/google.png')} />
          <BotaoGoogleTexto>Entrar com Google</BotaoGoogleTexto>
        </BotaoGoogle>
        

      </Container>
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

  }
})