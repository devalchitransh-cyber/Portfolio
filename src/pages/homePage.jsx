import HeroSection from "../components/HeroSection"
import AboutSection from "../components/aboutme"
import EducationSection from "../components/education"
import SkillSection from "../components/skill"
import ExperienceSection from "../components/experience"
import ProjectsSection from "../components/projects"
import ContactSection from "../components/contact"
const HomePage = () =>{ 

    return(
        <div>
            <HeroSection/>
            <AboutSection/>
            <EducationSection/>
            <SkillSection/>
            <ExperienceSection/>
            <ProjectsSection/>
            <ContactSection/>
        </div>
    )
}
export default HomePage