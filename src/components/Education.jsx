import { useState } from 'react'
import CustomInput from './CustomInput.jsx'
import '../styles/Education.css'

export default function Education({formData, setFormData}) {
    const [draft, setDraft] = useState({ schoolName: "", titleOfStudy: "", startDate: "", endDate: "" })

    function handleChange(e) {
        setDraft({ ...draft, [e.target.name]: e.target.value })
    }

    function handleAddEntry() {
        if (draft.schoolName != "" &&
            draft.titleOfStudy != "" &&
            draft.startDate != "" &&
            draft.endDate != ""
        ) {
        const newEntry = { ...draft, id: Date.now() }
        setFormData([...formData, newEntry])
        setDraft({ schoolName: "", titleOfStudy: "", startDate: "", endDate: "" });
        }
    }

    function handleDelEntry(id) {
        setFormData(formData.filter((data) => data.id !== id))
    }

    return (
        <form onSubmit={handleAddEntry}>
            <fieldset>
                <legend>Education</legend>
                <CustomInput label="School Name" name="schoolName" value={draft.schoolName} onChange={handleChange} type="text" required />
                <CustomInput label="Title of Study" name="titleOfStudy" value={draft.titleOfStudy} onChange={handleChange} type="text" required />
                <CustomInput label="Start Date" name="startDate" value={draft.startDate} onChange={handleChange} type="month" required />
                <CustomInput label="End Date" name="endDate" value={draft.endDate} onChange={handleChange} type="month" required />
                <button type="button" onClick={handleAddEntry}>Add Entry</button>
                <ul>
                    {formData.map((entry) => (
                        <li key={entry.id}>
                        {entry.schoolName} — {entry.titleOfStudy} ({entry.startDate} to {entry.endDate})
                        <button type="button" onClick={() => handleDelEntry(entry.id)}>Delete</button>
                        </li>
                    ))}
                </ul>
            </fieldset>
        </form>
    )

}

