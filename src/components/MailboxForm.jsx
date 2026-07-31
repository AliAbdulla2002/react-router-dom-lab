import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const MailboxForm = ({ addBox }) => {
    const [formData, setFormData] = useState({
        boxOwner: '',
        boxSize: 'Small',
    })
    const navigate = useNavigate()

    const handleChange = (event) => {
        setFormData({ ...formData, [event.target.name]: event.target.value })
    };

    const handleSubmit = (event) => {
        event.preventDefault()
        addBox(formData)
        navigate('/mailboxes')
    }

    return (
        <>
            <h2>New Mailbox</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="boxOwner">Enter a Boxholder:</label>
                <input
                    type="text" id="boxOwner" name="boxOwner" placeholder="Boxholder name" value={formData.boxOwner} onChange={handleChange} required/>

                <label htmlFor="boxSize">Select a Box Size:</label>
                <select id="boxSize" name="boxSize" value={formData.boxSize} onChange={handleChange}>
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                </select>

                <button type="submit">Submit</button>
            </form>
        </>
    )
}

export default MailboxForm