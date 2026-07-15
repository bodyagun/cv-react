import '../styles/CustomInput.css'

export default function CustomInput({ label, name, value, onChange, type, disabled }) {
    return (
        <label>
            {label}
            <input name={name} type={type} value={value} onChange={onChange} disabled={disabled}
            />
        </label>
    )
}