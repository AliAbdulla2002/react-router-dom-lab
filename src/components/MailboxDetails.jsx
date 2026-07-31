import { useParams } from 'react-router-dom'

const MailboxDetails = ({ mailboxes, letters }) => {
  const { mailboxId } = useParams()
  
  const selectedBox = mailboxes.find(
    (mailbox) => mailbox._id === Number(mailboxId)
  );

  const selectedLetters = letters.filter(
    (letter) => letter.mailboxId === Number(mailboxId)
  );

  if (!selectedBox) {
    return <h2>Mailbox Not Found!</h2>;
  }

  return (
    <>
      <h2>Mailbox {selectedBox._id}</h2>
      
      <h3>Details</h3>
      <p>Boxholder: {selectedBox.boxOwner}</p>
      <p>Box Size: {selectedBox.boxSize}</p>
      
      {selectedLetters.length > 0 && (
        <>
          <h3>Letters</h3>
          {selectedLetters.map((letter, index) => (
            <div key={index}>
              <p>Dear {letter.recipient},</p>
              <p>{letter.message}</p>
            </div>
          ))}
        </>
      )}
    </>
  )
}

export default MailboxDetails