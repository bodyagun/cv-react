import { useState } from 'react'
import Education from './components/Education'
import Experience from './components/Experience'
import GeneralInfo from './components/GeneralInfo'
import Resume from './components/Resume'
import "./styles/index.css"

function App() {
    const [generalInfo, setGeneralInfo] = useState({
        firstName: "",
        lastName: "",
        email: "",
        number: "",
        location: "",
    })

    const [education, setEducation] = useState([])

    const [experience, setExperience] = useState([])

    const [showPreview, setShowPreview] = useState(false)

return (
  <div>
    {showPreview ? (
      <Resume generalInfo={generalInfo} education={education} experience={experience} />
    ) : (
      <>
        <GeneralInfo formData={generalInfo} setFormData={setGeneralInfo} />
        <Education formData={education} setFormData={setEducation} />
        <Experience formData={experience} setFormData={setExperience} />
      </>
    )}
    <button onClick={() => setShowPreview(!showPreview)}>
      {showPreview ? "Back to Edit" : "Preview CV"}
    </button>
  </div>
)
}

export default App;