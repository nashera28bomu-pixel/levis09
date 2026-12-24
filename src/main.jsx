import { createRoot } from 'react-dom/client'
import ExperienceController from './components/ExperienceController'
import './styles.css'
import gsap from 'gsap'
if (matchMedia('(prefers-reduced-motion: reduce)').matches) gsap.globalTimeline.timeScale(20)
createRoot(document.getElementById('root')).render(<ExperienceController />)
