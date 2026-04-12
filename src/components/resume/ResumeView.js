import { RESUME_PDF } from '../../constants/publicAssets';

export default function ResumeView() {
  return (
    <main className="resume-page">
      <section className="resume-wrap">
        <h1>Resume</h1>
        <p className="resume-note">
          If the embedded file does not load, open it directly:
          {' '}
          <a href={RESUME_PDF} target="_blank" rel="noreferrer">
            Download PDF
          </a>
        </p>
        <iframe
          className="resume-frame"
          src={`${RESUME_PDF}#view=FitH`}
          title="Yi-An Resume"
        />
      </section>
    </main>
  );
}
