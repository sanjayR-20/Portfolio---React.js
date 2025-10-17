import sanjay from './Sanjay.jpg';
import './title.css';

function Title() {
    return (
        <aside className="sidebar">
            <div className="sidebar__brand">SR</div>
            <div className="sidebar__heading">
                <p className="sidebar__name">Sanjay R</p>
                <p className="sidebar__tagline">“Ready to build your next big idea!”</p>
                <p className="sidebar__pitch">
                    Dynamic Full Stack Developer mastering HTML, CSS, JavaScript, and Node.js, crafting sleek, responsive
                    web apps with relentless problem-solving curiosity.
                </p>
            </div>
            <nav className="sidebar__nav">
                <a href="#home">home</a>
                <a href="#projects">projects</a>
                <a href="#skills">skills</a>
                <a href="#about">about</a>
                <a href="#resume">resume</a>
                <a href="#contact">contact</a>
            </nav>
            <div className="sidebar__profile">
                <img src={sanjay} alt="Sanjay R" className="sidebar__avatar" />
                <p className="sidebar__tag">Currently building sleek, responsive web apps.</p>
            </div>
            <div className="sidebar__cta">
                <a className="sidebar__btn" href="#projects">View work</a>
                <a className="sidebar__btn ghost" href="#resume">Resume</a>
            </div>
            <footer className="sidebar__footer">
                <p>© 2025 Sanjay R. All rights reserved.</p>
                <p>Made with Passion..!<span aria-hidden="true">&#10084;</span></p>
                <div className="sidebar__socials">
                    <a href="https://discord.gg/vd53vtqb" target="_blank" rel="noopener noreferrer" aria-label="Discord">DC</a>
                    <a href="https://instagram.com/sanjayr.20" target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
                    <a href="https://www.linkedin.com/in/sanjay-r-2b3840328" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">IN</a>
                    <a href="https://pinterest.com/LesserLiving" target="_blank" rel="noopener noreferrer" aria-label="Pinterest">PI</a>
                    <a href="mailto:sanjayr20606@gmail.com" aria-label="Email">EM</a>
                </div>
            </footer>
        </aside>
    );
}

export default Title;