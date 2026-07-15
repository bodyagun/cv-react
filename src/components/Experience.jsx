import { useState } from 'react'
import CustomInput from './CustomInput.jsx'
import '../styles/Experience.css'

export default function Experience({formData, setFormData}) {
    const [draft, setDraft] = useState({ companyName: "", positionTitle: "", startDate: "", endDate: "", jobRes: [] })
    const [resText, setResText] = useState("")

    function handleChange(e) {
        setDraft({ ...draft, [e.target.name]: e.target.value })
    }

    function handleAddEntry() {
        if (draft.companyName != "" &&
            draft.positionTitle != "" &&
            draft.startDate != "" &&
            draft.endDate != "" &&
            draft.jobRes.length > 0
        ) {
        const newEntry = { ...draft, id: Date.now() }
        setFormData([...formData, newEntry])
        setDraft({ companyName: "", positionTitle: "", startDate: "", endDate: "", jobRes: [] })
        }
    }

    function handleDelEntry(id) {
        setFormData(formData.filter((data) => data.id !== id))
    }

    function handleChangeJobRes (e) {
        setResText(e.target.value)
    }

    function handleAddJobRes() {
        if (resText !== "") {
        setDraft({ ...draft, jobRes: [...draft.jobRes, { res: resText, id: Date.now() }] })
        setResText("")
        }
    }

    function handleDelJobRes(id) {
        setDraft({ ...draft, jobRes: draft.jobRes.filter((res) => res.id !== id) })
    }

    return (
    <form onSubmit={handleAddEntry}>
        <fieldset>
            <legend>Experience</legend>
            <CustomInput label="Company Name" name="companyName" value={draft.companyName} onChange={handleChange} type="text" required />
            <CustomInput label="Position Title" name="positionTitle" value={draft.positionTitle} onChange={handleChange} type="text" required />
            <CustomInput label="Start Date" name="startDate" value={draft.startDate} onChange={handleChange} type="month" required />
            <CustomInput label="End Date" name="endDate" value={draft.endDate} onChange={handleChange} type="month" required />
            <CustomInput label="Responsibility" name="res" value={resText} onChange={handleChangeJobRes} type="text" />
            <button type="button" onClick={handleAddJobRes}>Add Responsibility</button>
            <ul>
                {draft.jobRes.map((res) => (
                    <li key={res.id}>
                    {res.res}
                    <button type="button" onClick={() => handleDelJobRes(res.id)}>Delete</button>
                    </li>
                ))}
            </ul>
            <button type="button" onClick={handleAddEntry}>Add Entry</button>
                <ul>
                    {formData.map((entry) => (
                    <li key={entry.id}>
                        {entry.companyName} — {entry.positionTitle} ({entry.startDate} to {entry.endDate})
                        <br />
                    <ul>
                        {entry.jobRes.map((res) => (
                            <li key={res.id}>{res.res}</li>
                        ))}
                    </ul>
                    <button type="button" onClick={() => handleDelEntry(entry.id)}>Delete</button>
                    </li>
                    ))}
                </ul>
        </fieldset>
    </form>
    )
}
