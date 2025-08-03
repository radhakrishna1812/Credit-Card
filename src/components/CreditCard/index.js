// Write your code here
import {useState} from 'react'
import {
  CreditCardContainer,
  CreditCardDisplay,
  CreditCardNumber,
  CreditCardHolderName,
  CreditCardForm,
  CreditCardHeading,
  CreditCardInput,
} from './styledComponents'

const CreditCard = () => {
  const [cardNumber, setCardNumber] = useState('')
  const [cardHolderName, setCardHolderName] = useState('')

  const onChangeCardNumber = event => {
    setCardNumber(event.target.value)
  }

  const onChangeCardHolderName = event => {
    setCardHolderName(event.target.value)
  }

  return (
    <CreditCardContainer>
      <CreditCardDisplay data-testid="creditCard">
        <CreditCardNumber>
          {cardNumber || '#### #### #### ####'}
        </CreditCardNumber>
        <CreditCardHolderName>
          {cardHolderName.toUpperCase() || 'CARDHOLDER NAME'}
        </CreditCardHolderName>
      </CreditCardDisplay>
      <CreditCardForm>
        <CreditCardHeading>Payment Method</CreditCardHeading>
        <CreditCardHeading>CREDIT CARD</CreditCardHeading>
        <CreditCardInput
          type="text"
          placeholder="Card Number"
          value={cardNumber}
          onChange={onChangeCardNumber}
        />
        <CreditCardInput
          type="text"
          placeholder="Cardholder Name"
          value={cardHolderName}
          onChange={onChangeCardHolderName}
        />
      </CreditCardForm>
    </CreditCardContainer>
  )
}

export default CreditCard
