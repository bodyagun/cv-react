import { useState } from 'react'
import Education from './Education'
import Experience from './Experience'
import GeneralInfo from './GeneralInfo'
import '../styles/Resume.css'

export default function Resume( {generalInfo, education, experience} ) {

    return (
    <div className='resume'>
        <div className="header">
            <p>{generalInfo.number}</p>
            <p>{generalInfo.email}</p>
            <p>{generalInfo.location}</p>
        </div>

        <div className="name">
            <p>{generalInfo.firstName}</p>
            <p>{generalInfo.lastName}</p>
        </div>

        <div className="education">
            <h2>Education</h2>
                <ul>
                    {education.map((entry) => (
                        <li key={entry.id}>
                        {entry.schoolName}, {entry.titleOfStudy} [{entry.startDate} to {entry.endDate}]
                        </li>
                    ))}
                </ul>
        </div>

        <div className="experience">
            <h2>Professional Experience</h2>
                        <ul>
                    {experience.map((entry) => (
                    <li key={entry.id}>
                        {entry.companyName}, {entry.positionTitle} [{entry.startDate} to {entry.endDate}]
                        <br />
                    <ul>
                        {entry.jobRes.map((res) => (
                            <li key={res.id}>{res.res}</li>
                        ))}
                    </ul>
                    </li>
                    ))}
                </ul>
        </div>
    </div>
    )
}