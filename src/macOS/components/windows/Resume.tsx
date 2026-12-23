import WindowControls from '../WindowControls';
import WindowWrapper from '../../hoc/WindowWrapper';
import { useState } from 'react';
import { Download } from 'lucide-react';
import { resumes } from '../../../data/profile';
import { pdfjs, Document, Page } from "react-pdf";
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

// The page keeps A4 proportions but never taller than the screen, so the window always fits.
const pageHeight = () => Math.min(842, Math.max(420, window.innerHeight - 150));

const Resume = () => {
    const [resume, setResume] = useState(resumes[0]);

    return (
    <>
        <div id="window-header">
            <WindowControls target="resume"/>
            <h2>{resume.title}.pdf</h2>

            <div role="group" aria-label="Resume language" className="mr-3 flex rounded-md bg-black/25 p-0.5 text-xs">
                {resumes.map((item) => (
                    <button
                        key={item.lang}
                        type="button"
                        onClick={() => setResume(item)}
                        aria-pressed={item.lang === resume.lang}
                        className="cursor-pointer rounded-[5px] px-2.5 py-0.5 transition-colors aria-pressed:bg-white/20 aria-pressed:text-white"
                    >
                        {item.language}
                    </button>
                ))}
            </div>

            <a href={resume.url} download={resume.fileName} className='cursor-pointer' title='Download resume'>
                <Download className='icon' />
            </a>
        </div>
        {/* Keep the A4 space while the other language loads, so the window does not jump. */}
        <div style={{ height: pageHeight(), width: pageHeight() / Math.SQRT2 }}>
        <Document file={resume.url} loading={null}>
            <Page pageNumber={1} height={pageHeight()} renderTextLayer renderAnnotationLayer/>
        </Document>
        </div>

    </>
  )
}
const ResumeWindow = WindowWrapper(Resume, "resume");
export default ResumeWindow;