import { useState } from 'react'
import CustomInput from './CustomInput.jsx'
import '../styles/GeneralInfo.css'

export default function GeneralInfo({formData, setFormData}) {
    const [draft, setDraft] = useState(formData)
    const [locked, setLocked] = useState(false)

    function handleChange(e) {
        setDraft({ ...draft, [e.target.name]: e.target.value })
    }

    function handleSubmit(e) {
        e.preventDefault()
        setLocked(true)
        setFormData(draft)
    }

    function handleEdit(e) {
        e.preventDefault()
        setLocked(false)
    }

    return (
        <form onSubmit={handleSubmit}>
            <fieldset>
                <legend>General Info</legend>
                <button type="button" onClick={handleEdit} className={locked ? "" : "hidden"}>Edit</button>
                <CustomInput label="First Name" name="firstName" value={draft.firstName} onChange={handleChange} type="text" required disabled={locked}/>
                <CustomInput label="Last Name" name="lastName" value={draft.lastName} onChange={handleChange} type="text" required disabled={locked}/>
                <CustomInput label="E-Mail" name="email" value={draft.email} onChange={handleChange} type="text" required disabled={locked}/>
                <CustomInput label="Phone Number" name="number" value={draft.number} onChange={handleChange} type="text" required disabled={locked}/>
                <CustomInput label="Location" name="location" value={draft.location} onChange={handleChange} type="text" required disabled={locked}/>
                <button type="submit" disabled={locked}>Save</button>
            </fieldset>
        </form>
    )

}