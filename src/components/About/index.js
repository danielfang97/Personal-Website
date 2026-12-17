import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import AnimatedLetters from '../AnimatedLetters';
import './index.scss';
import useLetterClass from '../../hooks/useLetterClass';
// import { faAngular, faCss3, faGitAlt, faHtml5, faJsSquare, faReact } from '@fortawesome/free-brands-svg-icons';
import { faVial } from '@fortawesome/free-solid-svg-icons';
import Loader from 'react-loaders';
import { faGithub, faJava, faPython, faReact } from '@fortawesome/free-brands-svg-icons';

const About = () => {
    const letterClass = useLetterClass();

    return (
        <>
            <div className='container about-page'>
                <div className='text-zone'>
                    <h1>
                        <AnimatedLetters
                            letterClass={letterClass}
                            strArray={['A', 'b', 'o', 'u', 't', ' ', 'M', 'e']}
                            idx={15}
                        />
                    </h1>
                    <p>
                        My name is Daniel Fang. I am a PhD student in Computer Science at the
                        University of Colorado Boulder, advised by Dr. Chris Myers in the Genetic
                        Logic Lab. My research focuses on data management software for synthetic
                        biology. I lead development of SynBioHub, a repository for genetic designs,
                        and I build tools that combine software engineering with machine learning,
                        natural language processing, and human-computer interaction.
                    </p>
                    <p>
                        My primary project,{' '}
                        <a href="https://dev2.synbiohub.org/" target="_blank" rel="noopener noreferrer" style={{color: '#2AFC98' }}>
                            SynBioHub
                        </a>
                        , is built with Java and the Spring Framework, React, and Python, and is
                        deployed with Docker on Microsoft Azure. My background in biology wet labs,
                        together with my software development experience, supports work as both a
                        research scientist and a software developer. Please feel free to reach out
                        with any inquiries or proposals.
                    </p>

                    <p>
                        In my free time, I play a lot of pickleball with friends, and I ski and
                        snowboard. I also still play golf when I can, and I enjoy going to the gym.
                        Let me know if you would like to play a round of pickleball or golf, or get
                        out on the mountain.
                    </p>
                </div>
                <div className='stage-cube-cont'>
                    <div className='cubespinner'>
                        <div className='face1'>
                            <FontAwesomeIcon icon={faJava} color="#F89820" />
                        </div>
                        <div className='face2'>
                            <FontAwesomeIcon icon={faReact} color="#5ED4F4" />
                        </div>
                        <div className='face3'>
                            <FontAwesomeIcon icon={faPython} color="#2884D9" />
                        </div>
                        <div className='face4'>
                            <FontAwesomeIcon icon={faGithub} color="#24292e" />
                        </div>
                        <div className='face5'>
                            <FontAwesomeIcon icon={faVial} color="#11d62b" />
                        </div>
                        <div className='face6'>
                            <img src="/sbh3logo.png" alt="SBH3 Logo" />
                        </div>
                    </div>
                </div>
            </div>
            <Loader type="pacman" />
        </>

    )
}

export default About;