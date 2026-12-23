import { Download, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { resumes } from '../../data/profile'
import { Screen } from '../components/Screen'

// Resume: a document card. The PDF opens in the phone's own viewer, which beats an in-page one.
const ResumeApp = () => {
  const [resume, setResume] = useState(resumes[0])

  return (
    <Screen title="Resume">
      <div role="group" aria-label="Resume language" className="mx-4 flex rounded-[9px] bg-[var(--ios-cell)] p-0.5">
        {resumes.map((item) => (
          <button
            key={item.lang}
            type="button"
            onClick={() => setResume(item)}
            aria-pressed={item.lang === resume.lang}
            className="h-8 flex-1 rounded-[7px] text-[13px] font-medium transition-colors aria-pressed:bg-[var(--ios-tint)] aria-pressed:font-semibold aria-pressed:text-white"
          >
            {item.language}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center px-8 pt-5">
        <a
          href={resume.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the resume"
          className="block w-[68%] overflow-hidden rounded-[6px] bg-white shadow-[0_6px_24px_rgb(0_0_0/0.28)] transition-opacity active:opacity-70"
        >
          <img src={resume.preview} alt="First page of the resume" draggable={false} className="block h-auto w-full" />
        </a>
        <p className="mt-6 text-[17px] font-semibold">{resume.fileName}</p>
        <p className="mt-0.5 text-[14px] text-[var(--ios-label-2)]">PDF, one page</p>
      </div>

      <div className="mt-8 space-y-3 px-4">
        <a
          href={resume.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[50px] items-center justify-center gap-2 rounded-[14px] bg-[var(--ios-tint)] text-[17px] font-semibold text-white transition-opacity active:opacity-60"
        >
          <ExternalLink aria-hidden className="size-[18px]" strokeWidth={2.4} />
          Open
        </a>
        <a
          href={resume.url}
          download={resume.fileName}
          className="flex h-[50px] items-center justify-center gap-2 rounded-[14px] bg-[var(--ios-cell)] text-[17px] font-semibold text-[var(--ios-tint)] transition-opacity active:opacity-60"
        >
          <Download aria-hidden className="size-[18px]" strokeWidth={2.4} />
          Download
        </a>
      </div>
    </Screen>
  )
}

export default ResumeApp
