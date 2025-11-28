import styled from "styled-components/native";

export const Background = styled.View`
  flex: 1;
  background-color: #f0f4ff;
`;

export const Container = styled.KeyboardAvoidingView`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

export const Logo = styled.Image`
  width: 150px;
  height: 120px;
`;

export const AreaInput = styled.View`
  flex-direction: row;
  align-items: center;
  width: 90%;
  height: 50px;
  background-color: #fff;
  border-radius: 8px;
  margin-bottom: 15px;
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
  elevation: 5;
`;

export const Input = styled.TextInput.attrs({
  placeholderTextColor: '#0b870299'
})`
  flex: 1;
  font-size: 16px;
  color: #000;
  margin-left: 40px;
  font-family: Georgia;
`;

export const SubmitButton = styled.TouchableOpacity`
  width: 90%;
    height: 50px;
    background-color: #0b8702d8;
    justify-content: center;
    align-items: center;
    border-radius: 8px;
    margin-top: 10px;
    font-family: Georgia;
    box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.53);
`;

export const SubmitText = styled.Text`
  color: #fff;  
    font-size: 18px;
    font-weight: bold;
    font-family: Georgia;
`;

export const Link = styled.TouchableOpacity`
  margin-top: 20px;

`;

export const LinkText = styled.Text`
  color: #1a7413d8;
  font-size: 16px;
  font-family: Georgia;
  margin-bottom: 20px;
  text-decoration: underline;
  text-decoration-color: #1a7413d8;
  opacity: 0.7;
`;

export const Texto = styled.Text`
  font-size: 26px;
    font-weight: bold;
    margin-bottom: 10px;
    color: #333;
    font-family: Georgia;
    
`;

export const Paragrafo = styled.Text`
  font-size: 18px;
    color: #666;
    margin-bottom: 30px;
    text-align: center;
    padding: 0 20px;
    font-family: Georgia;
`;

export const TextoGoogle = styled.Text`
  font-size: 15px;
    color: #333;
    margin-top: 30px;
    text-align: center;
    font-family: Georgia;
    margin-bottom: -7.5px;
    background-color: #f0f4ff;
    z-index: 1;
    padding: 0 10px;
`;

export const Divisor = styled.View`
  width: 80%;
  height: 1px;
  background-color: #3333335f;
`;

export const BotaoGoogle = styled.TouchableOpacity`
  margin-top: 30px;
  background-color: #fff;
  flex-direction: row;
  align-items: center;
  padding: 10px 20px;
  border-radius: 100px;
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
  gap: 10px;
`;

export const BotaoGoogleTexto = styled.Text`
  font-size: 16px;
  font-weight: bold;
    color: #333;
    text-align: center;
    font-family: Georgia;
`;