import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LetterForm = ({ mailboxes, addLetter }) => {
  const [formData, setFormData] = useState({
    mailboxId: mailboxes.length > 0 ? mailboxes[0]._id : '',
    recipient: '',
    message: '',
  })
  const navigate = useNavigate()

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  };

  const handleSubmit = (event) => {
    event.preventDefault()
    addLetter({ ...formData, mailboxId: Number(formData.mailboxId) })
    navigate(`/mailboxes/${formData.mailboxId}`)
  }

  return (
    <>
      <h2>New Letter</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="mailboxId">Select a Mailbox</label>
        <select id="mailboxId" name="mailboxId" value={formData.mailboxId} onChange={handleChange} required >
          {mailboxes.map((mailbox) => (
            <option key={mailbox._id} value={mailbox._id}>
              Mailbox {mailbox._id}
            </option>
          ))}
        </select>

        <label htmlFor="recipient">Recipient</label>
        <input type="text" id="recipient" name="recipient" placeholder="Recipient name" value={formData.recipient} onChange={handleChange} required/>

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" placeholder="Message" value={formData.message} onChange={handleChange} required />

        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default LetterForm