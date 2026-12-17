import './index.scss';
import { Link, NavLink } from 'react-router-dom';
import Logo1 from '../../assets/images/logo-no-background.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faHome, faUser, faUserGroup, faFile, faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faGoogleScholar, faLinkedin } from '@fortawesome/free-brands-svg-icons';

const Sidebar = () => {
    return (
        <div className='nav-bar'>
            <Link className='logo' to='/' aria-label='Home'>
                <img className='sub-logo' src={Logo1} alt='' />
            </Link>
            <nav aria-label='Primary'>
                <NavLink end aria-label='Home' to="/">
                    <FontAwesomeIcon icon={faHome} color='#4d4d4e' />
                </NavLink>
                <NavLink aria-label='About' className="about-link" to="/about">
                    <FontAwesomeIcon icon={faUser} color='#4d4d4e' />
                </NavLink>
                <NavLink aria-label='Projects' className="projects-link" to="/projects">
                    <FontAwesomeIcon icon={faBriefcase} color='#4d4d4e' />
                </NavLink>
                <a aria-label='CV' className="cv-link" href="/files/CV.pdf" target="_blank" rel="noopener noreferrer">
                    <FontAwesomeIcon icon={faFile} color='#4d4d4e'/>
                </a>
                <NavLink aria-label='Contact' className="contact-link" to="/contact">
                    <FontAwesomeIcon icon={faEnvelope} color='#4d4d4e' />
                </NavLink>
            </nav>
            <ul>
                <li>
                    <a aria-label='LinkedIn' target='_blank' rel='noreferrer' href='https://www.linkedin.com/in/danielfang97/'>
                        <FontAwesomeIcon icon={faLinkedin} color="#4d4d4e" />
                    </a>
                </li>
                <li>
                    <a aria-label='GitHub' target='_blank' rel='noreferrer' href='https://github.com/danielfang97'>
                        <FontAwesomeIcon icon={faGithub} color="#4d4d4e" />
                    </a>
                </li>
                <li>
                    <a aria-label='Genetic Logic Lab' target='_blank' rel='noreferrer' href='https://geneticlogiclab.org'>
                        <FontAwesomeIcon icon={faUserGroup} color="#4d4d4e" />
                    </a>
                </li>
                <li>
                    <a aria-label='Google Scholar' target='_blank' rel='noreferrer' href='https://scholar.google.com/citations?user=HSQwW20AAAAJ&hl=en'>
                        <FontAwesomeIcon icon={faGoogleScholar} color="#4d4d4e" />
                    </a>
                </li>
            </ul>
        </div>
    );
};

export default Sidebar;
