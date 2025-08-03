// Style your elements here
import styled from 'styled-components'

export const CreditCardContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #3b4b69;
  padding: 20px;
  flex-direction: column;
  gap: 40px;

  @media screen and (min-width: 768px) {
    flex-direction: row;
    gap: 60px;
  }
`

export const CreditCardDisplay = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/hooks/credit-card-bg.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  width: 300px;
  height: 190px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 32px 24px 24px 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);

  @media screen and (min-width: 768px) {
    width: 350px;
    height: 220px;
    padding: 40px 32px 32px 32px;
  }
`

export const CreditCardNumber = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 500;
  margin: 0;
  letter-spacing: 2px;

  @media screen and (min-width: 768px) {
    font-size: 18px;
  }
`

export const CreditCardHolderName = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 12px;
  font-weight: 500;
  margin: 0;
  letter-spacing: 1px;

  @media screen and (min-width: 768px) {
    font-size: 14px;
  }
`

export const CreditCardForm = styled.div`
  background-color: #ffffff;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 350px;
`

export const CreditCardHeading = styled.h1`
  color: #344e7a;
  font-family: 'Roboto';
  font-size: 24px;
  font-weight: 500;
  margin-top: 0;
  margin-bottom: 24px;
  text-align: center;

  @media screen and (min-width: 768px) {
    font-size: 28px;
    margin-bottom: 32px;
  }
`

export const CreditCardInput = styled.input`
  background-color: #d3d9e0;
  border: 1px solid #c3cad9;
  border-radius: 8px;
  color: #475569;
  font-size: 16px;
  font-weight: 400;
  padding: 16px;
  width: 100%;
  margin-bottom: 16px;
  outline: none;
  font-family: 'Roboto';

  &::placeholder {
    color: #475569;
    opacity: 0.7;
  }

  &:focus {
    border-color: #344e7a;
    box-shadow: 0 0 0 2px rgba(52, 78, 122, 0.2);
  }

  &:last-child {
    margin-bottom: 0;
  }

  @media screen and (min-width: 768px) {
    padding: 18px;
    font-size: 16px;
  }
`
