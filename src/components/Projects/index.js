import './index.scss';
import AnimatedLetters from '../AnimatedLetters';
import { useCallback, useState } from 'react';
import Loader from 'react-loaders';
import ProjectModal from './ProjectModal';
import useLetterClass from '../../hooks/useLetterClass';

const Projects = () => {
    const letterClass = useLetterClass();
    const [selectedProject, setSelectedProject] = useState(null);

    const projects = [
        {
            id: 1, title: 'SynBioHub2/3',
            shortdesc: 'Frontend redesign and repository architecture',
            meta: 'Genetic Logic Lab · Aug. 2022 – Present',
            desc: `SynBioHub is a design repository for synthetic biology. Researchers upload DNA 
            and protein designs, share them by link, and search parts and designs collected from 
            several sources. SynBioHub2 rebuilds the interface in React, and SynBioHub3 advances a 
            decoupled architecture for SBOL data. The repository is deployed with Docker, stores SBOL 
            data in a Virtuoso triplestore, and uses Java Spring Boot for the backend. The SynBioHub2 
            manuscript, An Enhanced Design Repository for Synthetic Biology, is under review. The link 
            opens the development instance at dev2.synbiohub.org, which is planned to move to 
            synbiohub.org in early 2027.`,
            imgUrl: '/sbh3logo.png',
            link: 'https://dev2.synbiohub.org',
            backgroundSize: 'contain'

        },
        {
            id: 4, title: 'SynBioHub User Study',
            shortdesc: 'Task-based usability study of SynBioHub',
            meta: 'Genetic Logic Lab · 2026',
            desc: `This comparative usability study asked participants to complete the same tasks 
            in SynBioHub1 and SynBioHub2, covering account setup, discovery, visualization, submission, 
            curation, and sharing. After each task, participants scored the interface with Nielsen's 
            usability heuristics. The study was conducted at IWBDA in Boulder in June 2026, and most 
            of the 14 participants were recruited at that conference. Across those scores, SynBioHub2 
            averaged about 4.0 out of 5, compared with about 3.5 for SynBioHub1. Participant feedback 
            was recorded as 62 GitHub issues labeled User Study. A final round of the study is planned 
            to measure the overall improvement from that version of SynBioHub2 to the current version. 
            The link opens the user study instructions on GitHub.`,
            imgUrl: '/user-study.jpg',
            link: 'https://github.com/SynBioHub/synbiohub3/wiki/SynBioHub-Usability-User-Study-With--Local-Install',
            backgroundSize: 'cover'
        },
        {
            id: 7, title: 'SBKS2 LLM Wiki',
            shortdesc: 'Literature wiki for curated SynBioHub data',
            meta: 'Genetic Logic Lab · 2026 – Present',
            desc: `SynBioHub needs more well-curated published data before researchers will rely on it. 
            SBKS2 is an LLM-maintained wiki that extracts sequences, part descriptions, and related 
            details from papers in sources such as ACS Synthetic Biology and stores them as markdown. 
            Those markdown files can then be converted to SBOL and submitted to SynBioHub. The same 
            markdown can also support retrieval-augmented search, which is led by a collaborator. 
            The goal is a larger, more reliable part library that makes the repository more useful 
            to the community. The link opens the SBKS2 repository on GitHub.`,
            imgUrl: '/sbks2-logo.png',
            link: 'https://github.com/MyersResearchGroup/SBKS2',
            backgroundSize: 'contain'
        },
        {
            id: 2, title: 'Personal Website',
            shortdesc: 'Portfolio site built with HTML, CSS, and React',
            meta: 'Independent project · June 2024 – Present',
            desc: `This personal portfolio website, dfcs.me, is built with HTML, CSS, and React. 
            It presents background information, research and software projects, and a contact form. 
            The layout is responsive across desktop and mobile devices.`,
            imgUrl: '/personal1.jpg',
            backgroundSize: 'cover'
        },
        {
            id: 8, title: 'NLP 2023 Final Project',
            shortdesc: 'Emotion-cause analysis in conversations',
            meta: 'CSCI 5832 · Fall 2023',
            desc: `This CSCI 5832 final project addresses Shared Task 3, multimodal emotion-cause 
            analysis in conversations. Utterances are tokenized and modeled with an LSTM 
            encoder-decoder in TensorFlow, and a BERT question-answering model is used to 
            locate cause spans in each conversation. Predicted emotion-cause pairs and cause 
            spans are compared with the labeled data. The work was completed as a team project 
            for the Fall 2023 Natural Language Processing course. The link opens the project 
            repository on GitHub.`,
            imgUrl: '/nlp2023.png',
            link: 'https://github.com/danielfang97/NLP2023FinalProject',
            backgroundSize: 'cover'
        },
        {
            id: 9, title: 'Data Mining Practice Questions',
            shortdesc: 'Weekly practice problems for CSCI 4502/5502',
            meta: 'CSCI 4502/5502 · Summer 2023',
            desc: `This repository contains weekly practice problems written for students in 
            CSCI 4502/5502, Data Mining, during a teaching assistantship in Summer 2023. The 
            notebooks cover data preprocessing, visualization, frequent pattern analysis, and 
            clustering, with student versions and worked solutions. The link opens the project 
            repository on GitHub.`,
            imgUrl: '/data-mining.png',
            link: 'https://github.com/danielfang97/Data-Mining-Questions',
            backgroundSize: 'cover'
        },
        {
            id: 3, title: 'Cell Image Analysis',
            shortdesc: 'Confocal cell counter for image analysis',
            meta: 'Odelberg lab · Sep. 2019 – Jul. 2022',
            desc: `This MATLAB tool counts a selected cell type in confocal microscopy images, 
            as an alternative to marking cells individually in ImageJ. Analysis parameters are 
            adjusted in a graphical interface, and the result can be reviewed without manual counting. 
            The work was conducted in the Odelberg lab. The link opens the project repository on GitHub.`,
            imgUrl: '/cellimage.png',
            link: 'https://github.com/danielfang97/CellImageAnalysis_Odelberg',
            backgroundSize: 'cover'
        },
        {
            id: 5, title: 'Inhibition of the Arf6 Pathway for Neuroinflammatory Diseases',
            shortdesc: 'ARF6 inhibition to protect the CNS barrier',
            meta: 'Odelberg lab · Sep. 2019 – Jul. 2022',
            desc: `This study examined breakdown of the blood-central nervous system barrier in 
            neuroinflammatory disease, including multiple sclerosis. In the experimental autoimmune 
            encephalomyelitis mouse model, IL-1β activates ARF6 and engages the ALK-SMAD1/5 pathway, 
            driving endothelial-to-mesenchymal transition and barrier dysfunction. Inhibition of ARF6 
            prevented and reversed that transition, stabilized the barrier, reduced demyelination, 
            and lessened severe symptoms without suppressing immunity. The results identify the 
            IL-1β-ARF6-ALK-SMAD1/5 pathway as a treatment target. The work was conducted in the 
            Odelberg lab. The link opens the published paper.`,
            imgUrl: '/arf6.jpg',
            link: 'https://www.sciencedirect.com/science/article/pii/S0896627322006602',
            backgroundSize: 'contain'
        },
        {
            id: 6, title: 'Using Nanoparticles to Combat Neovascular Macular Degeneration',
            shortdesc: 'Nanoparticles for neovascular macular degeneration therapy',
            meta: 'Ambati lab · Oct. 2015 – June 2019',
            desc: `Neovascular age-related macular degeneration is usually treated with anti-VEGF 
            injections into the eye, which can lead to atrophy and fibrosis. This project developed 
            RGD.Flt23k.NP, a nanoparticle that delivers a VEGF-suppressing plasmid to choroidal 
            neovascular lesions after intravenous injection. In a laser-induced mouse model, 
            30–60 μg of the plasmid per mouse inhibited abnormal vessel growth without detectable 
            toxicity or inflammation. The results suggest a systemic alternative to repeated eye 
            injections. The work was conducted in the Ambati lab. The link opens the published paper.`,
            imgUrl: '/amd.jpeg',
            link: 'https://www.sciencedirect.com/science/article/pii/S1525001617300217',
            backgroundSize: 'cover'
        },
    ];

    const handleProjectClick = (project) => {
        setSelectedProject(project);
    };

    const handleCloseModal = useCallback(() => {
        setSelectedProject(null);
    }, []);

    return (
        <>
            <div className='container projects-page'>
                <div className='text-zone'>
                    <h1>
                        <AnimatedLetters
                            letterClass={letterClass}
                            strArray={['P', 'r', 'o', 'j', 'e', 'c', 't', 's', ' ', 'a', 'n', 'd']}
                            idx={15}
                        />
                    </h1>
                    <h1>
                        <AnimatedLetters
                            letterClass={letterClass}
                            strArray={['P', 'u', 'b', 'l', 'i', 'c', 'a', 't', 'i', 'o', 'n', 's']}
                            idx={15}
                        />
                    </h1>
                    <h3>
                        Here are some of my current and past projects and publications!
                    </h3>
                </div>
                <div className='projects-grid'>
                    {projects.map((project) => (
                        project.empty ? (
                            <div key={project.id} className="project-card project-card-empty" aria-hidden="true" />
                        ) : (
                            <button key={project.id}
                                type="button"
                                className={`project-card ${project.backgroundSize === 'cover' ? 'project-card-cover' : 'project-card-contain'}`}
                                style={{ backgroundImage: `url(${project.imgUrl})` }}
                                onClick={() => handleProjectClick(project)}
                                aria-haspopup="dialog">
                                <span className="project-info">
                                    <span className="project-title">{project.title}</span>
                                    <span>{project.shortdesc}</span>
                                    <span className="project-meta">{project.meta}</span>
                                </span>
                            </button>
                        )
                    ))}
                </div>
            </div>
            {selectedProject && <ProjectModal project={selectedProject} onClose={handleCloseModal} />}
            <Loader type="pacman" />
        </>
    )
}

export default Projects;