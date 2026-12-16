import React, { useState } from 'react'

/* Labelled input. Password fields get a show/hide toggle. */
const FormField = ({ id, label, type = "text", hint, ...inputProps }) => {
    const [ visible, setVisible ] = useState(false)
    const isPassword = type === "password"

    return (
        <div className="field">
            <label htmlFor={id}>{label}</label>
            <div className="field__control">
                <input id={id} name={id} type={isPassword && visible ? "text" : type} {...inputProps} />
                {isPassword && (
                    <button
                        type="button"
                        className="field__toggle"
                        onClick={() => setVisible((v) => !v)}
                        aria-label={visible ? "Hide password" : "Show password"}
                    >
                        {visible ? "Hide" : "Show"}
                    </button>
                )}
            </div>
            {hint && <span className="field__hint">{hint}</span>}
        </div>
    )
}

export default FormField
