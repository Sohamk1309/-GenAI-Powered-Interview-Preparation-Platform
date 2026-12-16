import React from 'react'
import "../auth.form.scss"

/*
 * Shared shell for the Login and Register screens.
 * The left side shows a real-looking excerpt of what the app produces,
 * so people see the product instead of a list of marketing claims.
 */
const AuthLayout = ({ title, subtitle, children, footer }) => {
    return (
        <div className="auth-page">
            <aside className="auth-aside" aria-hidden="true">
                <p className="auth-wordmark">InterviewAI</p>

                <div className="auth-aside__body">
                    <h2>Prepare for the interview you actually have.</h2>
                    <p className="auth-aside__lede">
                        Paste a job description and your resume. You get the questions that
                        role is likely to ask, why they ask them, and how to answer.
                    </p>

                    <p className="sample-caption">Example from a plan</p>
                    <figure className="sample">
                        <figcaption className="sample__meta">
                            <span>Software Engineer</span>
                            <span>Match 72%</span>
                        </figcaption>

                        <p className="sample__question">
                            How would you design a URL shortener that handles millions of requests a day?
                        </p>

                        <dl className="sample__notes">
                            <div>
                                <dt>Why they ask</dt>
                                <dd>To see how you break an open problem into parts and reason about scale.</dd>
                            </div>
                            <div>
                                <dt>How to answer</dt>
                                <dd>Clarify the requirements first, then sketch the API and data model, and finish with caching, ID generation and what breaks first under load.</dd>
                            </div>
                        </dl>

                        <div className="sample__gaps">
                            <span className="gap gap--high">System design</span>
                            <span className="gap gap--medium">Databases</span>
                            <span className="gap gap--low">Unit testing</span>
                        </div>
                    </figure>
                </div>
            </aside>

            <main className="auth-main">
                <div className="auth-card">
                    <p className="auth-wordmark auth-wordmark--mobile">InterviewAI</p>
                    <header className="auth-card__header">
                        <h1>{title}</h1>
                        <p>{subtitle}</p>
                    </header>

                    {children}

                    <p className="auth-card__footer">{footer}</p>
                </div>
            </main>
        </div>
    )
}

export default AuthLayout
